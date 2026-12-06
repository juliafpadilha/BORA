import { Logo } from "../components/Logo"

export function BoardingPass({
  seat,
  onTrips,
}: {
  seat: string
  onTrips: () => void
}) {
  return (
    <main className="boarding-page">
      <div className="boarding-success">
        <span>✓</span>
        <div>
          <b>Check-in realizado!</b>
          <p>Seu cartão de embarque está pronto.</p>
        </div>
      </div>
      <section className="boarding-card">
        <div className="boarding-top">
          <Logo />
          <span>Cartão de embarque</span>
        </div>
        <div className="boarding-body">
          <div className="boarding-name">
            <small>Passageiro</small>
            <strong>Julia Padilha</strong>
            <span>18 SET 2025 · BR2041</span>
          </div>
          <div className="boarding-route">
            <div>
              <strong>GRU</strong>
              <span>São Paulo</span>
              <small>08:20</small>
            </div>
            <i>→</i>
            <div>
              <strong>SSA</strong>
              <span>Salvador</span>
              <small>10:15</small>
            </div>
          </div>
          <div className="boarding-data">
            <div>
              <small>Portão</small>
              <strong>24</strong>
            </div>
            <div>
              <small>Embarque</small>
              <strong>07:35</strong>
            </div>
            <div>
              <small>Assento</small>
              <strong>{seat}</strong>
            </div>
            <div>
              <small>Grupo</small>
              <strong>3</strong>
            </div>
          </div>
          <div className="barcode" aria-label="Código de barras demonstrativo">
            {Array.from({ length: 38 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="boarding-code">
            <span>Reserva B0RA25</span>
            <span>SEQ 048</span>
          </div>
        </div>
        <div className="boarding-cut">✂</div>
        <div className="boarding-stub">
          <strong>GRU → SSA</strong>
          <span>18 SET · 08:20</span>
          <b>ASSENTO {seat}</b>
        </div>
      </section>
      <div className="boarding-actions">
        <button className="primary" onClick={() => window.print()}>
          Imprimir cartão
        </button>
        <button className="secondary" onClick={onTrips}>
          Voltar às viagens
        </button>
      </div>
      <p className="prototype-note">
        Cartão de embarque fictício para demonstração acadêmica.
      </p>
    </main>
  )
}
