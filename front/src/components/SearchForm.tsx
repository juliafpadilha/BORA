import { FormEvent } from "react"

export function SearchForm({
  onSearch,
  compact = false,
}: {
  onSearch: () => void
  compact?: boolean
}) {
  const submit = (e: FormEvent) => {
    e.preventDefault()
    onSearch()
  }
  return (
    <form
      className={`search-card ${compact ? "compact" : ""}`}
      onSubmit={submit}
    >
      {!compact && (
        <div className="trip-types">
          <button type="button" className="active">
            Ida e volta
          </button>
          <button type="button">Só ida</button>
        </div>
      )}
      <div className="search-grid">
        <label>
          <span>De onde?</span>
          <strong>São Paulo</strong>
          <small>GRU · Guarulhos</small>
        </label>
        <button
          type="button"
          className="swap"
          aria-label="Inverter origem e destino"
        >
          ⇄
        </button>
        <label>
          <span>Pra onde?</span>
          <strong>Salvador</strong>
          <small>SSA · Dois de Julho</small>
        </label>
        <label>
          <span>Ida</span>
          <strong>18 set, qui</strong>
          <small>2025</small>
        </label>
        <label>
          <span>Volta</span>
          <strong>25 set, qui</strong>
          <small>2025</small>
        </label>
        <label>
          <span>Quem vai?</span>
          <strong>1 adulto</strong>
          <small>Econômica</small>
        </label>
        <button className="primary search-button">
          Buscar voos <span>→</span>
        </button>
      </div>
    </form>
  )
}
