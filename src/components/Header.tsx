import { ArrowUpRight } from './Icons'

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="Stone Sun，回到顶部">
          <span className="brand-mark" aria-hidden="true">
            S
          </span>
          <span className="brand-name">Stone Sun</span>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-sub">作品集</span>
        </a>

        <nav className="site-nav" aria-label="主导航">
          <a href="#work">作品</a>
          <a href="#notes">笔记</a>
          <a className="nav-about" href="#about">
            关于
          </a>
          <a className="nav-contact" href="#contact">
            联系
            <ArrowUpRight width={13} height={13} />
          </a>
        </nav>
      </div>
    </header>
  )
}
