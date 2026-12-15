// target="_blank" のリンクの末尾に付ける印。見た目は右上向きの矢印、
// 読み上げには「新しいタブで開く」と伝える。線の太さはアイコン類と揃えて 2
export function ExternalMark() {
  return (
    <>
      <svg className="ext-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M8 16 16 8M9 8h7v7" />
      </svg>
      <span className="visually-hidden">（新しいタブで開く）</span>
    </>
  )
}
