// All site copy that describes Manish's work lives here. Every claim is taken
// from public/resume.pdf, so update the two together.

export const profile = {
  name: 'Manish Parihar',
  email: 'pariharmanish5000@gmail.com',
  phone: { label: '+91 80947 05928', href: 'tel:+918094705928' },
  linkedin: 'https://www.linkedin.com/in/manish-parihar-555174186/',
  github: 'https://github.com/Manish5000',
  resume: '/resume.pdf',
}

export const navigation = [
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

// `links` is optional: add [{ label: 'App Store', href: 'https://…' }] to any
// project and the links appear under its tech list.
export const projects = {
  riders: {
    title: 'Riders To The Rescue',
    summary: 'A motorcycle app for solo and group riders that can call for help when the rider can’t.',
    problem: 'After a crash, the person who needs help may not be able to reach their phone, let alone unlock it.',
    built: 'Groups, friends and ride planning, plus an SOS and “Ask for Help” that alerts the group mid-ride. If the motion sensors detect an accident, the app sounds an alarm, then notifies the group and the rider’s saved emergency contacts by itself.',
    tech: ['Flutter', 'Motion sensors', 'Push notifications'],
  },
  carava: {
    title: 'Carava',
    summary: 'Carpooling and cab sharing on Android and iOS. Drivers publish a ride, passengers search and book a seat.',
    built: 'Live ride tracking with separate map flows for carpool and cabpool trips, ride chat, masked calls between driver and passenger, and an SOS that shares live location.',
    trust: 'Identity checks cover Aadhaar through DigiLocker, face verification and driving licences. Razorpay handles bookings, deposits and penalties.',
    tech: ['Flutter', 'Google Maps', 'Background location', 'Socket.IO', 'Firebase', 'DigiLocker', 'Razorpay'],
  },
  tutorBits: {
    title: 'Tutor Bits',
    summary: 'Two apps, one for students and one for tutors, that meet in the same online classroom.',
    built: 'Slot booking, socket-based chat, push notifications and live video classes on Agora, with both apps following the same MVC structure.',
    tech: ['Flutter', 'GetX', 'Dio', 'Sockets', 'Firebase', 'Agora'],
  },
  sharkBets: {
    title: 'Shark Bets',
    summary: 'An Instagram-style video feed that stays smooth with several videos playing at once.',
    built: 'The feed itself, tuned to handle multiple video streams simultaneously, and account sign-in through Google and Apple.',
    tech: ['Flutter', 'Video player', 'Google Sign-In', 'Sign in with Apple'],
  },
  juyo: {
    title: 'Juyo',
    summary: 'A health and fitness tracker in the spirit of Google Fit and Apple Health.',
    built: 'The complete interface, its more involved animations, sign-in through AWS Cognito, and the Apple Health connection that reads data straight from the device.',
    tech: ['Flutter', 'GetX', 'AWS Cognito', 'Apple Health'],
  },
  animalLog: {
    title: 'Animal Log',
    summary: 'Upload a sighting, let the app detect the animal, and share it with animal communities worldwide.',
    tech: ['Flutter', 'Animal detection', 'Media upload'],
  },
}

export const experience = [
  {
    period: 'Feb 2024 to now',
    role: 'Flutter Developer',
    place: 'JPLoft Solutions, Jaipur',
    points: [
      'Deliver projects for US-based clients independently, from development through release on Google Play and the App Store.',
      'Build the real-time side of apps: sockets, Firebase push notifications, Google Maps and background location tracking.',
      'Write native iOS and Android integrations over Flutter Method Channels, and add subscriptions and payment gateways.',
    ],
  },
  {
    period: 'Nov 2022 to Feb 2024',
    role: 'Flutter Developer',
    place: 'APPNWEB Technologies, Jaipur',
    points: [
      'Built interfaces and app flows in an MVC architecture with Provider and GetX.',
      'Profiled and smoothed out animations, and turned repeated code into reusable pieces.',
      'Integrated Firebase, AWS Cognito, REST APIs and the Cashfree payment gateway, with local storage in Drift.',
    ],
  },
  {
    period: '2018 to 2022',
    role: 'B.Tech, Computer Science',
    place: 'Jodhpur Institute of Engineering and Technology',
    points: [],
  },
]

export const toolkit = [
  { area: 'Building apps', tools: 'Flutter, Dart, Provider, GetX, MVC', where: 'Everything here' },
  { area: 'Device and native', tools: 'Method Channels, Kotlin, Swift, Apple Health, motion sensors', where: 'Juyo, Riders To The Rescue' },
  { area: 'Real time', tools: 'Socket.IO, Firebase push notifications, Agora video, Google Maps, background location', where: 'Carava, Tutor Bits' },
  { area: 'Data and APIs', tools: 'REST, Dio, HTTP, Drift (SQLite), Postman', where: 'Tutor Bits, APPNWEB' },
  { area: 'Identity and payments', tools: 'AWS Cognito, Google and Apple sign-in, DigiLocker KYC, Razorpay, Cashfree, subscriptions', where: 'Carava, Juyo, Shark Bets' },
  { area: 'Shipping', tools: 'App Store, Google Play, Xcode, Android Studio, Git, GitHub, Bitbucket', where: 'JPLoft' },
]
