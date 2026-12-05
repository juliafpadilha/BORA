import type { Screen } from "../types"
import { AccountShell } from "../components/AccountShell"

export function Trips({
  onNavigate,
}: {
  onNavigate: (screen: Screen) => void
}) {
  return (
    <AccountShell active="trips" onNavigate={onNavigate}>
      <div className="account-heading">
        <div>
          <span className="eyebrow">Minhas viagens</span>
          <h1>Seus próximos destinos.</h1>
          <p>Consulte reservas e prepare seu embarque.</p>
        </div>
        <button className="secondary" onClick={() => onNavigate("home")}>
          Buscar outra viagem
        </button>
      </div>
      <div className="trip-tabs">
        <button className="active">
          Próximas <span>1</span>
        </button>
        <button>
          Anteriores <span>1</span>
        </button>
      </div>
      <article className="upcoming-trip">
        <div className="trip-image">
          <img
            src="https://images.unsplash.com/photo-1708397749573-f404344f0048?auto=format&fit=crop&w=700&q=80"
            alt="Centro histórico de Salvador"
          />
          <span>Check-in disponível</span>
        </div>
        <div className="trip-details">
          <div className="trip-date">
            <span>18</span>
            <div>
              <b>SET</b>
              <small>Quinta-feira</small>
            </div>
          </div>
          <div className="trip-route">
            <span>GRU</span>
            <i>→</i>
            <span>SSA</span>
            <small>São Paulo para Salvador · Direto</small>
          </div>
          <div className="trip-data">
            <span>
              <small>Voo</small>
              <b>BR2041</b>
            </span>
            <span>
              <small>Horário</small>
              <b>08:20</b>
            </span>
            <span>
              <small>Reserva</small>
              <b>B0RA25</b>
            </span>
            <span>
              <small>Passageiro</small>
              <b>Julia Padilha</b>
            </span>
          </div>
          <div className="trip-actions">
            <button className="primary" onClick={() => onNavigate("checkin")}>
              Fazer check-in <span>→</span>
            </button>
            <button className="secondary">Ver detalhes</button>
          </div>
        </div>
      </article>
      <div className="empty-help">
        <div>?</div>
        <p>
          <b>Precisa alterar sua viagem?</b>
          <br />
          Consulte as condições da tarifa antes de solicitar mudanças ou
          cancelamento.
        </p>
        <button>Consultar regras</button>
      </div>
    </AccountShell>
  )
}
