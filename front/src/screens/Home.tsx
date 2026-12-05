import { SearchForm } from "../components/SearchForm"

export function Home({ onSearch }: { onSearch: () => void }) {
  return (
    <>
      <main>
        <section className="hero">
          <div className="hero-art" aria-hidden="true">
            <div className="sun" />
            <div className="route-line" />
          </div>
          <div className="hero-content">
            <span className="eyebrow">O Brasil é logo ali</span>
            <h1>
              Tem tanto Brasil
              <br />
              pra gente <em>viver.</em>
            </h1>
            <p>
              Bora pra Brasília. Bora pra Salvador.
              <br />
              Bora pra casa.
            </p>
          </div>
          <div className="hero-photo">
            <img
              src="https://images.unsplash.com/photo-1708397749573-f404344f0048?auto=format&fit=crop&w=1200&q=85"
              alt="Vista colorida do centro histórico de Salvador"
            />
            <div className="photo-caption">
              <span>Destino da vez</span>
              <strong>Salvador, BA</strong>
            </div>
          </div>
        </section>
        <section className="search-wrap">
          <SearchForm onSearch={onSearch} />
        </section>
        <section className="trust-strip">
          <div>
            <b>26</b>
            <span>capitais conectadas</span>
          </div>
          <div>
            <b>1 bagagem</b>
            <span>de mão incluída</span>
          </div>
          <div>
            <b>BORA+</b>
            <span>milhas em cada viagem</span>
          </div>
          <p>Valores e disponibilidade exibidos são demonstrativos.</p>
        </section>
        <section className="editorial">
          <div>
            <span className="eyebrow terracotta">Jeito BORA de viajar</span>
            <h2>
              Mais perto do que
              <br />
              faz o Brasil ser Brasil.
            </h2>
          </div>
          <div className="editorial-cards">
            <article className="mini-card yellow">
              <span>01</span>
              <h3>
                Preço claro,
                <br />
                sem surpresa
              </h3>
              <p>Você sabe quanto paga em cada etapa.</p>
            </article>
            <article className="mini-card blue">
              <span>02</span>
              <h3>
                Do seu jeito,
                <br />
                no seu ritmo
              </h3>
              <p>Escolha seu lugar e monte sua viagem.</p>
            </article>
          </div>
        </section>
      </main>
    </>
  )
}
