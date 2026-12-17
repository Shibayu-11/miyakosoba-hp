import { socialLinks } from './socialLinks';

export type NewsNorenBannerLink = {
  /** サイト内パス、または http(s):// で始まる外部URL（別タブで開く）。 */
  to: string;
  label: string;
  className: string;
  /**
   * 掛け軸の枠にそのまま重ねるポスター画像。
   * 指定した枠は背景バナー（news-noren-banner.png）に焼き込まれた絵を覆い隠すため、
   * ポスターの差し替えはこのパスを変えるだけで済む（バナー画像の再合成は不要）。
   * 枠の比率は className のコメント参照（概ね 0.69〜0.71）。
   * これに近い縦長画像を用意すると、object-cover のトリミングが最小になる。
   *
   * 枠はポスター部分ちょうど。掛け軸の木棒とその両端の飾り（ポスターの左右に
   * 数px はみ出して見える暗い部分）は枠の外側なので、含めないこと。
   * 逆に少しでも狭いと、焼き込まれた旧ポスターが縁から覗く。
   *
   * 差し替えるときは必ず新しいファイル名にすること（例: -v2 → -v3）。
   * netlify.toml で /images/* は7日間キャッシュされるため、同名で上書きすると
   * 一度サイトを見た人には最大7日間、古いポスターが表示されたままになる。
   */
  poster?: string;
  /** 添付画像に木の棒や余白が含まれる場合に、枠内に表示する範囲を指定する。 */
  posterClassName?: string;
};

export const newsNorenBanner = {
  // 背景はセクションの bg-cream-100 (#f6efe0) に合わせてある。
  // 元画像は rgb(243,233,216) で、わずかに濃く四角い境目が見えていた。
  image: '/images/news-noren-banner-v2.png',
  alt: 'お知らせ',
  // 横スクロールで見せる都合上、画面幅より広く描く。
  // スマホは 760px だと掛け軸1枚が140px幅までしか出ずポスターの文字が読めないため、
  // 一回り大きくしている（スクロール量は増えるが読めることを優先）。
  minWidthClass: 'min-w-[1040px] sm:min-w-[760px]',
  links: [
    {
      to: '/news',
      label: 'お知らせ一覧',
      className: 'left-[3.9%] top-[26.5%] h-[50%] w-[15.2%]',
    },
    {
      to: '/news/morning-tenkasu-gohan-202612',
      label: '都そばのモーニング「朝の天かすごはんセット」',
      // 背景バナー上の掛け軸の実寸（1748x900 中の x348-669 / y240-707）。枠の比率は 322:468。
      className: 'left-[19.908%] top-[26.667%] h-[52%] w-[18.421%]',
      poster: '/images/news-morning-tenkasu-gohan-noren.png',
      // 元画像（1027×1531）の布部分 x38〜988、y152〜1498 を既存の掛け軸に重ねる。
      posterClassName: 'absolute left-[-4%] top-[-11.293%] h-[113.744%] w-[108.105%] max-w-none',
    },
    {
      to: '/news/miyakosoba-no-hi-202606',
      label: '毎月8日は都そばの日',
      // 背景バナー上の掛け軸の実寸（1748x900 中の x700-1029 / y240-707）。枠の比率は 330:468。
      className: 'left-[40.046%] top-[26.667%] h-[52%] w-[18.879%]',
      poster: '/images/news-miyakosoba-day-202610.jpg',
    },
    {
      // ポスター自体が友だち追加の導線なので、記事ではなくLINEを直接開く。
      to: socialLinks.line,
      label: 'LINE友だち追加で50円OFFクーポンプレゼント',
      // 背景バナー上の掛け軸の実寸（1748x900 中の x1060-1379 / y240-712）。枠の比率は 320:473。
      className: 'left-[60.641%] top-[26.667%] h-[52.556%] w-[18.307%]',
      // 元画像の上端にも木の棒と吊り紐が描かれていたので、背景バナーの棒と
      // 二重にならないよう42px分を落としてある。
      poster: '/images/news-line-coupon-v2.jpg',
    },
    {
      // 商品の紹介なので、記事ではなくお品書きへ。
      to: '/menu',
      label: '特製ミニ丼セット そば or うどん付き',
      // 背景バナー上の掛け軸の実寸（1748x900 中の x1400-1709 / y240-708）。枠の比率は 310:469。
      className: 'left-[80.092%] top-[26.667%] h-[52.111%] w-[17.735%]',
      poster: '/images/news-minidon-set-v1.jpg',
    },
  ] satisfies NewsNorenBannerLink[],
};
