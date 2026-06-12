import Link from 'next/link'
import { forwardRef } from 'react'

type Variant = 'primary' | 'ghost' | 'outline'
type Size    = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?:    Size
  href?:    string
  children: React.ReactNode
  external?: boolean
}

const variantClasses: Record<Variant, string> = {
  primary: [
    'bg-amber text-obsidian',
    'hover:bg-champagne hover:translate-x-0.5',
    'active:scale-[0.98]',
  ].join(' '),
  ghost: [
    'text-titanium',
    'hover:text-pearl hover:bg-white/5',
    'active:scale-[0.98]',
  ].join(' '),
  outline: [
    'border border-titanium/30 text-titanium',
    'hover:border-champagne/70 hover:text-champagne',
    'active:scale-[0.98]',
  ].join(' '),
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-5 py-2.5 text-[0.65rem] tracking-[0.14em]',
  md: 'px-7 py-3.5 text-label    tracking-[0.14em]',
  lg: 'px-9 py-4   text-[0.75rem] tracking-[0.12em]',
}

const base =
  'inline-flex items-center gap-2.5 uppercase font-medium transition-all duration-200 ease-apex focus-visible:outline-offset-2 focus-visible:outline-amber select-none'

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', href, children, external, className = '', ...rest }, ref) => {
    const classes = [base, variantClasses[variant], sizeClasses[size], className].join(' ')

    if (href) {
      return external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      ) : (
        <Link href={href} className={classes}>
          {children}
        </Link>
      )
    }

    return (
      <button ref={ref} className={classes} {...rest}>
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
export default Button
