const steps = ["Voo", "Assento", "Passageiro", "Confirmação"]

export function Progress({ current }: { current: number }) {
  return (
    <div className="progress">
      {steps.map((step, i) => (
        <div className={i <= current ? "done" : ""} key={step}>
          <span>{i < current ? "✓" : i + 1}</span>
          <b>{step}</b>
        </div>
      ))}
    </div>
  )
}
