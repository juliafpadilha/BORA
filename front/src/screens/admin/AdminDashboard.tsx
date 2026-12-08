import type { Screen } from "../../types"
import { AdminShell, AdminTop } from "../../components/admin/AdminChrome"

export function AdminDashboard({
  onNavigate,
}: {
  onNavigate: (screen: Screen) => void
}) {
  return (
    <AdminShell active="admin-dashboard" onNavigate={onNavigate}>
      <AdminTop eyebrow="Quinta, 18 de setembro" title="Bom dia, Bárbara." />
      <div className="admin-notice">
        <span>!</span>
        <p>
          <b>Operação demonstrativa</b> — todos os dados deste painel são
          fictícios e não representam voos reais.
        </p>
      </div>
      <section className="metric-grid">
        <article>
          <span>Voos hoje</span>
          <strong>42</strong>
          <small className="positive">↑ 8% vs. ontem</small>
        </article>
        <article>
          <span>Em operação</span>
          <strong>38</strong>
          <small>4 programados</small>
        </article>
        <article>
          <span>Ocupação média</span>
          <strong>84%</strong>
          <small className="positive">↑ 3,2% esta semana</small>
        </article>
        <article>
          <span>Passageiros</span>
          <strong>5.248</strong>
          <small>Embarques previstos</small>
        </article>
      </section>
      <section className="admin-panels">
        <article className="operation-card">
          <div className="admin-card-title">
            <div>
              <h2>Próximas partidas</h2>
              <p>Atualização demonstrativa</p>
            </div>
            <button onClick={() => onNavigate("admin-flights")}>
              Ver todos →
            </button>
          </div>
          <div className="operation-table">
            <div className="table-head">
              <span>Voo</span>
              <span>Rota</span>
              <span>Partida</span>
              <span>Aeronave</span>
              <span>Status</span>
            </div>
            {[
              ["BR2041", "GRU → SSA", "08:20", "PR-BRA", "Embarque"],
              ["BR1170", "BSB → REC", "09:05", "PR-BRC", "No horário"],
              ["BR3088", "CNF → FOR", "09:40", "PR-BRE", "No horário"],
              ["BR2254", "GIG → BEL", "10:15", "PR-BRB", "Atrasado"],
            ].map((row, i) => (
              <div className="table-row" key={row[0]}>
                {row.map((cell, j) => (
                  <span key={cell} className={j === 4 ? `status s${i}` : ""}>
                    {cell}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </article>
        <article className="network-card">
          <div className="admin-card-title">
            <div>
              <h2>Malha BORA</h2>
              <p>Capitais atendidas</p>
            </div>
          </div>
          <div className="network-visual">
            <span className="pin p1" />
            <span className="pin p2" />
            <span className="pin p3" />
            <span className="pin p4" />
            <strong>26</strong>
            <small>capitais conectadas</small>
          </div>
          <div className="network-stats">
            <span>
              <b>32</b> rotas ativas
            </span>
            <span>
              <b>8</b> aeronaves
            </span>
          </div>
        </article>
      </section>
    </AdminShell>
  )
}
