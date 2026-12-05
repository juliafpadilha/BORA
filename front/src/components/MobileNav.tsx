import type { Screen } from "../types"

export function MobileNav({
  screen,
  onNavigate,
  loggedIn,
}: {
  screen: Screen
  onNavigate: (screen: Screen) => void
  loggedIn: boolean
}) {
  const items: {
    target: Screen
    label: string
    icon: string
    active: Screen[]
  }[] = [
    { target: "home", label: "Início", icon: "⌂", active: ["home"] },
    {
      target: "results",
      label: "Voar",
      icon: "↗",
      active: ["results", "seats", "checkout", "success"],
    },
    {
      target: "explore",
      label: "Descobrir",
      icon: "◎",
      active: ["explore", "package", "play"],
    },
    {
      target: "loyalty",
      label: "BORA+",
      icon: "+",
      active: ["loyalty", "preferences"],
    },
    {
      target: loggedIn ? "profile" : "login",
      label: "Conta",
      icon: "○",
      active: ["login", "profile", "trips", "checkin", "boarding"],
    },
  ]
  return (
    <nav className="mobile-nav" aria-label="Navegação móvel">
      {items.map((item) => (
        <button
          key={item.label}
          className={item.active.includes(screen) ? "active" : ""}
          onClick={() => onNavigate(item.target)}
          aria-label={item.label}
        >
          <span>{item.icon}</span>
          <b>{item.label}</b>
        </button>
      ))}
    </nav>
  )
}
