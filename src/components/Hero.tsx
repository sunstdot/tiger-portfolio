import { ArrowDown, ArrowUpRight } from './Icons'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Product Engineer · Independent Maker
          </p>

          <h1 id="hero-title" className="hero-title">
            把想法，
            <br />
            做成产品
            <span className="title-mark" aria-hidden="true" />
          </h1>

          <p className="hero-tagline">DESIGN · ENGINEERING · SHIPPING</p>

          <p className="hero-summary">
            我是 <strong>Stone Sun</strong>
            ，一名产品工程师。12 年研发经验，做过前端，也写过后端。现在独立完成从想法到上线的整条链路。
          </p>

          <div className="hero-actions">
            <a className="button button-solid" href="#work">
              查看作品
              <ArrowDown width={16} height={16} />
            </a>
            <a className="text-link" href="mailto:sunshitao2@gmail.com">
              sunshitao2@gmail.com
              <ArrowUpRight width={15} height={15} />
            </a>
          </div>
        </div>

        <aside className="identity-card" aria-label="Stone Sun 的个人名片">
          <div className="identity-top">
            <span>STONE SUN</span>
            <span>PORTFOLIO / 2026</span>
          </div>

          <div className="identity-center" aria-hidden="true">
            <span className="identity-initials">SS</span>
            <span className="identity-seal">石</span>
          </div>

          <div className="identity-bottom">
            <p>
              产品工程师
              <br />
              独立开发者
            </p>
            <span className="identity-no">NO. 001</span>
          </div>
        </aside>
      </div>

      <div className="container">
        <dl className="facts">
          <div>
            <dt>12 YEARS</dt>
            <dd>研发经验</dd>
          </div>
          <div>
            <dt>FULL STACK</dt>
            <dd>前端 · 后端</dd>
          </div>
          <div>
            <dt>INDEPENDENT</dt>
            <dd>从 0 到 1</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
