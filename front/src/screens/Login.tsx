import { FormEvent } from "react"

export function Login({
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
    <main className="auth-page">
      <section className="auth-message">
        <span className="eyebrow">Sua BORA, do seu jeito</span>
        <h1>Pronta pra próxima?</h1>
        <p>
          Acesse suas viagens, faça check-in e acompanhe suas milhas em um só
          lugar.
        </p>
        <div className="auth-stamp">
          Bora pra casa.
          <br />
          Bora com a gente.
        </div>
      </section>
      <form className="auth-card" onSubmit={submit}>
        <button type="button" className="back" onClick={onBack}>
          ← Voltar
        </button>
        <span className="eyebrow">Acesse sua conta</span>
        <h2>Que bom te ver.</h2>
        <label>
          E-mail
          <input required type="email" defaultValue="julia@email.com" />
        </label>
        <label>
          Senha
          <input required type="password" defaultValue="bora1234" />
        </label>
        <button type="button" className="forgot">
          Esqueci minha senha
        </button>
        <button className="primary wide">
          Entrar na minha conta <span>→</span>
        </button>
        <p className="prototype-note">
          Acesso demonstrativo — nenhuma autenticação real será realizada.
        </p>
        <div className="auth-divider">
          <span>ou</span>
        </div>
        <button type="button" className="secondary wide" onClick={onLogin}>
          Criar uma conta BORA
        </button>
      </form>
    </main>
  )
}
