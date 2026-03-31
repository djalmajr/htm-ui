import { cloneElement } from 'preact'
import { cn } from './utils.js'

export function Slot({ children, className, ...props }) {
  if (!children) return null
  const child = Array.isArray(children) ? children[0] : children
  return cloneElement(child, {
    ...props,
    className: cn(child.props?.className, className),
  })
}
