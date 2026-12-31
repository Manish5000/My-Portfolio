import {
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  QuadraticBezierCurve3,
  Scene,
  ShaderMaterial,
  Shape,
  SRGBColorSpace,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'
import * as shaders from './shaders'

const MOODS = {
  dark: {
    top: '#0a1033', bottom: '#142a6e', glowA: '#2f5fe0', glowB: '#6a3fd0', dot: '#7fa6ff',
    sky: '#a9c4ff', ground: '#2a2f78', glowPower: 0.62, dotPower: 0.5, fill: 1.5, key: 2.2,
  },
  light: {
    top: '#cfe2ff', bottom: '#f4f8ff', glowA: '#ffffff', glowB: '#d9ccff', dot: '#5b7fd0',
    sky: '#ffffff', ground: '#b9c8ee', glowPower: 0.75, dotPower: 0.45, fill: 2.4, key: 2,
  },
}
const COLOR_NAMES = ['top', 'bottom', 'glowA', 'glowB', 'dot', 'sky', 'ground']

const PHONE = { width: 3, height: 6.2, depth: 0.26 }
const EDITOR = { width: 5.4, height: 4.1 }

// Icons are drawn on a 24 × 24 grid. Positions are relative to the phone.
const SERVICES = [
  { name: 'cloud', at: [2.2, 2.35, -0.4], color: '#3f86ff', icon: 'M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 9.6 4.3 4.3 0 0 0 7 18z' },
  { name: 'database', at: [2.4, 0.55, 0.3], color: '#8257f0', icon: 'M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3' },
  { name: 'security', at: [2.25, -1.25, -0.3], color: '#12a594', icon: 'M12 3l7.5 2.8v5.7c0 4.6-3.1 8-7.5 9.5-4.4-1.5-7.5-4.9-7.5-9.5V5.8zM8.7 12l2.4 2.4 4.3-4.7' },
  { name: 'payments', at: [2.2, -2.95, 0.6], color: '#f39a1c', icon: 'M3 5.5h18v13H3zM3 10h18M6.5 14.8h4' },
  { name: 'notifications', at: [-2.5, 0.35, 0.9], color: '#f25c78', icon: 'M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 21h4' },
  { name: 'chat', at: [-2.45, -2.75, 0.7], color: '#16a8d8', icon: 'M4 5h16v11H11l-4.5 4V16H4zM8 9h8M8 12.3h5' },
  { name: 'location', at: [-4.4, -3.3, -0.3], color: '#3f86ff', icon: 'M12 21.5s7-6.6 7-12a7 7 0 0 0-14 0c0 5.4 7 12 7 12zM12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z' },
]

const smooth = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const mix = (a, b, t) => a + (b - a) * t

// One round: the screen clears, is built again as the code is typed, then rests.
const CLEAR = 1.4
const BUILD = 9
const REST = 14
function buildAt(time) {
  const t = time % (CLEAR + BUILD + REST)
  if (t < CLEAR) return 1 - smooth(0, CLEAR, t)
  return Math.min(1, (t - CLEAR) / BUILD)
}

/** A rounded box, centred, with its front face at z = 0. */
function slab(width, height, radius, depth) {
  const bevel = Math.min(0.05, depth / 3)
  const x = width / 2 - bevel
  const y = height / 2 - bevel
  const r = radius - bevel
  const shape = new Shape()
    .moveTo(-x + r, -y).lineTo(x - r, -y).absarc(x - r, -y + r, r, -Math.PI / 2, 0)
    .lineTo(x, y - r).absarc(x - r, y - r, r, 0, Math.PI / 2)
    .lineTo(-x + r, y).absarc(-x + r, y - r, r, Math.PI / 2, Math.PI)
    .lineTo(-x, -y + r).absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5)
  return new ExtrudeGeometry(shape, {
    depth: depth - bevel * 2, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 12,
  }).translate(0, 0, bevel - depth)
}

/**
 * Draws rounded rectangles in one call, in list order. Each is given by its
 * top-left corner, measured from the middle of the surface it sits on.
 */
