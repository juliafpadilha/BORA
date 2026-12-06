import { useState } from "react"
import type { Screen } from "../types"
import { salvador } from "../data/images"

export function PackageDetail({
  onNavigate,
}: {
  onNavigate: (screen: Screen) => void
}) {
  const [reserved, setReserved] = useState(false)
  return (
    <main className="package-page">
      <button className="back" onClick={() => onNavigate("explore")}>
        ← Voltar para descobrir
      </button>
      <section className="package-hero">
        <img src={salvador} alt="Arquitetura colorida de Salvador" />
        <div className="package-overlay">
          <span className="eyebrow">Pacote BORA Salvador</span>
          <h1>
            Axé, história
            <br />e mar.
          </h1>
          <p>5 dias para viver Salvador no seu ritmo.</p>
        </div>
      </section>
      <section className="package-layout">
        <div>
          <div className="package-tags">
            <span>4 noites</span>
            <span>Voo + hotel</span>
            <span>Café da manhã</span>
            <span>Experiência cultural</span>
          </div>
          <h2>Salvador de todos os sentidos</h2>
          <p className="package-intro">
            Um roteiro que combina tempo livre, conforto e um encontro guiado
            com os sabores e as histórias do Recôncavo.
          </p>
          <div className="itinerary">
            <h3>O que está incluído</h3>
            {[
              [
                "01",
                "Voos de ida e volta",
                "São Paulo ↔ Salvador, tarifa econômica.",
              ],
              [
                "02",
                "Hospedagem com afeto",
                "4 noites em hotel no Rio Vermelho.",
              ],
              [
                "03",
                "Sabores do Recôncavo",
                "Experiência cultural de 4 horas com guia local.",
              ],
            ].map((x) => (
              <article key={x[0]}>
                <span>{x[0]}</span>
                <div>
                  <b>{x[1]}</b>
                  <p>{x[2]}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <aside className="package-price">
          <span>A partir de</span>
          <strong>R$ 2.489</strong>
          <small>por pessoa em acomodação dupla</small>
          <hr />
          <div>
            <span>Ida</span>
            <b>18 set 2025</b>
          </div>
          <div>
            <span>Volta</span>
            <b>22 set 2025</b>
          </div>
          <div>
            <span>Viajantes</span>
            <b>2 adultos</b>
          </div>
          <button className="primary wide" onClick={() => setReserved(true)}>
            {reserved ? "Interesse registrado ✓" : "Quero este pacote →"}
          </button>
          <p>Valores e disponibilidade fictícios.</p>
        </aside>
      </section>
    </main>
  )
}
