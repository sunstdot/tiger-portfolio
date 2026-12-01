export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {year} Stone Sun · 作品截图仅用于个人展示</p>
        <p className="footer-built">React · TypeScript · Vite</p>
        <a href="#top">回到顶部 ↑</a>
      </div>
    </footer>
  )
}
