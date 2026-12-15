---
name: melocil.de
description: めろちだ — DJ / VJ。白黒だけのブースモニターの中に、VJ 映像・ミックス・出演記録を映す
colors:
  bg: "#000000"
  fg: "#f2f2f3"
  muted: "#a1a1a8"
  muted-2: "#7a7a80"
  white: "#ffffff"
  border: "#ffffff29"
  border-subtle: "#ffffff1a"
  selection: "#ffffff40"
  tip-bg: "#080809f5"
  film-sunken: "#00000073"
typography:
  display:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', 'Noto Sans JP', sans-serif"
    fontSize: "clamp(2.75rem, 11vw, 4.5rem)"
    fontWeight: 650
    lineHeight: 1
    letterSpacing: "-0.045em"
  title:
    fontFamily: "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Noto Sans Mono', monospace"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.04em"
    fontFeature: "tnum"
  body:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', 'Noto Sans JP', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Noto Sans Mono', monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    fontFeature: "tnum"
  label:
    fontFamily: "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Noto Sans Mono', monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    letterSpacing: "0.14em"
  micro:
    fontFamily: "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Noto Sans Mono', monospace"
    fontSize: "0.625rem"
    fontWeight: 400
    letterSpacing: "0.14em"
rounded:
  swatch: "1px"
  widget: "2px"
  panel: "6px"
spacing:
  web-1: "0.25rem"
  web-2: "0.5rem"
  web-3: "0.75rem"
  web-4: "1rem"
  web-5: "1.5rem"
  web-6: "2rem"
  web-7: "3rem"
  web-8: "4rem"
  gutter: "clamp(1.25rem, 4vw, 3rem)"
components:
  chip-link:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.widget}"
    padding: "0.3rem 0.8rem"
  chip-link-hover:
    backgroundColor: "{colors.fg}"
    textColor: "{colors.bg}"
  badge:
    textColor: "{colors.muted}"
    typography: "{typography.micro}"
    rounded: "{rounded.widget}"
    padding: "0.1rem 0.4rem"
  volume-note:
    textColor: "{colors.muted}"
    rounded: "{rounded.widget}"
    padding: "0.2rem 0.55rem"
  tooltip:
    backgroundColor: "{colors.tip-bg}"
    textColor: "{colors.white}"
    rounded: "{rounded.panel}"
    padding: "{spacing.web-2}"
  video-overlay-label:
    backgroundColor: "{colors.tip-bg}"
    textColor: "{colors.muted}"
    typography: "{typography.micro}"
    padding: "0.25rem 0.5rem"
  video-overlay-label-hover:
    backgroundColor: "{colors.fg}"
    textColor: "{colors.bg}"
  play-button:
    backgroundColor: "{colors.film-sunken}"
    textColor: "{colors.fg}"
    size: "3.5rem"
    padding: "0.9rem"
  play-button-hover:
    backgroundColor: "{colors.tip-bg}"
---
# Design System: melocil.de

## Overview

**Creative North Star: "The Booth Monitor"**

VJ ブースのモニターのように、画面は白黒で、映像だけが前に出る。サイトの UI は映像を囲む枠に徹し、色も影も装飾も持たない。WebGL のハーフトーンが背景でゆっくり揺れて夜の現場の気配を残すが、ベイルとシェーダー側の輝度上限で必ず暗く抑えられ、前景の文字を邪魔しない。

情報の区別は、色相の代わりに明度・字間・罫線でつける。見出しと数字はモノスペースで、機材の表示窓のように淡々と並べる。サイト名だけがサンセリフの大きな字で、きつく詰めた字間で一つの塊として置かれる。セクションは「01 VJ」「03 LOG」のような番号付きの見出しと全幅の 1px 罫線で区切り、映像は画面の端から端まで隙間なく敷き詰める。

