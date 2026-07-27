import { useRef } from 'react'
import { Link } from 'react-router-dom'
import MagneticButton from '../MagneticButton/MagneticButton'
import styles from './Button.module.scss'

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  magnetic = true,
  className = '',
  type = 'button',
  onClick,
  ...props
}) {
  const createRipple = (e) => {
    const button = e.currentTarget
    const circle = document.createElement('span')
    const diameter = Math.max(button.clientWidth, button.clientHeight)
    const radius = diameter / 2
    const rect = button.getBoundingClientRect()

    circle.style.width = circle.style.height = `${diameter}px`
    circle.style.left = `${e.clientX - rect.left - radius}px`
    circle.style.top = `${e.clientY - rect.top - radius}px`
    circle.className = styles.ripple

    const existing = button.getElementsByClassName(styles.ripple)[0]
    if (existing) existing.remove()
    button.appendChild(circle)
  }

  const classes = `${styles.btn} ${styles[variant] || styles.primary} ${styles[size]} ${className}`

  const content = <span className={styles.label}>{children}</span>

  const handleClick = (e) => {
    createRipple(e)
    onClick?.(e)
  }

  let element
  if (to) {
    element = (
      <Link to={to} className={classes} onClick={handleClick} {...props}>
        {content}
      </Link>
    )
  } else if (href) {
    element = (
      <a href={href} className={classes} onClick={handleClick} {...props}>
        {content}
      </a>
    )
  } else {
    element = (
      <button type={type} className={classes} onClick={handleClick} {...props}>
        {content}
      </button>
    )
  }

  if (!magnetic) return element
  return <MagneticButton>{element}</MagneticButton>
}
