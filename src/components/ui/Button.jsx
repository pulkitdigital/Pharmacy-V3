import { Link } from 'react-router-dom'

const base = 'inline-flex min-h-12.5 items-center justify-center gap-2 rounded-full px-6 text-center font-semibold transition-colors'
const variants = {
  solid: 'bg-brand text-white hover:bg-brand-dark',
  soft: 'bg-tint text-brand hover:bg-tint-dark',
  white: 'bg-white text-brand hover:bg-tint',
  ghost: 'bg-white/15 text-white hover:bg-white/25',
}

// to = page inside the site, href = phone, WhatsApp or another site
export default function Button({ to, href, variant = 'solid', className = '', ...rest }) {
  const classes = `${base} ${variants[variant]} ${className}`
  if (to) return <Link to={to} className={classes} {...rest} />
  if (href) return <a href={href} className={classes} {...rest} />
  return <button className={classes} {...rest} />
}
