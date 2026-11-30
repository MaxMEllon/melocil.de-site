import { ContributionGraph } from '@/components/ContributionGraph'
import { Showcase } from '@/components/Showcase'
import { loadAppearances, ROLE_LABELS } from '@/lib/appearances'
import { buildYearGrid, listYears } from '@/lib/heatmap'

const LEGEND = ['DJ', 'VJ', 'DJVJ'] as const

const LINKS = [
  { label: 'X', href: 'https://twitter.com/zyzyzy_vl' },
  { label: 'YouTube', href: 'https://www.youtube.com/@zyzyzy012' },
  { label: 'Mixcloud', href: 'https://www.mixcloud.com/melocilde/' },
  {
    label: 'VRChat',
    href: 'https://vrchat.com/home/user/usr_198bd4ec-e7b6-4ef7-a009-52325524fa68',
  },
  { label: 'SAVAGE', href: 'https://savage-vr.github.io/' },
] as const

const TOOLS = [
  { label: 'cue parser', href: '/cue-parser/' },
  { label: 'design system', href: '/design-system/' },
  { label: 'lemona.de', href: '/lemona.de/' },
] as const

export default function Page() {
  const appearances = loadAppearances()
  const years = listYears(appearances)
  const first = appearances.at(0)
  const last = appearances.at(-1)

  return (
    <main>
      {/* 全幅のヘッダー → showcase（全幅）→ 出演履歴 の順に積む。左端はすべて --gutter に揃える */}
      <header className="site-header">
        <div>
          <h1>melocil.de</h1>
          <p className="site-tagline">めろちだ — DJ / VJ</p>
        </div>
        <nav className="site-nav" aria-label="リンク">
          <ul className="profile-links">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="me noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ul className="profile-links">
            {TOOLS.map((tool) => (
              <li key={tool.label}>
                <a href={tool.href}>{tool.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <Showcase />

      <section id="log">
        <header className="section-head">
          <span className="section-index">03</span>
          <h2>LOG</h2>
          {first && last && (
            <p className="section-meta">
              {first.date} — {last.date}
            </p>
          )}
        </header>

        <div className="history-body">
          {/* 集計は凡例を兼ねる。広い画面では左の段に置いてスクロールに追従させる */}
          <aside className="history-aside">
            <p className="stat-total">
              <span className="stat-num">{appearances.length}</span>
              <span className="stat-label">出演</span>
            </p>
            <dl className="stats">
              {LEGEND.map((role) => (
                <div key={role}>
                  <span className="swatch" data-role={role} aria-hidden="true" />
                  <dt>{ROLE_LABELS[role]}</dt>
                  <dd>{appearances.filter((a) => a.role === role).length}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="history-years">
            {years.map((year) => (
              <ContributionGraph key={year} grid={buildYearGrid(year, appearances)} />
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <span>melocil.de</span>
        <a href="#top">↑ top</a>
      </footer>
    </main>
  )
}
