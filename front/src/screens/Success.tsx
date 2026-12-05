import { Progress } from "../components/Progress"

export function Success({ seat, onHome }: { seat: string; onHome: () => void }) {
  return (
    <main className="success-page">
      <Progress current={3} />
      <div className="success-card">
        <div className="success-icon">✓</div>
        <span className="eyebrow">Tudo certo, Julia!</span>
        <h1>
          Salvador já está
          <br />
          mais perto.
        </h1>
        <p>
          Sua compra demonstrativa foi confirmada.
          <br />
          Enviamos os detalhes para julia@email.com.
        </p>
        <div className="booking-code">
          <span>Código da reserva</span>
          <strong>B0RA25</strong>
        </div>
        <div className="ticket">
          <div>
            <small>Origem</small>
            <strong>São Paulo</strong>
            <span>GRU · 08:20</span>
          </div>
          <b>→</b>
          <div>
            <small>Destino</small>
            <strong>Salvador</strong>
            <span>SSA · 10:15</span>
          </div>
          <div>
            <small>Assento</small>
            <strong>{seat}</strong>
            <span>Voo BR2041</span>
          </div>
        </div>
        <button className="primary" onClick={onHome}>
          Voltar ao início
        </button>
      </div>
    </main>
  )
}
