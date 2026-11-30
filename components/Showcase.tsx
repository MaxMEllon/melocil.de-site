import { ShowcaseClip } from '@/components/ShowcaseClip'

// 動画は X から落として public/showcase/<tweet id>.mp4 に置いている。
// ポスターは同名の .jpg（1 秒目のフレーム）
// 1 ツイートから複数本載せるときは file に <tweet id>-<何本目> を指定する
// どの動画も scripts/encode-hls.sh で public/showcase/hls/<file>/ に HLS を
// 書き出しておき、そちらを流す。mp4 は書き出しの元と、HLS を再生できない環境の予備
type Clip = { id: string; file?: string; caption: string }

const CLIPS: readonly Clip[] = [
  // 4 本付いたツイートの 4 本目。先頭なのでヒーローになる
  {
    id: '2122993226047000968',
    file: '2122993226047000968-4',
    caption: '#rainymagic_vr #Isouna_vrc',
  },
  // 複数本付いたツイートの 1 本目
  { id: '2126831404071927854', file: '2126831404071927854-1', caption: '#KujiAvatarMidnightClub' },
  { id: '2108964926547239315', file: '2108964926547239315-1', caption: '#SyntheticSense' },
  { id: '2086865145930895432', caption: '#ZEN_0809' },
  { id: '2039007323805663696', caption: '' },
  // 元動画の 16 秒目から切り出している
  { id: '2035041081654747224', caption: '#rainymagic_vr' },
  // 4 本付いたツイートの 1 本目
  { id: '2055834793011814488', caption: '' },
]

// DJ は YouTube のミックスを埋め込む。タイトルは埋め込み側に出るのでラベルは付けない。
// 公開日の新しい順
const MIXES = [
  '7tAxqJpfRRw', // 2026-10-18 Vol.39
  'yrTBP5Cll3U', // 2026-09-01 SAVAGE LOCKED SUMMER EDITION RECALL
  'hIJpqdF64yw', // 2026-08-26 Vol.37
  'jEUl_V7wmaI', // 2025-10-06 Vol.31
  'RtLrj8bJBGk', // 2025-01-22 Vol.17
  '3ns0kCG2rrY', // 2024-06-29 Vol.10
] as const

// クリップ 1 本ぶんの動画と、左上に重ねる出典リンク
function ClipItem({ clip, hero = false }: { clip: Clip; hero?: boolean }) {
  const file = clip.file ?? clip.id
  return (
    <>
      <ShowcaseClip
        src={`/showcase/${file}.mp4`}
        hls={`/showcase/hls/${file}/index.m3u8`}
        poster={`/showcase/${file}.jpg`}
        hero={hero}
      />
      {clip.caption && (
        <a
          className="showcase-source"
          href={`https://x.com/zyzyzy_vl/status/${clip.id}`}
          target="_blank"
          rel="noreferrer"
        >
          {clip.caption}
        </a>
      )}
    </>
  )
}

// トップページのヘッダーの下に全幅で並べる。旧 /showcase/ は #showcase へ飛ばしている。
// VJ は先頭（最新）の 1 本だけ全幅のヒーローにして、残りをグリッドに敷く
export function Showcase() {
  const [hero, ...rest] = CLIPS
  return (
    <section id="showcase" className="showcase-section">
      <header className="section-head">
        <span className="section-index">01</span>
        <h2>VJ</h2>
        {/* 再生すると音量操作なしでいきなり鳴るので、見出しの横で先に知らせる */}
        <span className="volume-note">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05A4.5 4.5 0 0 0 16.5 12zM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54z" />
          </svg>
          音量注意
        </span>
      </header>
      {hero && (
        <div className="showcase-hero">
          <ClipItem clip={hero} hero />
        </div>
      )}
      <ul className="showcase">
        {rest.map((clip) => (
          <li key={clip.file ?? clip.id}>
            <ClipItem clip={clip} />
          </li>
        ))}
      </ul>

      <header className="section-head">
        <span className="section-index">02</span>
        <h2>DJ</h2>
      </header>
      <ul className="showcase">
        {MIXES.map((id) => (
          <li key={id}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}`}
              title="YouTube"
              loading="lazy"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
