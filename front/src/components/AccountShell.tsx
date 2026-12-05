import type { ReactNode } from "react"
import type { Screen } from "../types"

export function AccountShell({
  active,
  onNavigate,
  children,
}: {
  active: "profile" | "trips"
  onNavigate: (screen: Screen) => void
  children: ReactNode
}) {
  return (
    <main className="account-page">
      <aside className="account-sidebar">
        <div className="avatar">MO</div>
        <strong>Julia Padilha</strong>
        <span>Cliente BORA+ · Bronze</span>
        <nav>
          <button
            className={active === "trips" ? "active" : ""}
            onClick={() => onNavigate("trips")}
          >
            Minhas viagens <b>2</b>
          </button>
          <button
            className={active === "profile" ? "active" : ""}
            onClick={() => onNavigate("profile")}
          >
            Meu perfil
          </button>
          <button onClick={() => onNavigate("profile")}>Minhas milhas</button>
          <button onClick={() => onNavigate("home")}>Sair</button>
        </nav>
      </aside>
      <section className="account-content">{children}</section>
    </main>
  )
}
