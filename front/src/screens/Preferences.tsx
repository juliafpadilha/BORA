import { useState } from "react"

export function Preferences({ onBack }: { onBack: () => void }) {
  const [zone, setZone] = useState("tranquila")
  const [saved, setSaved] = useState(false)
  return (
    <main className="preference-page">
      <button className="back" onClick={onBack}>
        ← Voltar ao BORA+
      </button>
      <div className="flow-heading">
        <div>
          <span className="eyebrow">Seu jeito de voar</span>
          <h1>Qual clima combina com você?</h1>
          <p>
            Usaremos sua preferência quando houver disponibilidade na aeronave.
          </p>
        </div>
      </div>
      <section className="zone-grid">
        <button
          className={zone === "familia" ? "active" : ""}
          onClick={() => setZone("familia")}
        >
          <span className="zone-art family">○ ○ ○</span>
          <b>Área família</b>
          <p>
            Mais próxima de famílias e grupos, com um ambiente mais animado.
          </p>
          <i>{zone === "familia" ? "Selecionada" : "Selecionar"}</i>
        </button>
        <button
          className={zone === "tranquila" ? "active" : ""}
          onClick={() => setZone("tranquila")}
        >
          <span className="zone-art quiet">≋</span>
          <b>Área tranquila</b>
          <p>Para quem prefere um ambiente mais silencioso durante o voo.</p>
          <i>{zone === "tranquila" ? "Selecionada" : "Selecionar"}</i>
        </button>
        <button
          className={zone === "social" ? "active" : ""}
          onClick={() => setZone("social")}
        >
          <span className="zone-art social">⌁</span>
          <b>Área encontro</b>
          <p>
            Para viajar perto de quem gosta de conversar e compartilhar dicas.
          </p>
          <i>{zone === "social" ? "Selecionada" : "Selecionar"}</i>
        </button>
      </section>
      <div className="preference-save">
        <p>
          <b>Importante:</b> esta é uma preferência demonstrativa, não uma
          garantia de localização.
        </p>
        <button className="primary" onClick={() => setSaved(true)}>
          {saved ? "Preferência salva ✓" : "Salvar preferência"}
        </button>
      </div>
    </main>
  )
}
