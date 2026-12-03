const variantes = {
  neutral: 'bg-slate-100 text-slate-700',
  success: 'bg-emerald-100 text-emerald-900',
}
export default function Badge({ variant = 'neutral', children }) {
  return <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${variantes[variant]}`}>{children}</span>
}
