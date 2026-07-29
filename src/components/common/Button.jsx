const variants = {
  primary:
    'bg-espresso text-cream shadow-sm hover:bg-cocoa focus-visible:outline-caramel',
  secondary:
    'bg-sand text-cocoa hover:bg-[#e3d3be] focus-visible:outline-caramel',
  outline:
    'border border-cocoa/25 bg-transparent text-cocoa hover:border-cocoa hover:bg-sand/50 focus-visible:outline-caramel',
}

const sizes = {
  sm: 'min-h-10 px-4 text-sm',
  md: 'min-h-11 px-5 text-base',
  lg: 'min-h-12 px-6 text-lg',
}

function Button({
  as: Component = 'button',
  children,
  className = '',
  size = 'md',
  type = 'button',
  variant = 'primary',
  ...props
}) {
  const buttonProps = Component === 'button' ? { type } : {}

  return (
    <Component
      className={`inline-flex items-center justify-center rounded-full font-semibold tracking-tight transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...buttonProps}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Button
