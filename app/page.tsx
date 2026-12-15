import { ContributionGraph } from '@/components/ContributionGraph'
import { ExternalMark } from '@/components/ExternalMark'
import { Showcase } from '@/components/Showcase'
import { loadAppearances, ROLE_LABELS } from '@/lib/appearances'
import { buildYearGrid, listYears, todayInTokyo } from '@/lib/heatmap'

const LEGEND = ['DJ', 'VJ', 'DJVJ'] as const

const X_URL = 'https://x.com/zyzyzy_vl'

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
  const realCount = appearances.filter((a) => a.real).length
  // 静的書き出しなので「今日」はビルドした日。出演を足すたびにビルドし直すので、
  // 告知済みの先の回があれば「次の出演」、無ければ直近の回を出す
  const today = todayInTokyo()
  const next = appearances.find((a) => a.date >= today)
  const featured = next ?? last

  return (
    <main>
      {/* 映像が縦に長く続くので、キーボードでは先頭から出演履歴へ飛べるようにする */}
      <a className="skip-link" href="#log">
        出演履歴へ飛ぶ
      </a>
      {/* 全幅のヘッダー → showcase（全幅）→ 出演履歴 の順に積む。左端はすべて --gutter に揃える */}
      <header className="site-header">
        <div>
          <h1>melocil.de</h1>
          <p className="site-tagline">めろちだ — DJ / VJ</p>
          <p className="site-contact">
            出演依頼は{' '}
            <a href={X_URL} target="_blank" rel="noreferrer">
              X の DM へ → @zyzyzy_vl
              <ExternalMark />
            </a>
          </p>
        </div>
        <nav className="site-nav" aria-label="リンク">
          <ul className="profile-links">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="me noreferrer">
                  {link.label}
                  <ExternalMark />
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

      <section id="log" tabIndex={-1}>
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
              {/* ロールとは別の数え方なので、上の 3 行の内訳ではなく「うち」と書く */}
              <div className="stats-real">
                <span className="swatch" data-role="DJ" data-real="" aria-hidden="true" />
                <dt>うちリアル会場</dt>
                <dd>{realCount}</dd>
              </div>
            </dl>

            {featured && (
              <p className="stat-featured">
                <span className="stat-featured-label">{next ? '次の出演' : '最新の出演'}</span>
                <time dateTime={featured.date}>{featured.date}</time>
                {featured.url ? (
                  <a href={featured.url} target="_blank" rel="noreferrer">
                    {featured.title}
                    <ExternalMark />
                  </a>
                ) : (
                  <span>{featured.title}</span>
                )}
              </p>
            )}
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
