import { useMemo, useState } from "react"
import { Progress } from "../components/Progress"
import { TripSummary } from "../components/TripSummary"

export function Seats({
  flight,
  onContinue,
  onBack,
}: {
  flight: string
  onContinue: (seat: string) => void
  onBack: () => void
}) {
  const [seat, setSeat] = useState("8C")
  const occupied = [
    "2A",
    "2B",
    "3E",
    "4F",
    "5C",
    "6D",
    "7A",
    "7B",
    "9F",
    "10E",
    "11A",
    "11B",
  ]
  const seats = useMemo(
    () =>
      Array.from({ length: 10 }, (_, r) =>
        ["A", "B", "C", "D", "E", "F"].map((l) => `${r + 2}${l}`),
      ).flat(),
    [],
  )
  return (
    <main className="flow-page">
      <Progress current={1} />
      <button className="back" onClick={onBack}>
        ← Voltar aos voos
      </button>
      <div className="flow-heading">
        <div>
          <span className="eyebrow">Seu lugar a bordo</span>
          <h1>Escolha onde quer sentar</h1>
          <p>Voo {flight} · Airbus A320</p>
        </div>
      </div>
      <div className="seat-layout">
        <section className="plane-card">
          <div className="legend">
            <span>
              <i className="available" />
              Disponível
            </span>
            <span>
              <i className="selected" />
              Selecionado
            </span>
            <span>
              <i className="occupied" />
              Ocupado
            </span>
          </div>
          <div className="plane">
            <div className="cockpit">Frente da aeronave</div>
            <div className="seat-head">
              <span>Janela</span>
              <span>Corredor</span>
              <span>Corredor</span>
              <span>Janela</span>
            </div>
            <div className="seat-map">
              {seats.map((s, index) => (
                <button
                  key={s}
                  disabled={occupied.includes(s)}
                  className={seat === s ? "selected" : ""}
                  onClick={() => setSeat(s)}
                  aria-label={`Assento ${s}`}
                >
                  {s}
                  {index % 6 === 2 && <i>{Math.floor(index / 6) + 2}</i>}
                </button>
              ))}
            </div>
          </div>
        </section>
        <div>
          <TripSummary price={489} seat={seat} />
          <div className="choice-box">
            <span>Seu assento</span>
            <strong>{seat} · Corredor</strong>
            <button className="primary" onClick={() => onContinue(seat)}>
              Continuar <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
