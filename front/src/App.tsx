import { useState } from "react"
import type { Screen } from "./types"
import { Footer } from "./components/Footer"
import { Header } from "./components/Header"
import { MobileNav } from "./components/MobileNav"
import { Home } from "./screens/Home"
import { Results } from "./screens/Results"
import { Seats } from "./screens/Seats"
import { Checkout } from "./screens/Checkout"
import { Success } from "./screens/Success"
import { Login } from "./screens/Login"
import { Profile } from "./screens/Profile"
import { Trips } from "./screens/Trips"
import { Checkin } from "./screens/Checkin"
import { BoardingPass } from "./screens/BoardingPass"
import { Loyalty } from "./screens/Loyalty"
import { Explore } from "./screens/Explore"
import { PackageDetail } from "./screens/PackageDetail"
import { Preferences } from "./screens/Preferences"
import { BoraPlay } from "./screens/BoraPlay"
import { AdminLogin } from "./screens/admin/AdminLogin"
import { AdminDashboard } from "./screens/admin/AdminDashboard"
import { AdminManager } from "./screens/admin/AdminManager"

export default function App() {
  const [screen, setScreen] = useState<Screen>("home")
  const [flight, setFlight] = useState("BR2041")
  const [seat, setSeat] = useState("8C")
  const [loggedIn, setLoggedIn] = useState(false)
  const go = (next: Screen) => {
    setScreen(next)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }
  const requireAccount = (destination: "trips" | "profile") =>
    loggedIn ? go(destination) : go("login")
  const isAdmin = screen.startsWith("admin-")

  return (
    <div className="app">
      {!isAdmin && (
        <Header
          goHome={() => go("home")}
          goTrips={() => requireAccount("trips")}
          goAccount={() => requireAccount("profile")}
          goAdmin={() => go("admin-login")}
          goLoyalty={() => go("loyalty")}
          goExplore={() => go("explore")}
          loggedIn={loggedIn}
        />
      )}
      {screen === "home" && <Home onSearch={() => go("results")} />}
      {screen === "results" && (
        <Results
          onBack={() => go("home")}
          onSelect={(id) => {
            setFlight(id)
            go("seats")
          }}
        />
      )}
      {screen === "seats" && (
        <Seats
          flight={flight}
          onBack={() => go("results")}
          onContinue={(s) => {
            setSeat(s)
            go("checkout")
          }}
        />
      )}
      {screen === "checkout" && (
        <Checkout
          seat={seat}
          onBack={() => go("seats")}
          onConfirm={() => go("success")}
        />
      )}
      {screen === "success" && (
        <Success seat={seat} onHome={() => go("home")} />
      )}
      {screen === "login" && (
        <Login
          onBack={() => go("home")}
          onLogin={() => {
            setLoggedIn(true)
            go("profile")
          }}
        />
      )}
      {screen === "profile" && <Profile onNavigate={go} />}
      {screen === "trips" && <Trips onNavigate={go} />}
      {screen === "checkin" && (
        <Checkin
          seat={seat}
          onBack={() => go("trips")}
          onContinue={() => go("boarding")}
        />
      )}
      {screen === "boarding" && (
        <BoardingPass seat={seat} onTrips={() => go("trips")} />
      )}
      {screen === "loyalty" && <Loyalty onNavigate={go} />}
      {screen === "explore" && <Explore onNavigate={go} />}
      {screen === "package" && <PackageDetail onNavigate={go} />}
      {screen === "preferences" && <Preferences onBack={() => go("loyalty")} />}
      {screen === "play" && <BoraPlay onBack={() => go("explore")} />}
      {screen === "admin-login" && (
        <AdminLogin
          onBack={() => go("home")}
          onLogin={() => go("admin-dashboard")}
        />
      )}
      {screen === "admin-dashboard" && <AdminDashboard onNavigate={go} />}
      {screen === "admin-capitals" && (
        <AdminManager kind="capitals" onNavigate={go} />
      )}
      {screen === "admin-aircraft" && (
        <AdminManager kind="aircraft" onNavigate={go} />
      )}
      {screen === "admin-flights" && (
        <AdminManager kind="flights" onNavigate={go} />
      )}
      {!isAdmin && <Footer />}
      {!isAdmin && (
        <MobileNav
          screen={screen}
          loggedIn={loggedIn}
          onNavigate={(target) =>
            target === "profile" || target === "trips"
              ? requireAccount(target)
              : go(target)
          }
        />
      )}
    </div>
  )
}