function createPieces(pieces, uniforms) {
  const plane = new PlaneGeometry(1, 1)
  const geometry = new InstancedBufferGeometry()
  geometry.index = plane.index
  geometry.setAttribute('position', plane.attributes.position)
  geometry.instanceCount = pieces.length

  const color = new Color()
  const add = (name, size, read) => {
    const data = new Float32Array(pieces.length * size)
    pieces.forEach((piece, i) => data.set(read(piece), i * size))
    geometry.setAttribute(name, new InstancedBufferAttribute(data, size))
  }
  add('aCenter', 3, (p) => [p.x + p.w / 2, p.y - p.h / 2, p.z ?? 0.02])
  add('aSize', 2, (p) => [p.w, p.h])
  add('aDark', 3, (p) => color.set(p.color).toArray())
  add('aLight', 3, (p) => color.set(p.light ?? p.color).toArray())
  add('aTiming', 2, (p) => [p.start ?? -1, p.end ?? -0.5])
  add('aStyle', 3, (p) => [p.r ?? 0.05, p.typed ? 1 : 0, p.map ? 1 : 0])

  const mesh = new Mesh(geometry, new ShaderMaterial({
    uniforms, vertexShader: shaders.pieceVertex, fragmentShader: shaders.pieceFragment, transparent: true, depthWrite: false,
  }))
  mesh.frustumCulled = false
  return mesh
}

/** The app on the phone: header, search, map, chart, list, button and tab bar. */
function appPieces() {
  const card = { color: '#1a2654', light: '#ffffff' }
  const strong = { color: '#e9efff', light: '#1c2950' }
  const soft = { color: '#5a6aa8', light: '#b4c0dc' }
  const pieces = [
    { x: -1.38, y: 2.98, w: 2.76, h: 5.96, r: 0.36, color: '#0d1536', light: '#e8effc', z: 0.01 },
    { x: -0.4, y: 2.86, w: 0.8, h: 0.2, r: 0.1, color: '#05070f' },
  ]
  // Pieces in a group land together, a moment apart.
  const group = (start, items) => items.forEach((item, i) => {
    const from = start + i * 0.012
    pieces.push({ z: 0.03 + i * 0.002, ...item, start: from, end: from + 0.075 })
  })

  group(0.06, [
    { x: -1.18, y: 2.45, w: 0.8, h: 0.1, ...soft },
    { x: -1.18, y: 2.27, w: 1.35, h: 0.17, r: 0.07, ...strong },
    { x: 0.74, y: 2.5, w: 0.44, h: 0.44, r: 0.22, color: '#ffb52e' },
    { x: 0.88, y: 2.41, w: 0.16, h: 0.16, r: 0.08, color: '#ffffff' },
    { x: 0.82, y: 2.22, w: 0.28, h: 0.1, r: 0.05, color: '#ffffff' },
  ])
  group(0.2, [
    { x: -1.18, y: 1.88, w: 2.36, h: 0.36, r: 0.18, ...card },
    { x: -1.05, y: 1.77, w: 0.14, h: 0.14, r: 0.07, color: '#5fd0ff', light: '#2f73f0' },
    { x: -0.82, y: 1.74, w: 0.95, h: 0.08, ...soft },
  ])
  group(0.32, [
    { x: -1.18, y: 1.36, w: 2.36, h: 1.3, r: 0.18, color: '#142a66', light: '#cfe0fb', map: true },
  ])
  group(0.48, [
    { x: -1.18, y: -0.08, w: 1.12, h: 1.06, r: 0.16, ...card },
    { x: -1.04, y: -0.2, w: 0.5, h: 0.08, ...soft },
    ...[0.24, 0.4, 0.32, 0.56, 0.46].map((h, i) => ({
      x: -1.03 + i * 0.17, y: -1.02 + h + 0.1, w: 0.11, h, r: 0.045,
      color: i === 3 ? '#ffb52e' : '#4f8dff',
    })),
  ])
  group(0.61, [
    { x: 0.06, y: -0.08, w: 1.12, h: 1.06, r: 0.16, color: '#7a4df0' },
    { x: 0.2, y: -0.22, w: 0.3, h: 0.3, r: 0.15, color: '#b79bff' },
    { x: 0.2, y: -0.68, w: 0.7, h: 0.13, r: 0.06, color: '#ffffff' },
    { x: 0.2, y: -0.89, w: 0.48, h: 0.08, color: '#cdbcff' },
  ])
  group(0.73, [
    { x: -1.18, y: -1.28, w: 2.36, h: 0.5, r: 0.15, ...card },
    { x: -1.08, y: -1.38, w: 0.3, h: 0.3, r: 0.1, color: '#1fc2ae' },
    { x: -0.66, y: -1.41, w: 0.95, h: 0.09, ...strong },
    { x: -0.66, y: -1.58, w: 0.6, h: 0.08, ...soft },
    { x: 0.72, y: -1.42, w: 0.34, h: 0.2, r: 0.1, color: '#1fc2ae' },
    { x: 0.88, y: -1.44, w: 0.16, h: 0.16, r: 0.08, color: '#ffffff' },
  ])
  group(0.85, [
    { x: -1.18, y: -1.9, w: 2.36, h: 0.4, r: 0.2, color: '#ffb52e' },
    { x: -0.4, y: -2.05, w: 0.8, h: 0.1, color: '#4a2d00' },
  ])
  group(0.91, [
    ...[-0.96, -0.33, 0.3, 0.93].map((x, i) => ({
      x: x - 0.09, y: -2.5, w: 0.2, h: 0.2, r: 0.07,
      ...(i === 0 ? { color: '#5fa0ff', light: '#2f73f0' } : soft),
    })),
  ])
  pieces.push({ x: -0.4, y: -2.85, w: 0.8, h: 0.045, r: 0.02, ...soft })
  return pieces
}

