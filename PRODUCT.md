# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

melocil.de は DJ / VJ「めろちだ」（X: @zyzyzy_vl）の個人サイト。来訪者は次の 4 層で、どれも想定に含める（優先順位は未決定）。

- **イベントオーガナイザー**: ブッキングを検討していて、VJ 映像・DJ ミックス・出演履歴を見て判断する。
- **VRChat クラブの客**: イベントや X で見かけて、もっと見に来た人。
- **DJ / VJ 仲間**: 作品を見に来る、または cue parser・lemona.de などのツールを使いに来る。
- **本人**: 自分の活動を残すアーカイブ・ポートフォリオでもある。

## Product Purpose

DJ / VJ としての活動を 1 か所にまとめて見せる。成功の条件は次の 4 つ。

1. オーガナイザーが納得して連絡してくる（ブッキングにつながる）。
2. VJ の質が映像そのもので伝わる。
3. 出演履歴とヒートマップで、活動の量と継続が示せる。
4. X / YouTube / Mixcloud / VRChat / SAVAGE / 自作ツールへの入口として働く。

## Positioning

ほかのアーティストサイトが真似できないのは中身そのもの: VRChat の現場で撮った本人の VJ 映像、本人の YouTube ミックス、2024-10 から途切れずに続く出演記録（実データ）、自作のツール群。

## Operating Context

- 活動の場はほぼ VRChat のクラブイベント（SAVAGE、DJなんもわからん など）。告知や映像は X に出る。
- 出演はリポジトリ同梱の `add-appearance` スキルで、X の告知ツイートから `data/appearances.json` に足していく。
- VJ クリップは X から落とし、`scripts/encode-hls.sh` で HLS に書き出して配信する。
- Next.js 16 を静的に書き出し（`trailingSlash: true`）、GitHub Pages に置く。サーバ側の処理やリダイレクトはない。
- `/cue-parser/`、`/design-system/`、`/lemona.de/` は別リポジトリのビルド成果物を、デプロイ時に同じドメインへ取り込んでいる。

## Capabilities and Constraints

- トップは 1 ページ構成: ヘッダー（名前・リンク・ツール）→ VJ ショーケース（ヒーロー 1 本 + グリッド、HLS 再生）→ DJ ミックス（YouTube 埋め込み）→ LOG（出演数・役割別の集計・年ごとのコントリビューショングラフ）。
- 旧 `/showcase/` は meta refresh で `/#showcase` に飛ばしている。共有済みの URL なので残す。
- 出演の役割は `DJ` / `VJ` / `DJVJ` の 3 種。
- 動画は音量操作なしでいきなり鳴るため、「音量注意」を出している。
- 静的ホスティングの範囲でできることに限る。

## Brand Commitments

- 名前: melocil.de / めろちだ。表記は「めろちだ — DJ / VJ」。
- WebGL のシェーダー背景（`components/ShaderBackground.tsx`）はアイデンティティの一部として残す。
- 暗い地を保つ（クラブも VRChat も夜の場）。
- 日本語を主にして、英語はアクセントに使う。
- `/design-system/`（MaxMEllon/design-system）と足並みをそろえる。

## Evidence on Hand

- 出演記録: `data/appearances.json`（現在 104 件。2024-10 から）。フライヤーは `public/flyers/`。
- VJ クリップ: `public/showcase/`（mp4 + jpg ポスター + `hls/`）。
- DJ ミックス: YouTube の動画 ID は `components/Showcase.tsx` の `MIXES` にある。
- OG 画像: `public/og.png`。
- 推薦文、メディア掲載、料金、受賞歴は手元にない。作らないこと。

## Product Principles

1. **作品が主役**: 映像とミックスを先に見せ、サイトの装飾は引っ込める。
2. **実績はデータで語る**: 出演数や継続は本物の記録から出し、誇張しない。
3. **夜の現場の空気を持ち込む**: 暗い地とシェーダーで、VRChat のクラブとつなげる。
4. **入口として迷わせない**: 外部の活動先やツールへの導線は短く、はっきり置く。
5. **更新しやすさを守る**: JSON とスクリプトで出演やクリップを足せる今の流れを崩さない。

## Accessibility & Inclusion

決まった基準はまだない。いま守っていること: 鳴る動画は事前に知らせる。シェーダーの上でも本文が読めるよう、ベイルで暗さを保つ。
