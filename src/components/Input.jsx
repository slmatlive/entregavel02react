export default function Input({ id, label, invalido = false, ...props }) {
  const borda = invalido ? 'border-red-700' : 'border-rule'
  return (
    <label htmlFor={id} className="block text-sm font-semibold">{label}
      <input
        id={id}
        aria-invalid={invalido}
        className={`mt-2 block w-full rounded-md border bg-white px-3 py-2.5 text-base font-normal text-ink ${borda}`}
        {...props}
      />
    </label>
  )
}
