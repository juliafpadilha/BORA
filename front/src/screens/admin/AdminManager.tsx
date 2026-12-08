import { FormEvent, useState } from "react"
import type { Screen } from "../../types"
import { AdminShell, AdminTop } from "../../components/admin/AdminChrome"

type AdminKind = "capitals" | "aircraft" | "flights"
const adminData = {
  capitals: [
    ["Salvador", "BA", "SSA", "Ativa"],
    ["São Paulo", "SP", "GRU", "Ativa"],
    ["Brasília", "DF", "BSB", "Ativa"],
    ["Recife", "PE", "REC", "Ativa"],
    ["Belém", "PA", "BEL", "Ativa"],
  ],
  aircraft: [
    ["PR-BRA", "Airbus A320", "174 assentos", "Em operação"],
    ["PR-BRB", "Airbus A320neo", "186 assentos", "Em operação"],
    ["PR-BRC", "Embraer E195-E2", "136 assentos", "Em operação"],
    ["PR-BRD", "Airbus A320", "174 assentos", "Manutenção"],
  ],
  flights: [
    ["BR2041", "GRU → SSA", "18 set · 08:20", "R$ 489"],
    ["BR1170", "BSB → REC", "18 set · 09:05", "R$ 432"],
    ["BR3088", "CNF → FOR", "18 set · 09:40", "R$ 515"],
    ["BR2254", "GIG → BEL", "18 set · 10:15", "R$ 598"],
  ],
}

export function AdminManager({
  kind,
  onNavigate,
}: {
  kind: AdminKind
  onNavigate: (screen: Screen) => void
}) {
  const config = {
    capitals: {
      title: "Capitais atendidas",
      eyebrow: "Malha aérea",
      action: "Nova capital",
      heads: ["Capital", "UF", "Aeroporto", "Status"],
    },
    aircraft: {
      title: "Aeronaves",
      eyebrow: "Frota",
      action: "Nova aeronave",
      heads: ["Prefixo", "Modelo", "Capacidade", "Status"],
    },
    flights: {
      title: "Voos programados",
      eyebrow: "Operação",
      action: "Novo voo",
      heads: ["Voo", "Rota", "Data e horário", "Preço base"],
    },
  }[kind]
  const [rows, setRows] = useState(adminData[kind])
  const [formOpen, setFormOpen] = useState(false)
  const [toast, setToast] = useState(false)
  const add = (e: FormEvent) => {
    e.preventDefault()
    const next =
      kind === "capitals"
        ? ["Curitiba", "PR", "CWB", "Ativa"]
        : kind === "aircraft"
          ? ["PR-BRF", "Embraer E195-E2", "136 assentos", "Em operação"]
          : ["BR4092", "CWB → BSB", "20 set · 14:30", "R$ 475"]
    setRows([...rows, next])
    setFormOpen(false)
    setToast(true)
    setTimeout(() => setToast(false), 2500)
  }
  return (
    <AdminShell active={`admin-${kind}` as Screen} onNavigate={onNavigate}>
      <AdminTop
        eyebrow={config.eyebrow}
        title={config.title}
        action={config.action}
        onAction={() => setFormOpen(true)}
      />
      {toast && (
        <div className="admin-toast">
          <span>✓</span> Cadastro realizado com sucesso.
        </div>
      )}
      <div className="manager-tools">
        <label>
          ⌕<input placeholder={`Buscar em ${config.title.toLowerCase()}...`} />
        </label>
        <button>Filtros⌄</button>
        <span>{rows.length} registros</span>
      </div>
      <section className="manager-card">
        <div className="manager-row manager-head">
          {config.heads.map((h) => (
            <span key={h}>{h}</span>
          ))}
          <span>Ações</span>
        </div>
        {rows.map((row, i) => (
          <div className="manager-row" key={row[0]}>
            {row.map((cell, j) => (
              <span key={cell}>
                {j === 3 ? (
                  <b
                    className={`entity-status ${
                      cell.includes("Manutenção") ? "warning" : ""
                    }`}
                  >
                    {cell}
                  </b>
                ) : (
                  cell
                )}
              </span>
            ))}
            <span className="row-actions">
              <button onClick={() => setFormOpen(true)}>Editar</button>
              <button>•••</button>
            </span>
          </div>
        ))}
      </section>
      <div className="pagination">
        <button>←</button>
        <b>1</b>
        <button>2</button>
        <button>→</button>
      </div>
      {formOpen && (
        <div className="modal-backdrop" onMouseDown={() => setFormOpen(false)}>
          <form
            className="admin-modal"
            onSubmit={add}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="admin-card-title">
              <div>
                <span className="eyebrow">{config.eyebrow}</span>
                <h2>{config.action}</h2>
              </div>
              <button type="button" onClick={() => setFormOpen(false)}>
                ×
              </button>
            </div>
            <div className="admin-form">
              {config.heads.map((h, i) => (
                <label key={h}>
                  {h}
                  <input
                    required
                    defaultValue={
                      kind === "capitals"
                        ? ["Curitiba", "PR", "CWB", "Ativa"][i]
                        : kind === "aircraft"
                          ? ["PR-BRF", "Embraer E195-E2", "136", "Em operação"][
                              i
                            ]
                          : ["BR4092", "CWB → BSB", "20/09/2025 14:30", "475"][
                              i
                            ]
                    }
                  />
                </label>
              ))}
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="secondary"
                onClick={() => setFormOpen(false)}
              >
                Cancelar
              </button>
              <button className="primary">Salvar cadastro</button>
            </div>
          </form>
        </div>
      )}
    </AdminShell>
  )
}
