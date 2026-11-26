// variant: "primary" | "ghost" · size: "md" | "lg"
export default function Button({ href = '#', variant = 'primary', size = 'md', children, ...rest }) {
  return (
    <a href={href} className={`btn btn--${variant} btn--${size}`} {...rest}>
      {children}
    </a>
  )
}
