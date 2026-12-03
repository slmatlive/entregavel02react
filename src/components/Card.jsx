export default function Card({ titulo, categoria, descricao, children }) {
  return (
    <article className="rounded-lg border border-rule border-t-4 border-t-accent bg-surface p-6">
      <p className="text-sm font-semibold text-accent">{categoria}</p>
      <h2 className="mt-1 font-serif text-3xl">{titulo}</h2>
      <p className="mt-2 leading-relaxed text-muted">{descricao}</p>
      <div className="mt-5">{children}</div>
    </article>
  )
}
