import type { Screen } from "../types"
import { pelourinho, rio, salvador } from "../data/images"

export function Explore({
  onNavigate,
}: {
  onNavigate: (screen: Screen) => void
}) {
  return (
    <main className="explore-page">
      <section className="explore-hero">
        <img
          src={rio}
          alt="Vista aérea do Rio de Janeiro entre mar e montanhas"
        />
        <div>
          <span className="eyebrow">BORA descobrir</span>
          <h1>
            Viajar também é<br />
            se deixar transformar.
          </h1>
          <p>
            Destinos, encontros e experiências para viver o Brasil de perto.
          </p>
        </div>
      </section>
      <nav className="explore-tabs">
        <button className="active">Para onde ir</button>
        <button>Experiências</button>
        <button onClick={() => onNavigate("package")}>Pacotes</button>
        <button onClick={() => onNavigate("play")}>BORA Play</button>
      </nav>
      <section className="destination-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow terracotta">Capitais do Brasil</span>
            <h2>Pra onde a vontade aponta?</h2>
          </div>
          <button>Ver todos os destinos →</button>
        </div>
        <div className="destination-grid">
          <article
            className="destination-large"
            onClick={() => onNavigate("package")}
          >
            <img src={salvador} alt="Centro histórico de Salvador" />
            <div>
              <span>BAHIA</span>
              <h3>Salvador</h3>
              <p>História, música e mar no mesmo compasso.</p>
              <b>A partir de R$ 426</b>
            </div>
          </article>
          <article>
            <img src={rio} alt="Rio de Janeiro visto do alto" />
            <div>
              <span>RIO DE JANEIRO</span>
              <h3>Rio de Janeiro</h3>
              <b>A partir de R$ 389</b>
            </div>
          </article>
          <article>
            <img src={pelourinho} alt="Rua histórica e colorida em Salvador" />
            <div>
              <span>PERNAMBUCO</span>
              <h3>Recife</h3>
              <b>A partir de R$ 472</b>
            </div>
          </article>
        </div>
      </section>
      <section className="experience-strip">
        <div>
          <span className="eyebrow">Experiências locais</span>
          <h2>
            Chegue como visitante.
            <br />
            Volte fazendo parte.
          </h2>
          <button
            className="light-button"
            onClick={() => onNavigate("package")}
          >
            Conhecer experiências →
          </button>
        </div>
        <div className="experience-list">
          <article>
            <span>01</span>
            <h3>Sabores do Recôncavo</h3>
            <p>Uma manhã entre feira, cozinha e boas conversas.</p>
            <b>Salvador · 4 horas</b>
          </article>
          <article>
            <span>02</span>
            <h3>Rio em movimento</h3>
            <p>Arte, arquitetura e samba pelo centro da cidade.</p>
            <b>Rio de Janeiro · 3 horas</b>
          </article>
        </div>
      </section>
      <section className="play-banner">
        <div className="record">
          BORA
          <br />
          PLAY
        </div>
        <div>
          <span className="eyebrow">Trilha de viagem</span>
          <h2>Escute o Brasil antes mesmo de chegar.</h2>
          <p>Playlists, histórias e sons dos destinos BORA.</p>
        </div>
        <button className="primary" onClick={() => onNavigate("play")}>
          Abrir BORA Play →
        </button>
      </section>
    </main>
  )
}