// Lines of "code": indent, then the length and colour of each word.
const INK = { k: '#c792ff', f: '#6fb6ff', s: '#7fe3b4', t: '#ffc663', p: '#8c9bd0', r: '#ff8a9c' }
const CODE = [
  [0, '5k 9f 2p'], [1, '4k 7t 1p 10s'], [1, '6f 1p 5t 3p'], [2, '8t 2p 12s'], [2, '5r 1p 6f 4p'],
  [3, '7f 11s 1p'], [3, '9t 1p 5k'], [2, '3p'], [1, '4k 12f 2p'], [2, '6r 8s 2p'],
  [2, '5f 1p 9t'], [3, '10s 4p'], [1, '3p'], [0, '6k 8t 1p'],
]

function editorPieces() {
  const { width, height } = EDITOR
  const left = -width / 2
  const top = height / 2
  const pieces = [
    { x: left + 0.06, y: top - 0.06, w: width - 0.12, h: height - 0.12, r: 0.16, color: '#0e1535', z: 0.01 },
    ...['#ff6b6b', '#ffc23d', '#3fd08a'].map((color, i) => ({ x: left + 0.22 + i * 0.2, y: top - 0.2, w: 0.12, h: 0.12, r: 0.06, color })),
    { x: left + 1.15, y: top - 0.12, w: 1.25, h: 0.28, r: 0.08, color: '#202c62' },
    { x: left + 1.3, y: top - 0.22, w: 0.75, h: 0.08, color: '#aebcf0' },
    { x: left + 2.62, y: top - 0.22, w: 0.6, h: 0.08, color: '#45548f' },
    { x: left + 0.06, y: top - 0.45, w: 0.98, h: height - 0.51, r: 0.1, color: '#131c44' },
    ...[0.6, 0.45, 0.55, 0.38, 0.5, 0.42, 0.56].map((w, i) => ({
      x: left + 0.2 + (i % 3 ? 0.1 : 0), y: top - 0.66 - i * 0.24, w, h: 0.08, color: i === 2 ? '#6fb6ff' : '#3b4a86',
    })),
  ]

  const words = []
  CODE.forEach(([indent, line], row) => {
    let x = left + 1.5 + indent * 0.26
    const y = top - 0.62 - row * 0.235
    pieces.push({ x: left + 1.18, y: y - 0.02, w: 0.1, h: 0.06, color: '#37457f' })
    for (const word of line.split(' ')) {
      const w = parseInt(word, 10) * 0.095
      words.push({ x, y, w, h: 0.105, r: 0.05, color: INK[word.at(-1)], typed: true })
      x += w + 0.09
    }
  })
  const total = words.reduce((sum, word) => sum + word.w, 0)
  let typed = 0
  for (const word of words) {
    word.start = (typed / total) * 0.97
    typed += word.w
    word.end = (typed / total) * 0.97
  }
  return { pieces: [...pieces, ...words], words }
}

