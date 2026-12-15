'use client'

import { useEffect, useRef, useState } from 'react'

// 標準のコントロール（シークバー等）は出さず、動画全面を再生/一時停止のボタンにする。
// 停止中だけ中央に ▶ を出す。
// hero は showcase の先頭に全幅で置く 1 本。読み込んだらミュートでループ再生しておき、
// 全面のボタンは一時停止ではなく音の出し入れにする。
// hls を渡すとそちらを流す。HLS を素で再生できないブラウザでは hls.js を後から読み込み、
// それも使えない（MSE が無い）ときだけ src の mp4 に戻す。
// 動画に HLS を繋ぐのは、hero は読み込み直後、それ以外は最初に再生を押したとき。
// 先に繋ぐと、押されてもいない動画のプレイリストやセグメントまで取りに行ってしまう。
// HLS が途中で落ちたら一度だけ mp4 に繋ぎ直し、それも駄目なら失敗を札で知らせる。
// 音が出るのは常に 1 本だけ。どれかが音ありで鳴り出したら、ほかは止める（hero は消音に戻す）

type Status = 'idle' | 'loading' | 'error'

// ページ内の全クリップで共有する。音ありで鳴り出した video を流す
const audible = new EventTarget()
const AUDIBLE = 'audible'

export function ShowcaseClip({
  src,
  hls,
  poster,
  name,
  hero = false,
}: {
  src: string
  hls?: string
  poster: string
  /** 読み上げ用の映像の名前（ハッシュタグと日付） */
  name: string
  hero?: boolean
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const playButtonRef = useRef<HTMLButtonElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(hero)
  const [status, setStatus] = useState<Status>('idle')

  // 繋ぎ終わったら解決する。二度押しで二重に繋がないよう使い回す
  const attachedRef = useRef<Promise<void> | null>(null)
  const destroyRef = useRef<(() => void) | null>(null)
  // 後始末のたびに進める。hls.js の読み込みを待っている間に外れた回を捨てるための印
  const generationRef = useRef(0)
  // mp4 に繋ぎ直したか。繋ぎ直したあとの失敗は本当の失敗として扱う
  const fellBackRef = useRef(false)
  // 再生を頼まれている間は true。繋ぎ直したあとに再生し直すかの判断に使う
  const wantsPlayRef = useRef(false)

  const fallBack = () => {
    const video = videoRef.current
    if (!video) return
    if (fellBackRef.current || !hls) {
      // 再生途中で落ちると pause が来ないことがある。止まった扱いにして、
      // 次に押されたときは音の切り替えではなく再試行に入るようにする
      wantsPlayRef.current = false
      video.pause()
      setPlaying(false)
      setStatus('error')
      return
    }
    fellBackRef.current = true
    const resume = wantsPlayRef.current
    destroyRef.current?.()
    destroyRef.current = null
    video.src = src
    if (resume) void video.play().catch(() => {})
  }

  const attach = (): Promise<void> => {
    const video = videoRef.current
    if (!video || !hls) return Promise.resolve()

    attachedRef.current ??= (async () => {
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = hls
        return
      }
      const generation = generationRef.current
      const { default: Hls } = await import('hls.js')
      if (generation !== generationRef.current) return
      if (!Hls.isSupported()) {
        fellBackRef.current = true
        video.src = src
        return
      }
      // 表示サイズより大きい画質は取りに行かない
      const player = new Hls({ capLevelToPlayerSize: true })
      player.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal && !fellBackRef.current) fallBack()
      })
      player.loadSource(hls)
      player.attachMedia(video)
      destroyRef.current = () => player.destroy()
    })()
    return attachedRef.current
  }

  // 自動再生を拒まれたときは黙って ▶ に戻す。メディア自体の失敗は onError が拾う
  const play = (video: HTMLVideoElement) =>
    video.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === 'NotAllowedError') setStatus('idle')
    })

  useEffect(() => {
    let cancelled = false

    if (hero) {
      void attach().then(() => {
        const video = videoRef.current
        if (cancelled || !video) return
        // 動きを減らす設定の人には勝手に動かさず、普通の ▶ で待つ
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        // React は muted を属性として HTML に出さないので、自動再生の前にここで立てる
        video.muted = true
        wantsPlayRef.current = true
        void play(video)
      })
    }

    return () => {
      cancelled = true
      generationRef.current += 1
      destroyRef.current?.()
      destroyRef.current = null
      attachedRef.current = null
      fellBackRef.current = false
    }
    // attach は hls / src しか見ないので、依存はこの 3 つで足りる
  }, [hero, hls, src])

  // ほかのクリップが音ありで鳴り出したら譲る。hero は映像を止めずに消音だけ戻す
  useEffect(() => {
    const yieldTo = (event: Event) => {
      const video = videoRef.current
      if (!video || (event as CustomEvent<HTMLVideoElement>).detail === video) return
      if (hero) video.muted = true
      else if (!video.paused) {
        wantsPlayRef.current = false
        video.pause()
      }
    }
    audible.addEventListener(AUDIBLE, yieldTo)
    return () => audible.removeEventListener(AUDIBLE, yieldTo)
  }, [hero])

  const announceIfAudible = () => {
    const video = videoRef.current
    if (video && !video.paused && !video.muted) {
      audible.dispatchEvent(new CustomEvent(AUDIBLE, { detail: video }))
    }
  }

  const toggle = () => {
    const video = videoRef.current
    if (!video) return
    if (status === 'error' || video.paused) {
      // 自分で押して再生するときは音ありで始める。失敗のあとに押されたら最初からやり直す
      if (status === 'error') video.load()
      // 元から鳴る状態だと volumechange が来ないので、表示側の状態もここで揃える
      video.muted = false
      setMuted(false)
      wantsPlayRef.current = true
      setStatus('loading')
      void attach().then(() => play(video))
    } else if (hero) {
      video.muted = !video.muted
      setMuted(video.muted)
    } else {
      wantsPlayRef.current = false
      video.pause()
    }
  }

  // 押した一時停止ボタンは止まると消えるので、フォーカスを全面のボタン（次は ▶）へ移す
  const pause = () => {
    wantsPlayRef.current = false
    videoRef.current?.pause()
    playButtonRef.current?.focus()
  }

  const label =
    status === 'error'
      ? `${name}を再生できませんでした。もう一度試す`
      : !playing
        ? `${name}を再生`
        : hero
          ? muted
            ? `${name}の音を出す`
            : `${name}の音を消す`
          : `${name}を一時停止`

  return (
    <>
      <video
        ref={videoRef}
        // hls のときは attach の中で付ける。先に mp4 を付けると丸ごと落とし始めてしまう
        src={hls ? undefined : src}
        poster={poster}
        loop
        playsInline
        preload={hero ? 'auto' : 'none'}
        onPlay={() => {
          setPlaying(true)
          announceIfAudible()
        }}
        onPlaying={() => setStatus('idle')}
        onWaiting={() => setStatus('loading')}
        onPause={() => {
          setPlaying(false)
          setStatus((current) => (current === 'error' ? current : 'idle'))
        }}
        onVolumeChange={() => {
          setMuted(videoRef.current?.muted ?? true)
          announceIfAudible()
        }}
        onError={fallBack}
      />
      <button
        ref={playButtonRef}
        type="button"
        className="showcase-play"
        data-playing={playing}
        data-status={status}
        aria-label={label}
        onClick={toggle}
      >
        {status === 'idle' ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        ) : (
          <span className="showcase-status" aria-hidden="true">
            {status === 'loading' ? '読み込み中' : '再生できませんでした · 押すと再試行'}
          </span>
        )}
      </button>
      {/* 失敗だけは押した人に読み上げで伝える。読み込み中は頻繁に出入りするので流さない */}
      <span className="visually-hidden" role="status">
        {status === 'error' && (
          <>
            {name}を再生できませんでした。もう一度押すか、元の投稿で見てください。
          </>
        )}
      </span>
      {/* hero は全面のボタンが音の出し入れなので、止めるための札を別に置く（WCAG 2.2.2） */}
      {hero && playing && (
        <div className="showcase-controls">
          <span className="showcase-mute" data-muted={muted} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              {muted ? (
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.59 3L19 9.59 17.59 8.17 15.17 10.6 12.76 8.17 11.34 9.59 13.76 12l-2.42 2.41 1.42 1.42 2.41-2.42 2.42 2.42 1.41-1.42z" />
              ) : (
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05A4.5 4.5 0 0 0 16.5 12zM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54z" />
              )}
            </svg>
            {muted ? '押すと音が出ます' : ''}
          </span>
          <button
            type="button"
            className="showcase-pause"
            aria-label={`${name}を一時停止`}
            onClick={pause}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
            </svg>
          </button>
        </div>
      )}
    </>
  )
}
