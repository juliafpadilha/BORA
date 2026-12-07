import { FormEvent } from "react"
import { Logo } from "../../components/Logo"

export function AdminLogin({
  onLogin,
  onBack,
}: {
  onLogin: () => void
  onBack: () => void
}) {
  const submit = (e: FormEvent) => {
    e.preventDefault()
    onLogin()
  }
  return (
    <main className="admin-login-page">
      <button className="back" onClick={onBack}>
        ← Voltar para o site
      </button>
      <div className="admin-login-grid">
        <section>
          <Logo />
          <span className="admin-label">Painel de operações</span>
          <h1>
            O Brasil
            <br />
            em movimento.
          </h1>
          <p>Gerencie a malha, a frota e os destinos atendidos pela BORA.</p>
        </section>
        <form onSubmit={submit}>
          <span className="eyebrow">Acesso administrativo</span>
          <h2>Entrar no painel</h2>
          <label>
            E-mail corporativo
            <input
              required
              type="email"
              defaultValue="operacoes@voebora.com.br"
            />
          </label>
          <label>
            Senha
            <input required type="password" defaultValue="admin123" />
          </label>
          <button className="primary wide">
            Acessar operações <span>→</span>
          </button>
          <p>Acesso exclusivamente demonstrativo.</p>
        </form>
      </div>
    </main>
  )
}