function iconTexture(path) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 192
  const context = canvas.getContext('2d')
  context.scale(8, 8)
  context.strokeStyle = '#fff'
  context.lineWidth = 1.9
  context.lineJoin = context.lineCap = 'round'
  context.stroke(new Path2D(path))
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

/**
 * Draws an app being built into `canvas`: code on one side, the phone it
 * becomes on the other, and the services it talks to around it. Driven from
 * outside: `setScroll(dive, contact)` moves the view, `setTheme` the colours,
 * and `resize` takes the headline's bottom edge so nothing dark sits behind it.
 */
export function createWorkspace(canvas, { theme, still = false }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  const scene = new Scene()
  const camera = new PerspectiveCamera(30, 1, 0.5, 80)

  const mood = Object.fromEntries(COLOR_NAMES.map((name) => [name, new Color()]))
  const uniforms = {
    uTop: { value: mood.top }, uBottom: { value: mood.bottom },
    uGlowA: { value: mood.glowA }, uGlowB: { value: mood.glowB }, uDot: { value: mood.dot },
    uGlowPower: { value: 0 }, uDotPower: { value: 0 },
    uFocus: { value: new Vector2(0.8, 0.5) }, uAspect: { value: 1 },
    uBuild: { value: 1 }, uNight: { value: 0 }, uTime: { value: 0 },
  }

  const backdrop = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    uniforms, vertexShader: shaders.backdropVertex, fragmentShader: shaders.backdropFragment, depthTest: false, depthWrite: false,
  }))
  backdrop.frustumCulled = false
  backdrop.renderOrder = -2

  const floor = new Mesh(new PlaneGeometry(80, 44).rotateX(-Math.PI / 2).translate(0, -4.9, -10), new ShaderMaterial({
    uniforms, vertexShader: shaders.floorVertex, fragmentShader: shaders.floorFragment, transparent: true, depthWrite: false,
  }))
  floor.renderOrder = -1

  const hemisphere = new HemisphereLight(mood.sky, mood.ground, 1)
  hemisphere.color = mood.sky
  hemisphere.groundColor = mood.ground
  const key = new DirectionalLight('#fff3df', 1)
  key.position.set(-5, 7, 9)

  // --- Phone
  const phone = new Group()
  phone.add(
    new Mesh(slab(PHONE.width, PHONE.height, 0.46, PHONE.depth), new MeshStandardMaterial({ color: '#39466f', roughness: 0.35, metalness: 0.25 })),
    createPieces([
      { x: -1.45, y: 3.05, w: 2.9, h: 6.1, r: 0.42, color: '#05070f', z: 0.005 },
      ...appPieces(),
    ], uniforms),
  )

  // --- Editor
  const editor = new Group()
  const { pieces, words } = editorPieces()
  const cursor = new Mesh(new PlaneGeometry(0.035, 0.18), new MeshBasicMaterial({ color: '#ffffff' }))
  editor.add(
    new Mesh(slab(EDITOR.width, EDITOR.height, 0.2, 0.16), new MeshStandardMaterial({ color: '#2b3870', roughness: 0.5 })),
    createPieces(pieces, uniforms),
    cursor,
  )

  // --- Services, each with a line to the phone
  const rig = new Group()
  const tileGeometry = slab(1, 1, 0.26, 0.24)
  const iconGeometry = new PlaneGeometry(0.62, 0.62)
  const connect = (from, to, color, phase, direction) => {
    const middle = from.clone().lerp(to, 0.5).add(new Vector3(0, 0.45, -0.3))
    const linkUniforms = {
      uTime: uniforms.uTime, uNight: uniforms.uNight,
      uColor: { value: new Color(color) }, uPhase: { value: phase }, uDirection: { value: direction }, uOn: { value: 1 },
    }
    const mesh = new Mesh(new TubeGeometry(new QuadraticBezierCurve3(from, middle, to), 40, 0.017, 6), new ShaderMaterial({
      uniforms: linkUniforms, vertexShader: shaders.linkVertex, fragmentShader: shaders.linkFragment, transparent: true, depthWrite: false,
    }))
    rig.add(mesh)
    return { mesh, on: linkUniforms.uOn }
  }

  const tiles = SERVICES.map(({ at, color, icon }, i) => {
    const home = new Vector3(...at)
    const group = new Group()
    const material = new MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.15, roughness: 0.4 })
    const face = new Mesh(iconGeometry, new MeshBasicMaterial({ map: iconTexture(icon), transparent: true, depthWrite: false, side: DoubleSide }))
    face.position.z = 0.012
    group.add(new Mesh(tileGeometry, material), face)
    rig.add(group)
    const side = Math.sign(home.x)
    const dock = new Vector3(side * 1.4, home.y * 0.62, -0.13)
    const { mesh: link, on } = connect(home.clone().setZ(home.z - 0.14), dock, color, i * 0.37, i % 2 ? 1 : -1)
    return { group, link, material, home, on, glow: 0, turnOn: 0.12 + i * 0.12 }
  })
  const outermost = tiles.reduce((a, b) => (b.home.x < a.home.x ? b : a))
  const cable = connect(new Vector3(-1.95, -1.3, -3.1), new Vector3(-1.4, -0.9, -0.13), '#ffb52e', 0.1, 1)

  rig.add(phone, editor)
  scene.add(backdrop, floor, hemisphere, key, rig)

  // --- State the page can change, and the eased values that follow it.
  let night = theme === 'dark' ? 1 : 0
  let nightTarget = night
  const scroll = { dive: 0, contact: 0 }
  const eased = { dive: 0, contact: 0, x: 0, y: 0 }
  const pointer = { x: 0, y: 0, active: false }
  const projected = new Vector3()
  const scratch = new Color()
  let portrait = 0
  let headline = 0.35 // bottom of the hero headline, as a share of the height
  let frame = 0
  let running = false
  let last = 0
  let time = 0
  let slowFrames = 0
  let pixelRatio = Math.min(window.devicePixelRatio, 1.75)

  function applyMood() {
    const { light, dark } = MOODS
    for (const name of COLOR_NAMES) mood[name].set(light[name]).lerp(scratch.set(dark[name]), night)
    uniforms.uNight.value = night
    uniforms.uGlowPower.value = mix(light.glowPower, dark.glowPower, night)
    uniforms.uDotPower.value = mix(light.dotPower, dark.dotPower, night)
    hemisphere.intensity = mix(light.fill, dark.fill, night)
    key.intensity = mix(light.key, dark.key, night)
  }

  function placeRig() {
    const halfHeight = 4.8
    const halfWidth = halfHeight * camera.aspect
    const { contact } = eased
    const dive = smooth(0, 1, eased.dive) * (1 - contact)

    // Hero: beside the text on wide screens, between headline and card on tall
    // ones. Contact: higher up, clear of the form. Tall screens have no room
    // beside that heading, so only the backdrop shows there.
    rig.visible = !(contact && portrait > 0.2)
    // The wide layout keeps the right-hand tiles on screen and the phone clear
    // of the headline, which is sized by the width of the window.
    const fit = Math.min(1, halfWidth * 0.13)
    const scale = mix(fit, 0.52, portrait) * mix(1, 0.74, contact)
    const ceiling = halfHeight * (1 - 2 * headline) - 0.2
    const wideX = halfWidth - 3.1 * scale
    const x = mix(mix(wideX, 0, portrait), wideX - 0.3, contact)
    const y = mix(mix(-0.35, Math.min(0.3, ceiling - 3.25 * scale), portrait), 1.3, contact)
    rig.position.set(mix(x, x * 0.55, dive), y + dive * 0.5, 0)
    rig.scale.setScalar(scale * (1 + dive * 0.35))
    rig.rotation.set(eased.y * 0.07, eased.x * 0.13, 0)

    phone.rotation.set(-0.04, mix(-0.36, -0.12, dive), mix(0.05, 0.02, dive))
    phone.position.y = Math.sin(time * 0.7) * 0.05

    // Further from the camera, so the same height on screen is higher up here.
    const editorTop = (ceiling * 1.13 - y) / scale
    const editorY = Math.min(mix(-0.75, 0.3, portrait), editorTop - EDITOR.height / 2 - 0.1)
    editor.position.set(mix(-4.35, -1.5, portrait), editorY + Math.sin(time * 0.6 + 2) * 0.06, -2.4)
    editor.rotation.set(-0.02, 0.3, 0)
    editor.visible = contact < 0.5
    cable.mesh.visible = contact < 0.5 && portrait < 0.5
    // The outermost tile would be cut off by the edge of the contact card.
    outermost.group.visible = outermost.link.visible = contact < 0.5

    camera.position.set(0, 0.7, halfHeight / Math.tan((camera.fov * Math.PI) / 360))
    camera.lookAt(0, 0, 0)
    camera.updateMatrixWorld()
    projected.copy(rig.position).project(camera)
    uniforms.uFocus.value.set(projected.x * 0.5 + 0.5, projected.y * 0.5 + 0.5)
  }

  function moveTiles(build, ease) {
    tiles.forEach((tile, i) => {
      const { group, material, home, on, turnOn } = tile
      group.position.copy(home)
      group.position.y += Math.sin(time * 0.8 + i * 1.7) * 0.07
      group.rotation.set(Math.sin(time * 0.5 + i) * 0.08, -Math.sign(home.x) * 0.3 + Math.sin(time * 0.6 + i * 2) * 0.08, 0)

      let near = 0
      if (pointer.active) {
        group.getWorldPosition(projected).project(camera)
        const distance = Math.hypot((projected.x - pointer.x) * camera.aspect, projected.y + pointer.y)
        near = 1 - smooth(0.12, 0.5, distance)
      }
      tile.glow += (near - tile.glow) * ease
      on.value = smooth(turnOn, turnOn + 0.06, build)
      material.emissiveIntensity = 0.12 + on.value * 0.16 + tile.glow * 0.7
      group.scale.setScalar(1 + tile.glow * 0.14)
    })
  }

  function moveCursor(build) {
    const word = words.find(({ end }) => build < end) ?? words.at(-1)
    const typed = Math.min(1, Math.max(0, (build - word.start) / (word.end - word.start)))
    cursor.position.set(word.x + word.w * typed + 0.05, word.y - word.h / 2, 0.03)
    // Solid while typing, blinking at rest.
    cursor.visible = build < 1 || time % 1.1 < 0.6
  }

  function draw(ease = 1) {
    // The contact section always shows the finished app.
    const build = still || eased.contact ? 1 : buildAt(time)
    uniforms.uTime.value = time
    uniforms.uBuild.value = build
    cable.on.value = build > 0 && build < 1 ? 1 : 0.4
    applyMood()
    placeRig()
    rig.updateMatrixWorld()
    moveTiles(build, ease)
    moveCursor(build)
    renderer.render(scene, camera)
  }

  function tick(now) {
    if (!running) return
    frame = requestAnimationFrame(tick)
    const elapsed = now - last
    last = now
    const delta = Math.min(elapsed / 1000, 0.05)

    // Drop resolution once on machines that can't keep up.
    if (elapsed < 200) slowFrames = elapsed > 30 ? slowFrames + 1 : Math.max(0, slowFrames - 1)
    if (slowFrames > 40 && pixelRatio > 1) {
      pixelRatio = 1
      slowFrames = 0
      resize()
    }

    const ease = (rate) => 1 - Math.exp(-delta * rate)
    time += delta
    night += (nightTarget - night) * ease(4)
    eased.dive += (scroll.dive - eased.dive) * ease(7)
    eased.contact = scroll.contact
    eased.x += (pointer.x - eased.x) * ease(2.5)
    eased.y += (pointer.y - eased.y) * ease(2.5)
    draw(ease(6))
  }

  function resize(headlineBottom) {
    headline = headlineBottom ?? headline
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    renderer.setPixelRatio(pixelRatio)
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    portrait = smooth(1.15, 0.75, camera.aspect)
    uniforms.uAspect.value = camera.aspect
    if (!running) draw()
  }

  resize()

  return {
    resize,
    start() {
      if (running || still) return
      running = true
      last = performance.now()
      frame = requestAnimationFrame(tick)
    },
    stop() {
      running = false
      cancelAnimationFrame(frame)
    },
    setTheme(next) {
      nightTarget = next === 'dark' ? 1 : 0
      if (still) {
        night = nightTarget
        draw()
      }
    },
    setPointer(x, y, active) {
      Object.assign(pointer, { x, y, active })
    },
    setScroll(dive, contact) {
      Object.assign(scroll, { dive, contact })
      if (still && eased.contact !== contact) {
        eased.contact = contact
        draw()
      }
    },
    dispose() {
      this.stop()
      scene.traverse((object) => {
        object.geometry?.dispose()
        object.material?.map?.dispose()
        object.material?.dispose()
      })
      renderer.dispose()
    },
  }
}
