import { useState } from 'react'
import Moldura from './components/Moldura'
import Card from './components/Card'
import Button from './components/Button'
import Badge from './components/Badge'
import Input from './components/Input'
import Alert from './components/Alert'

export default function App() {
  const [nome, setNome] = useState('')
  const [inscrito, setInscrito] = useState('')
  const [erro, setErro] = useState(false)
  function inscrever(evento) {
    evento.preventDefault()
    if (!nome.trim()) { setErro(true); return }
    setInscrito(nome.trim())
    setErro(false)
  }
  function cancelar() {
    setNome('')
    setInscrito('')
    setErro(false)
  }
  return (
    <Moldura titulo="Oficina de componentes" descricao="Experimente os campos, botões e avisos em uma inscrição para a roda de leitura.">
      <div className="grid gap-5 md:grid-cols-2">
        <Card
          categoria="Roda de leitura"
          titulo="Ler em voz alta"
          descricao="Um encontro para praticar ritmo, pausa e entonação."
        >
          <Badge variant={inscrito ? 'success' : 'neutral'}>{inscrito ? 'Inscrição confirmada' : 'Inscrições abertas'}</Badge>
        </Card>
        <section className="rounded-lg border border-rule bg-surface p-6">
          <h2 className="mb-4 font-serif text-2xl">Sua inscrição</h2>
          <form
            onSubmit={inscrever}
            className="space-y-4"
            noValidate
          >
            <Input
              id="nome"
              label="Nome para inscrição"
              value={nome}
              disabled={Boolean(inscrito)}
              invalido={erro}
              aria-describedby="aviso"
              onChange={(e) => { setNome(e.target.value); setErro(false) }}
            />
            {inscrito
            ? <Alert id="aviso" variant="success">Inscrição confirmada para {inscrito}.</Alert>
            : erro ? <Alert id="aviso" variant="error">Escreva seu nome para confirmar.</Alert>
              : <Alert id="aviso" variant="warning">Preencha o nome antes de confirmar.</Alert>}
            {inscrito
            ? <Button variant="danger" onClick={cancelar}>Cancelar inscrição</Button>
            : <Button type="submit">Confirmar inscrição</Button>}
          </form>
        </section>
      </div>
    </Moldura>
  )
}
