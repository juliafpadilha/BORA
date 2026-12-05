import { Logo } from "./Logo"

export function Header({
  goHome,
  goTrips,
  goAccount,
  goAdmin,
  goLoyalty,
  goExplore,
  loggedIn,
}: {
  goHome: () => void
  goTrips: () => void
  goAccount: () => void
  goAdmin: () => void
  goLoyalty: () => void
  goExplore: () => void
  loggedIn: boolean
}) {
  return (
    <header className="header">
      <button className="logo-button" onClick={goHome}>
        <Logo />
      </button>
      <nav className="nav" aria-label="Navegação principal">
        <button onClick={goHome}>Comprar passagem</button>
        <button onClick={goTrips}>Minhas viagens</button>
        <button onClick={goExplore}>Descobrir</button>
        <button onClick={goLoyalty}>BORA+</button>
        <button className="admin-link" onClick={goAdmin}>
          Admin
        </button>
        <button className="account" onClick={goAccount}>
          {loggedIn ? "Olá, Julia" : "Entrar"} <span>↗</span>
        </button>
      </nav>
    </header>
  )
}
