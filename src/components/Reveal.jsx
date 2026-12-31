import { useInView } from '../hooks/useInView'

export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag ref={ref} className={`${className} reveal ${inView ? 'is-visible' : ''}`} {...rest}>
      {children}
    </Tag>
  )
}
