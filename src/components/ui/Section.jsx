export default function Section({ className = '', flush = false, children, ...rest }) {
  return (
    <section className={`mx-auto w-[min(1180px,100%-2rem)] ${flush ? 'pt-10 md:pt-18' : 'py-10 md:py-18'} ${className}`} {...rest}>
      {children}
    </section>
  )
}
