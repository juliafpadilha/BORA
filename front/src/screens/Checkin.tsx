import { useState } from "react"

export function Checkin({
  seat,
  onContinue,
  onBack,
}: {
  seat: string
  onContinue: () => void
  onBack: () => void
}) {
  const [confirmed, setConfirmed] = useState(true)
  return (
    <main className="flow-page">
      <div className="checkin-progress">
        <span className="active">1. Passageiro</span>
        <i />
        <span>2. Confirmação</span>
      </div>
      <button className="back" onClick={onBack}>
        ← Voltar para minhas viagens
      </button>
      <div className="flow-heading">
        <div>
          <span className="eyebrow">Check-in online</span>
          <h1>Preparar para embarcar.</h1>
          <p>Confira os dados e confirme o passageiro.</p>
        </div>
        <span className="demo-tag">Voo BR2041 · 18 set</span>
      </div>
      <div className="checkin-layout">
        <section className="checkin-card">
          <div className="route-banner">
            <div>
              <small>São Paulo · GRU</small>
              <strong>08:20</strong>
            </div>
            <span>1h55 · direto →</span>
            <div>
              <small>Salvador · SSA</small>
              <strong>10:15</strong>
            </div>
          </div>
          <label className={`passenger-select ${confirmed ? "selected" : ""}`}>
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
            />
            <div className="passenger-avatar">MO</div>
            <div>
              <strong>Julia Padilha</strong>
              <span>Adulto · Assento {seat} · Bagagem de mão</span>
            </div>
            <b>{confirmed ? "Selecionada" : "Selecionar"}</b>
          </label>
          <div className="document-check">
            <span>✓</span>
            <div>
              <b>Documento conferido</b>
              <p>CPF final 00 · Passageiro apto para check-in demonstrativo.</p>
            </div>
          </div>
          <button
            className="primary wide"
            disabled={!confirmed}
            onClick={onContinue}
          >
            Confirmar check-in <span>→</span>
          </button>
        </section>
        <aside className="checkin-info">
          <span className="eyebrow">Antes de embarcar</span>
          <h3>Chegue com tranquilidade.</h3>
          <ul>
            <li>Esteja no aeroporto 2 horas antes do voo.</li>
            <li>Leve um documento oficial com foto.</li>
            <li>O portão encerra 20 minutos antes da partida.</li>
          </ul>
          <p>Horários e orientações são demonstrativos.</p>
        </aside>
      </div>
    </main>
  )
}
