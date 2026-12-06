import { useState } from "react"
import type { Screen } from "../types"

export function Loyalty({
  onNavigate,
}: {
  onNavigate: (screen: Screen) => void
}) {
  const [redeemed, setRedeemed] = useState(false)
  return (
    <main className="loyalty-page">
      <section className="loyalty-hero">
        <div>
          <span className="eyebrow">Programa BORA+</span>
          <h1>
            Quanto mais Brasil,
            <br />
            mais longe você vai.
          </h1>
          <p>Suas viagens viram milhas, benefícios e novas histórias.</p>
          <button
            className="light-button"
            onClick={() => onNavigate("explore")}
          >
            Explorar destinos →
          </button>
        </div>
        <div className="loyalty-balance">
          <span>Seu saldo</span>
          <strong>4.280</strong>
          <b>milhas BORA+</b>
          <div>
            <i />
            <span>720 milhas para o nível Prata</span>
          </div>
        </div>
      </section>
      <section className="loyalty-content">
        <div className="loyalty-title">
          <div>
            <span className="eyebrow">Seu nível</span>
            <h2>Bronze, com muito Brasil pela frente.</h2>
          </div>
          <span className="level-badge">BRONZE · 2025</span>
        </div>
        <div className="benefit-grid">
          <article>
            <b>01</b>
            <h3>Milhas em dobro</h3>
            <p>Em experiências culturais selecionadas.</p>
          </article>
          <article>
            <b>02</b>
            <h3>Escolha primeiro</h3>
            <p>Acesso antecipado a ofertas BORA.</p>
          </article>
          <article>
            <b>03</b>
            <h3>Seu lugar</h3>
            <p>Preferências de cabine salvas na conta.</p>
            <button onClick={() => onNavigate("preferences")}>
              Configurar →
            </button>
          </article>
        </div>
        <section className="coupon-section">
          <div>
            <span className="eyebrow">Resgate do mês</span>
            <h2>Um empurrãozinho pra próxima.</h2>
          </div>
          <article className={redeemed ? "redeemed" : ""}>
            <div>
              <span>CUPOM BORA+</span>
              <strong>R$ 80</strong>
              <p>de desconto em voos nacionais</p>
            </div>
            <b>2.000 milhas</b>
            <button className="primary" onClick={() => setRedeemed(true)}>
              {redeemed ? "Resgatado ✓" : "Resgatar cupom"}
            </button>
          </article>
        </section>
        <section className="miles-history">
          <div className="admin-card-title">
            <div>
              <h2>Histórico recente</h2>
              <p>Movimentações demonstrativas</p>
            </div>
            <button>Ver extrato completo</button>
          </div>
          {[
            ["Voo GRU → SSA", "+ 489", "18 set"],
            ["Bônus de boas-vindas", "+ 1.000", "02 ago"],
            ["Cupom BORA Verão", "− 1.500", "15 jul"],
          ].map((x) => (
            <div key={x[0]}>
              <span>
                {x[0]}
                <small>{x[2]}</small>
              </span>
              <b className={x[1].startsWith("+") ? "positive" : ""}>
                {x[1]} milhas
              </b>
            </div>
          ))}
        </section>
      </section>
    </main>
  )
}
