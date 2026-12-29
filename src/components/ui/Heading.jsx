export default function Heading({ children, action, className = 'mb-6.5' }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-3.5 ${className}`}>
      <h2 className="text-[27px] md:text-[40px]">{children}</h2>
      {action}
    </div>
  )
}
