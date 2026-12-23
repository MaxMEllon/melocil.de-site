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

const DAY_MS = 86_400_000

/** 次の回までの日数。どちらも YYYY-MM-DD なので UTC の 0 時どうしで引けばタイムゾーンに依らない */
function untilLabel(today: string, date: string): string {
  const days = Math.round((Date.parse(date) - Date.parse(today)) / DAY_MS)
  return days === 0 ? '次は今日' : `次まで ${days} 日`
}

export default function Page() {
  const appearances = loadAppearances()
  const years = listYears(appearances)
  // 静的書き出しなので「今日」はビルドした日。deploy.yml の schedule で毎日書き出し直すので、
  // ずれても 1 日以内に収まる。グラフにも同じ日を渡して食い違わせない。
  // 数えるのは終わった回（今日より前）だけ。今日以降の回は「次の出演」として出す
  const today = todayInTokyo()
  const done = appearances.filter((a) => a.date < today)
  const first = done.at(0)
  const last = done.at(-1)
  const realCount = done.filter((a) => a.real).length
  const upcoming = appearances.filter((a) => a.date >= today)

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
              <span className="stat-num">{done.length}</span>
              <span className="stat-label">出演</span>
            </p>
            <dl className="stats">
              {LEGEND.map((role) => (
                <div key={role}>
                  <span className="swatch" data-role={role} aria-hidden="true" />
                  <dt>{ROLE_LABELS[role]}</dt>
                  <dd>{done.filter((a) => a.role === role).length}</dd>
                </div>
              ))}
              {/* ロールとは別の数え方なので、上の 3 行の内訳ではなく「うち」と書く */}
              <div className="stats-real">
                <span className="swatch" data-role="DJ" data-real="" aria-hidden="true" />
                <dt>うちリアル会場</dt>
                <dd>{realCount}</dd>
              </div>
            </dl>

            {/* 予定がある間は今日以降の回をすべて並べる。色見本は上の凡例・芝と同じ塗りで、
                ロール名は行末に文字でも置く。予定が尽きたら最新の 1 回だけに戻す */}
            {upcoming.length > 0 ? (
              <div className="upcoming">
                <p className="upcoming-head">
                  <span>出演予定 {upcoming.length} 件</span>
                  <span className="upcoming-until">{untilLabel(today, upcoming[0].date)}</span>
                </p>
                <ol className="upcoming-list">
                  {upcoming.map((appearance) => (
                    <li key={`${appearance.date}-${appearance.title}`}>
                      <time dateTime={appearance.date}>{appearance.date}</time>
                      <span
                        className="swatch"
                        data-role={appearance.role}
                        data-real={appearance.real ? '' : undefined}
                        aria-hidden="true"
                      />
                      {appearance.url ? (
                        <a
                          className="event-title"
                          href={appearance.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {appearance.title}
                          <ExternalMark />
                        </a>
                      ) : (
                        <span className="event-title">{appearance.title}</span>
                      )}
                      <span className="upcoming-role">{ROLE_LABELS[appearance.role]}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : (
              last && (
                <p className="stat-featured">
                  <span className="stat-featured-label">最新の出演</span>
                  <time dateTime={last.date}>{last.date}</time>
                  {last.url ? (
                    <a href={last.url} target="_blank" rel="noreferrer">
                      {last.title}
                      <ExternalMark />
                    </a>
                  ) : (
                    <span>{last.title}</span>
                  )}
                </p>
              )
            )}
          </aside>

          <div className="history-years">
            {years.map((year) => (
              <ContributionGraph key={year} grid={buildYearGrid(year, appearances, today)} />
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
