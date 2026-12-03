const variantes = {
  success: 'border-emerald-300 bg-emerald-50 text-emerald-900',
  error: 'border-red-300 bg-red-50 text-red-900',
  warning: 'border-amber-300 bg-amber-50 text-amber-950',
}
export default function Alert({ variant = 'warning', children, id }) {
  return (
    <p
      id={id}
      role={variant === 'error' ? 'alert' : 'status'}
      className={`rounded-md border-l-4 px-4 py-3 text-sm ${variantes[variant]}`}
    >{children}</p>
  )
}
