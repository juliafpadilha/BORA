import type { Screen } from "../types"
import { AccountShell } from "../components/AccountShell"

export function Profile({
  onNavigate,
}: {
  onNavigate: (screen: Screen) => void
}) {
  return (
    <AccountShell active="profile" onNavigate={onNavigate}>
      <div className="account-heading">
        <div>
          <span className="eyebrow">Minha conta</span>
          <h1>Oi, Julia.</h1>
          <p>Seus dados e preferências de viagem.</p>
        </div>
        <div className="miles-pill">
          <span>Saldo BORA+</span>
          <strong>4.280</strong>
          <small>milhas disponíveis</small>
        </div>
      </div>
      <section className="profile-grid">
        <article className="info-card">
          <div className="card-title">
            <h2>Informações pessoais</h2>
            <button>Editar</button>
          </div>
          <dl>
            <div>
              <dt>Nome completo</dt>
              <dd>Julia Padilha</dd>
            </div>
            <div>
              <dt>CPF</dt>
              <dd>•••.456.789-••</dd>
            </div>
            <div>
              <dt>Data de nascimento</dt>
              <dd>14 de junho de 1992</dd>
            </div>
          </dl>
        </article>
        <article className="info-card">
          <div className="card-title">
            <h2>Contato</h2>
            <button>Editar</button>
          </div>
          <dl>
            <div>
              <dt>E-mail</dt>
              <dd>julia@email.com</dd>
            </div>
            <div>
              <dt>Celular</dt>
              <dd>(11) 99876-4321</dd>
            </div>
            <div>
              <dt>Cidade</dt>
              <dd>São Paulo, SP</dd>
            </div>
          </dl>
        </article>
        <article className="info-card preference-card">
          <div className="card-title">
            <h2>Preferências de viagem</h2>
            <button>Alterar</button>
          </div>
          <div className="preference-tags">
            <span>Assento no corredor</span>
            <span>Área tranquila</span>
            <span>Refeição vegetariana</span>
          </div>
        </article>
        <article className="miles-card">
          <span className="eyebrow">BORA+</span>
          <h2>4.280 milhas</h2>
          <p>Faltam 720 milhas para seu próximo cupom.</p>
          <div className="miles-progress">
            <i />
          </div>
          <button>Ver extrato de milhas →</button>
        </article>
      </section>
    </AccountShell>
  )
}
