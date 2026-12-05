import { Progress } from "../components/Progress"

const flights = [
  {
    id: "BR2041",
    leave: "08:20",
    arrive: "10:15",
    duration: "1h55",
    price: 489,
    label: "Melhor escolha",
  },
  {
    id: "BR2187",
    leave: "13:45",
    arrive: "15:50",
    duration: "2h05",
    price: 426,
    label: "Menor preço",
  },
  {
    id: "BR2303",
    leave: "19:10",
    arrive: "21:05",
    duration: "1h55",
    price: 552,
    label: "Último do dia",
  },
]

export function Results({
  onSelect,
  onBack,
}: {
  onSelect: (id: string) => void
  onBack: () => void
}) {
  return (
    <main className="flow-page">
      <Progress current={0} />
      <button className="back" onClick={onBack}>
        ← Voltar ao início
      </button>
      <div className="flow-heading">
        <div>
          <span className="eyebrow">Escolha seu voo</span>
          <h1>
            São Paulo <i>→</i> Salvador
          </h1>
          <p>Quinta, 18 de setembro · 1 adulto · Econômica</p>
        </div>
        <span className="demo-tag">Disponibilidade demonstrativa</span>
      </div>
      <div className="results-layout">
        <aside className="filters">
          <strong>Filtrar resultados</strong>
          <label>Horário de saída</label>
          <div className="time-filter">
            <button className="chosen">Manhã</button>
            <button>Tarde</button>
            <button>Noite</button>
          </div>
          <label>Faixa de preço</label>
          <div className="price-line">
            <span>R$ 426</span>
            <span>R$ 552</span>
          </div>
          <input type="range" aria-label="Preço máximo" />
        </aside>
        <section className="flight-list">
          <div className="list-top">
            <span>3 voos encontrados</span>
            <button>Ordenar: menor preço⌄</button>
          </div>
          {flights.map((flight, i) => (
            <article
              className={`flight-card ${i === 1 ? "featured" : ""}`}
              key={flight.id}
            >
              <div className="flight-badge">{flight.label}</div>
              <div className="flight-main">
                <div>
                  <strong>{flight.leave}</strong>
                  <span>GRU</span>
                </div>
                <div className="flight-path">
                  <small>{flight.duration}</small>
                  <div>
                    <i />
                  </div>
                  <small>Voo direto</small>
                </div>
                <div>
                  <strong>{flight.arrive}</strong>
                  <span>SSA</span>
                </div>
              </div>
              <div className="flight-meta">
                <span>{flight.id} · Airbus A320</span>
                <button>Detalhes do voo +</button>
              </div>
              <div className="flight-price">
                <small>A partir de</small>
                <strong>
                  R$ {flight.price}
                  <sup>,00</sup>
                </strong>
                <span>por adulto</span>
                <button className="primary" onClick={() => onSelect(flight.id)}>
                  Escolher <span>→</span>
                </button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  )
}
