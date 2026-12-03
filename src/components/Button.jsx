const variantes = {
  primary: 'bg-blue-800 text-white hover:bg-blue-900',
  danger: 'border border-red-700 text-red-800 hover:bg-red-50',
}
export default function Button({ variant = 'primary', children, type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={`rounded-md px-4 py-2.5 text-sm font-semibold ${variantes[variant]}`}
      {...props}
    >{children}</button>
  )
}
