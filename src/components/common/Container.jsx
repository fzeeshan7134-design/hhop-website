function Container({ as: Element = 'div', children, className = '' }) {
  return (
    <Element className={`mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </Element>
  )
}

export default Container
