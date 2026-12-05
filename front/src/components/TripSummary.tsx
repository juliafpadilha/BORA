export function TripSummary({ price, seat }: { price: number; seat?: string }) {
  return (
    <aside className="summary">
      <span className="eyebrow">Resumo da viagem</span>
      <h3>
        São Paulo <span>→</span> Salvador
      </h3>
      <p>Qui, 18 set · 08:20</p>
      <hr />
      <div>
        <span>Passagem</span>
        <b>R$ {price},00</b>
      </div>
      {seat && (
        <div>
          <span>Assento {seat}</span>
          <b>R$ 39,00</b>
        </div>
      )}
      <div className="total">
        <span>Total</span>
        <b>R$ {price + (seat ? 39 : 0)},00</b>
      </div>
      <small>Taxas já incluídas. Compra demonstrativa.</small>
    </aside>
  )
}