この体系は lemona.de・banana.de と共有する [design-system](https://melocil.de/design-system/) の melocil.de 版で、トークンはそちらが正。

使わないもの: アーティストサイトの定型（全画面ヒーローに大きな名前、BOOK NOW ボタン）。映像と記録そのものが名刺代わりで、売り込みの UI は置かない。

**Key Characteristics:**
- 色相ゼロ。黒・白・灰の明度差だけで組む。
- 罫線（1px、白 16%）が唯一の区切り。影もカードも使わない。
- ラベルはモノスペースの小さな大文字で、字間を広くとる（0.14em）。
- 映像は全幅・隙間なし。UI はその上に半透明の黒でかぶせるだけ。
- 背景のシェーダーは常に暗い。可読性が演出より優先される。

## Colors

黒地に白い文字、補助は灰。色相を持つ色は一つもない。値はすべて [melocil.de/design-system](https://melocil.de/design-system/) のトークンで、`app/tokens.css`（`scripts/sync-tokens.sh` で取り込む生成物）から `var(--…)` で参照する。

### Primary
- **fg / Paper** (#f2f2f3, `--fg`): 本文と見出しの文字色。ホバーで反転するときの塗り、グラフのセルのホバー枠にも使う。
- **white** (#ffffff, `--link` / `--tip-fg` / `--role-dj`): リンク、吹き出しの文字、グラフの DJ の塗り。いちばん明るい点として使う。

### Neutral
- **bg / Ink** (#000000, `--bg`): 地の色（`html` に置く）。動画の背景、反転時の文字、<Real> セルの穴埋めにも使う。
- **muted / Ash** (#a1a1a8, `--muted`): ラベル、補足、節番号、リンクチップの通常時の文字。
- **muted-2 / Smoke** (#7a7a80, `--role-vj`): グラフの VJ の塗りと、反転しない要素のフォーカス枠。DJ（white）とは明度差だけで区別する。DJVJ は 45° のハードストップで white と muted-2 に割る。
- **border** (α 0.16, `--border`): 罫線、チップやバッジの枠、下線の通常色。
- **border-subtle** (α 0.10, `--cell-empty`): 出演のない日のセル。
- **selection** (α 0.25): 文字選択の塗り。
- **tip-bg** (α 0.96, `--tip-bg`): フライヤーの吹き出し、映像に重ねるラベル（出典、ミュート）、プレイボタンのホバー。
- **film-sunken** (α 0.45, `--sunken`): 映像の上に置くプレイボタンの通常時の地。

### Named Rules
**The Token Only Rule.** UI の色・書体・角丸・余白・動きは design-system のトークンからだけ取る。新しい値が要るときはこのリポジトリに書かず、design-system の tokens.json に足して全アプリへ配り、`scripts/sync-tokens.sh` で取り込み直す。

**The Zero Hue Rule.** 色相を持つ色は永久に使わない（design-system のメーター・danger・シンタックスは melocil.de では使わない）。区別が必要なら、明度・字間・罫線・形（例: <Real> の回はセルの中央を丸くくり抜く）で表す。

**The Inversion Rule.** ホバー・フォーカス・ON は fg で塗って文字を bg にする反転で示す。反転できない要素（グラフのセル）は 1px の fg の outline、それ以外のフォーカスは 1px の muted-2 の outline。

**The Dark Floor Rule.** シェーダーの輝度は MAX_LUM 0.17（カーソル下は +0.13）で頭打ちにし、その上にベイル（bg を左 80% → 右 60% で透かしたもの）を重ねる。演出を足すときも、この二段の暗さは崩さない。

## Typography

**Sans:** `--font-sans`（system-ui → Noto Sans JP）。サイト名、日本語の本文と札（音量注意、ミュートの札）。
**Mono:** `--font-mono`（ui-monospace → SF Mono → Menlo → Noto Sans Mono）。数字・見出し・ラベルを機材の表示のように揃える。

### Hierarchy
- **Display** (`type.web.display`, sans 650, 字間 -0.045em, 行送り 1): サイト名「melocil.de」だけ。
- **Title** (`type.web.title` 1.5rem, mono 500, 字間 0.04em, tabular-nums): 節見出し、年見出し、出演数の合計。主役の芝やリストより目立たせない大きさで止める。
- **Body** (`type.web.body` 0.875rem, 行送り 1.6): 年ごとの出演リスト。それ以外の本文は 1rem のまま。
- **Small** (`type.web.small` 0.75rem, mono, tabular-nums): リストの日付。
- **Label** (`type.web.label` 0.6875rem, mono, 大文字, 字間 0.14em): 節番号、タグライン、リンクチップ、集計、フッター、吹き出しのキャプション。
- **Micro** (`type.web.micro` 0.625rem, mono, 字間 0.14em): バッジ、映像の上のラベル、グラフの月と曜日。

### Named Rules
**The Caption Tracking Rule.** 小さなラベルの字間はすべて `type.tracking.caption`（0.14em）。例外はセル幅に月名を収めるための 34rem 以下の月ラベル（字間 0.04em、大きさ 0.5rem。どちらもトークンの段の外）だけ。

## Layout

- **左端は 1 本**: ヘッダー・節見出し・出演履歴の左端は、すべてガター（clamp(1.25rem, 4vw, 3rem)）に揃える。中央寄せのコンテナは使わない（`layout.content-max` はリダイレクト用の `.page` だけ）。
- **縦の流れ**: ヘッダー → 01 VJ（全幅ヒーロー + グリッド）→ 02 DJ → 03 LOG → フッター。節と節の間は `space.web.8`（4rem）で、節見出しの上に全幅の罫線を引く。
- **余白**: `space.web.1`〜`8` の段で組む。ガター、チップの内側（0.3rem 0.8rem）、節見出しの縦の内側（0.875rem）、年の区切りの上（1.75rem）だけは段の外。
- **ヘッダー**: 1 段で、左にサイト名、右にリンクを置き、下端で揃える。44rem 以下ではリンクを左寄せにする。
- **ショーケース**: 先頭の 1 本は全幅のヒーローで、高さは `100svh - 13rem` を上限にして左右を黒帯にする。残りは隙間 0 の 3 列（`breakpoint-md` 56rem 以下で 2 列、`breakpoint-sm` 34rem 以下で 1 列）。最終行が埋まらないときは、最後の 1 本を横に伸ばす。
- **出演履歴**: 64rem 以上では、左に追従する集計、右に年ごとの芝（最大 1100px）の 2 段組。芝のセル寸法はコンテナ幅から逆算し、横スクロールしない。
- **ブレークポイント**: 34rem（`breakpoint-sm`）/ 56rem（`breakpoint-md`）/ 44rem（ヘッダー専用）/ 64rem（出演履歴の 2 段組）。

## Elevation & Depth

影はない。奥行きは三層の重なりだけで表す: シェーダー（z -2）→ ベイル（z -1）→ 本文。浮かせるもの（吹き出し、映像の上のラベル）は tip-bg の地と 1px の border で区切る。

**Shadow Vocabulary:** なし。`box-shadow`・`text-shadow`・`backdrop-filter` は使わない。

### Named Rules
**The Flat Monitor Rule.** 影・ぼかし・グロー・グラデーションで浮かせない。重なりは不透明に近い黒の地と罫線で示す。

## Shapes

角丸はトークンの 3 段だけ: `radius.swatch` 1px（色見本）、`radius.widget` 2px（チップ、バッジ、札、フライヤー画像）、`radius.panel` 6px（吹き出し）。円はプレイボタンと <Real> の穴だけ。グラフのセルの角丸はセル寸法の 14%（下限 swatch）。枠線は常に `stroke.hairline` 1px。映像は角丸なしで端まで敷く。

## Components

### Link Chip（プロフィール / ツールのリンク）
design-system の「outline pill」。border の枠、widget の角、Label を muted で、余白は 0.3rem 0.8rem。ホバー・フォーカスで反転する（fg の地 + bg の文字）。切り替えは `motion.fast`（150ms）。外部リンクには `rel="me noreferrer"` を付け、同じドメインのツールは素の `<a>` で飛ばす。

### Section Head（節見出し）
全幅の 1px 罫線の下に、節番号（Label、muted）・見出し（Title）・補足（Label、右寄せ）を 1 行で並べる。

### Badge / Volume Note
border の枠と widget の角の小さな札。バッジは役割（DJ / VJ / DJVJ）を Micro の大文字で示す。音量注意は日本語なので sans で、スピーカーのアイコン（0.9rem）付き。VJ の見出しの横に置く。

### Showcase Clip（シグネチャー）
16:9 の動画を角丸・隙間なしで敷く。停止中は中央に円いプレイボタン（3.5rem、film-sunken の地、fg のアイコン、ホバーで tip-bg）を出し、再生中は消す。左上の出典ラベル（tip-bg の地、Micro、muted）はホバーで反転する。ヒーローがミュートで流れている間は、右下に tip-bg の札（sans）を出す。この札は映像のどこにホバーしても反応してしまうので、反転させない。

### Contribution Graph（シグネチャー）
年ごとに 53 列 × 7 行の芝を描く。塗りは border-subtle / white（DJ）/ muted-2（VJ）/ 斜めに割った DJVJ で、<Real> の回は中央を bg で丸くくり抜く。ホバー・フォーカスで 1px の fg の outline を出し、上に吹き出しを開く（tip-bg の地、panel の角、3:4 のフライヤーとキャプション）。JS は使わず、`display:none` と `:hover`/`:focus` だけで出し入れする。ホバーできない環境のために、年ごとの `<details>` リストも置く。

### Stats Aside（集計）
合計（Title の数字 + Label）の下に、色見本・役割名・件数を罫線で区切った表を置く。凡例も兼ねる。

## Do's and Don'ts

### Do:
- **Do** 値は `app/tokens.css` の変数（`--bg`、`--ds-space-web-4`、`--ds-radius-widget` など）で書く。
- **Do** 区別は明度・字間・罫線・形でつける（white の DJ と muted-2 の VJ、くり抜いた <Real>）。
- **Do** ホバーは反転（fg の地 + bg の文字）か 1px の outline で示し、`motion.fast`（150ms）で切り替える。
- **Do** 左端はすべてガター（clamp(1.25rem, 4vw, 3rem)）に揃える。
- **Do** 数字・ラベル・見出しは mono にし、数字には `tabular-nums` を付ける。日本語の札は sans にする。
- **Do** `prefers-reduced-motion` ではトランジションを止める。

### Don't:
- **Don't** `globals.css` に色の値（hex や rgba）を直接書かない。足りなければ design-system に足す。
- **Don't** `app/tokens.css` を手で直さない。`scripts/sync-tokens.sh` で取り込み直す。
- **Don't** 色相を持つ色を入れない（アクセントカラー・ネオン・ブランドカラーのどれも）。
- **Don't** アーティストサイトの定型にしない: 全画面ヒーローに大きな名前、BOOK NOW のような売り込みボタン。
- **Don't** 影・ぼかし・グロー・グラデーション文字で浮かせない。
- **Don't** シェーダーの輝度上限（0.17 + 0.13）やベイルを外して、本文の下を明るくしない。
- **Don't** 映像の間に隙間や角丸を入れたり、カードに包んだりしない。
