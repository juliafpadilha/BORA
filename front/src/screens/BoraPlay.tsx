import { useState } from "react"

export function BoraPlay({ onBack }: { onBack: () => void }) {
  const [playing, setPlaying] = useState(0)
  const tracks = [
    ["A Bahia de todos os sons", "Especial de destino · 18 min"],
    ["Caminhos do samba", "Playlist · 42 min"],
    ["Arquitetura que fala", "Brasília · Podcast · 24 min"],
    ["Do mangue ao mar", "Recife · Playlist · 36 min"],
  ]
  return (
    <main className="play-page">
      <button className="back light-back" onClick={onBack}>
        ← Voltar para descobrir
      </button>
      <section className="play-intro">
        <span className="eyebrow">BORA Play</span>
        <h1>
          O Brasil no ouvido.
          <br />A viagem já começou.
        </h1>
        <p>
          Conteúdos demonstrativos para acompanhar você antes, durante e depois
          do voo.
        </p>
      </section>
      <section className="now-playing">
        <div className="album">
          <span>BORA</span>
          <strong>BAHIA</strong>
          <i>PLAY</i>
        </div>
        <div>
          <span className="eyebrow">Tocando agora</span>
          <h2>{tracks[playing][0]}</h2>
          <p>{tracks[playing][1]}</p>
          <div className="player-progress">
            <i />
          </div>
          <div className="player-controls">
            <button>↶</button>
            <button className="play-control">Ⅱ</button>
            <button onClick={() => setPlaying((playing + 1) % tracks.length)}>
              ↷
            </button>
          </div>
        </div>
      </section>
      <section className="track-list">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Feito para sua rota</span>
            <h2>Continue ouvindo</h2>
          </div>
        </div>
        {tracks.map((t, i) => (
          <button
            key={t[0]}
            className={playing === i ? "active" : ""}
            onClick={() => setPlaying(i)}
          >
            <span>{String(i + 1).padStart(2, "0")}</span>
            <div>
              <b>{t[0]}</b>
              <small>{t[1]}</small>
            </div>
            <i>{playing === i ? "Ⅱ" : "▶"}</i>
          </button>
        ))}
      </section>
    </main>
  )
}
