import { FormEvent } from "react"
import { Progress } from "../components/Progress"
import { TripSummary } from "../components/TripSummary"

export function Checkout({
  seat,
  onConfirm,
  onBack,
}: {
  seat: string
  onConfirm: () => void
  onBack: () => void
}) {
  const submit = (e: FormEvent) => {
    e.preventDefault()
    onConfirm()
  }
  return (
    <main className="flow-page">
      <Progress current={2} />
      <button className="back" onClick={onBack}>
        ← Voltar ao assento
      </button>
      <div className="flow-heading">
        <div>
          <span className="eyebrow">Quase lá</span>
          <h1>Quem vai embarcar?</h1>
          <p>Preencha com os dados do documento do passageiro.</p>
        </div>
      </div>
      <div className="checkout-layout">
        <form className="passenger-card" onSubmit={submit}>
          <div className="section-title">
            <span>1</span>
            <div>
              <h2>Dados do passageiro</h2>
              <p>Adulto · Assento {seat}</p>
            </div>
          </div>
          <div className="form-grid">
            <label>
              Nome completo
              <input required defaultValue="Julia Padilha" />
            </label>
            <label>
              CPF
              <input required defaultValue="123.456.789-00" />
            </label>
            <label>
              Data de nascimento
              <input required defaultValue="19/11/2000" />
            </label>
            <label>
              E-mail
              <input required type="email" defaultValue="julia@email.com" />
            </label>
          </div>
          <div className="section-title second">
            <span>2</span>
            <div>
              <h2>Bagagem</h2>
              <p>Escolha o que precisa levar.</p>
            </div>
          </div>
          <label className="bag-option">
            <input type="radio" defaultChecked name="bag" />
            <div>
              <strong>Bagagem de mão</strong>
              <span>1 item de até 10 kg</span>
            </div>
            <b>Incluída</b>
          </label>
          <label className="bag-option">
            <input type="radio" name="bag" />
            <div>
              <strong>Despachar 1 mala</strong>
              <span>1 volume de até 23 kg</span>
            </div>
            <b>+ R$ 95</b>
          </label>
          <div className="payment-note">
            <b>Pagamento demonstrativo</b>
            <p>
              Nenhum dado financeiro real será solicitado. Ao continuar,
              simularemos a aprovação da compra.
            </p>
          </div>
          <button className="primary wide">
            Confirmar compra demonstrativa <span>→</span>
          </button>
        </form>
        <TripSummary price={489} seat={seat} />
      </div>
    </main>
  )
}
