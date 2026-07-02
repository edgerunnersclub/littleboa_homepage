/**
 * Internationalized site content.
 *
 * - `shared`: values that stay the same across every language
 *   (brand name, address, social links, map query).
 * - `dictionaries`: translatable strings, one entry per locale.
 *
 * Add a new language by extending `LOCALES` and `dictionaries`.
 */

export type Locale = "en" | "ko" | "ja" | "zh-Hans" | "zh-Hant" | "th" | "vi";

export const DEFAULT_LOCALE: Locale = "en";

/** Order shown in the language menu (English first, then alphabetical). */
export const LOCALES: { code: Locale; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "ko", label: "한국어", short: "KO" },
  { code: "ja", label: "日本語", short: "JA" },
  { code: "zh-Hans", label: "简体中文", short: "简" },
  { code: "zh-Hant", label: "繁體中文", short: "繁" },
  { code: "th", label: "ไทย", short: "TH" },
  { code: "vi", label: "Tiếng Việt", short: "VI" },
];

const shared = {
  name: "LITTLE BOA",
  coverSubtitle: "Gamcheon, Busan",
  address: "131, Gamnae 2-ro, Saha-gu, Busan, Republic of Korea",
  hours: "09:00 – 18:00",
  mapQuery: "131,+Gamnae+2-ro,+Saha-gu,+Busan,+Republic+of+Korea",
  mapLinkUrl:
    "https://www.google.com/maps/search/?api=1&query=131%2C+Gamnae+2-ro%2C+Saha-gu%2C+Busan%2C+Republic+of+Korea",
  social: {
    instagram: "https://www.instagram.com/littleboa_official",
    tiktok: "https://www.tiktok.com/@littleboa_official",
    instagramLabel: "Instagram",
    tiktokLabel: "TikTok",
  },
} as const;

export type Dictionary = {
  /** BCP-47 tag for <html lang> */
  htmlLang: string;
  /** Google Maps interface-language param */
  mapHl: string;
  tagline: string;
  status: string;
  language: string;
  cover: { hint: string };
  story: { chapterLabel: string; lines: string[] };
  chapter2: { chapterLabel: string; lines: string[] };
  location: {
    chapterLabel: string;
    title: string;
    hoursLabel: string;
    mapLinkLabel: string;
  };
  nav: { navigation: string; prev: string; next: string; page: string };
  meta: { title: string; description: string };
};

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    htmlLang: "en",
    mapHl: "en",
    tagline: "Meet the Little Prince in Gamcheon",
    status: "OPENING SOON",
    language: "Language",
    cover: { hint: "Turn the pages" },
    story: {
      chapterLabel: "Chapter I",
      lines: [
        "As a child, a boy once drew a picture of a boa constrictor swallowing an elephant.",
        "Grown-ups called it a hat.",
        "The boy understood.",
        "that grown-ups' eyes are trained to see only the surface.",
        "He stopped drawing, and in time became a grown-up himself.",
        "Yet somewhere in his heart, a question always remained.",
        '"Where did we lose the eyes that could truly see?"',
      ],
    },
    chapter2: {
      chapterLabel: "Chapter II",
      lines: [
        "The boa constrictor the Little Prince drew",
        "What lay hidden inside was not a star,",
        "but a small world.",
        "Before the Little Prince of Gamcheon,",
        "we open that small world.",
        "LITTLE BOA",
        "What is essential is invisible to the eye.",
      ],
    },
    location: {
      chapterLabel: "Chapter III",
      title: "Directions",
      hoursLabel: "Hours",
      mapLinkLabel: "View on Google Maps",
    },
    nav: {
      navigation: "Page navigation",
      prev: "Previous page",
      next: "Next page",
      page: "Page",
    },
    meta: {
      title: "LITTLE BOA | Meet the Little Prince in Gamcheon",
      description:
        "Gamcheon Culture Village—a small world where the Little Prince and the boa constrictor meet. LITTLE BOA.",
    },
  },

  ko: {
    htmlLang: "ko",
    mapHl: "ko",
    tagline: "감천에서 만나는 어린 왕자",
    status: "곧 오픈",
    language: "언어",
    cover: { hint: "페이지를 넘겨 주세요" },
    story: {
      chapterLabel: "제 1장",
      lines: [
        "어릴 적, 한 소년이 보아뱀이 코끼리를 삼킨 그림을 그렸습니다.",
        "어른들은 그것을 모자라고 불렀습니다.",
        "소년은 깨달았습니다.",
        "어른들의 눈은 겉모습만 보도록 길들여져 있다는 것을.",
        "소년은 그림을 그리는 것을 멈췄고, 결국 스스로도 어른이 되었습니다.",
        "그러나 마음 한켠에는 언제나 하나의 질문이 남아 있었습니다.",
        "「우리는 도대체 어디서 진정으로 보는 눈을 잃어버린 걸까?」",
      ],
    },
    chapter2: {
      chapterLabel: "제 2장",
      lines: [
        "어린 왕자가 그린 보아뱀",
        "그 안에 숨겨져 있던 것은 별이 아니라,",
        "작은 세계였습니다.",
        "감천의 어린 왕자 앞에서,",
        "우리는 그 작은 세계를 엽니다.",
        "LITTLE BOA",
        "가장 중요한 것은 눈에 보이지 않아.",
      ],
    },
    location: {
      chapterLabel: "제 3장",
      title: "오시는 길",
      hoursLabel: "운영 시간",
      mapLinkLabel: "Google 지도에서 보기",
    },
    nav: {
      navigation: "페이지 탐색",
      prev: "이전 페이지",
      next: "다음 페이지",
      page: "페이지",
    },
    meta: {
      title: "LITTLE BOA | 감천에서 만나는 어린 왕자",
      description:
        "감천문화마을, 어린 왕자와 보아뱀이 만나는 작은 세계. LITTLE BOA.",
    },
  },

  ja: {
    htmlLang: "ja",
    mapHl: "ja",
    tagline: "甘川で出会う星の王子さま",
    status: "近日オープン",
    language: "言語",
    cover: { hint: "ページをめくってください" },
    story: {
      chapterLabel: "第一章",
      lines: [
        "幼い頃、一人の少年がボアの蛇が象を飲み込んだ絵を描きました。",
        "大人たちはそれを帽子と呼びました。",
        "少年は気づきました。",
        "大人の目は、表面だけを見るように慣らされているのだと。",
        "少年は絵を描くのをやめ、やがて自分も大人になりました。",
        "けれど、その少年の心の片隅には、いつも一つの問いが残っていました。",
        "「見えていたはずの目を、私たちは一体どこで失ってしまったのだろう？」",
      ],
    },
    chapter2: {
      chapterLabel: "第二章",
      lines: [
        "星の王子さまが描いたボアの蛇",
        "その中に隠れていたのは星ではなく、",
        "小さな世界でした。",
        "甘川の星の王子さまの前で、",
        "私たちはその小さな世界を開きます。",
        "LITTLE BOA",
        "大切なものは、目には見えない。",
      ],
    },
    location: {
      chapterLabel: "第三章",
      title: "アクセス",
      hoursLabel: "営業時間",
      mapLinkLabel: "Google マップで見る",
    },
    nav: {
      navigation: "ページナビゲーション",
      prev: "前のページ",
      next: "次のページ",
      page: "ページ",
    },
    meta: {
      title: "LITTLE BOA | 甘川で出会う星の王子さま",
      description:
        "甘川文化村、星の王子さまとボアの蛇が出会う小さな世界。LITTLE BOA。",
    },
  },

  "zh-Hans": {
    htmlLang: "zh-Hans",
    mapHl: "zh-CN",
    tagline: "在甘川遇见小王子",
    status: "即将开业",
    language: "语言",
    cover: { hint: "请翻页" },
    story: {
      chapterLabel: "第一章",
      lines: [
        "小时候，一个孩子画了一幅蟒蛇吞下大象的画。",
        "大人们却把它叫做帽子。",
        "孩子明白了。",
        "大人的眼睛，早已被驯化得只能看见表面。",
        "孩子停下了画笔，最终自己也变成了大人。",
        "但在那个孩子的心底，始终留着一个疑问。",
        "「我们究竟在哪里，弄丢了曾经能够看见的眼睛？」",
      ],
    },
    chapter2: {
      chapterLabel: "第二章",
      lines: [
        "小王子画的蟒蛇",
        "藏在里面的不是星星，",
        "而是一个小小的世界。",
        "在甘川的小王子面前，",
        "我们打开那个小小的世界。",
        "LITTLE BOA",
        "真正重要的东西，用眼睛是看不见的。",
      ],
    },
    location: {
      chapterLabel: "第三章",
      title: "交通指南",
      hoursLabel: "营业时间",
      mapLinkLabel: "在 Google 地图中查看",
    },
    nav: {
      navigation: "页面导航",
      prev: "上一页",
      next: "下一页",
      page: "第",
    },
    meta: {
      title: "LITTLE BOA | 在甘川遇见小王子",
      description: "甘川文化村，小王子与蟒蛇相遇的小小世界。LITTLE BOA。",
    },
  },

  "zh-Hant": {
    htmlLang: "zh-Hant",
    mapHl: "zh-TW",
    tagline: "在甘川遇見小王子",
    status: "即將開幕",
    language: "語言",
    cover: { hint: "請翻頁" },
    story: {
      chapterLabel: "第一章",
      lines: [
        "小時候，一個孩子畫了一幅蟒蛇吞下大象的畫。",
        "大人們卻把它叫做帽子。",
        "孩子明白了。",
        "大人的眼睛，早已被馴化得只能看見表面。",
        "孩子停下了畫筆，最終自己也變成了大人。",
        "但在那個孩子的心底，始終留著一個疑問。",
        "「我們究竟在哪裡，弄丟了曾經能夠看見的眼睛？」",
      ],
    },
    chapter2: {
      chapterLabel: "第二章",
      lines: [
        "小王子畫的蟒蛇",
        "藏在裡面的不是星星，",
        "而是一個小小的世界。",
        "在甘川的小王子面前，",
        "我們打開那個小小的世界。",
        "LITTLE BOA",
        "真正重要的東西，用眼睛是看不見的。",
      ],
    },
    location: {
      chapterLabel: "第三章",
      title: "交通指南",
      hoursLabel: "營業時間",
      mapLinkLabel: "在 Google 地圖中查看",
    },
    nav: {
      navigation: "頁面導覽",
      prev: "上一頁",
      next: "下一頁",
      page: "第",
    },
    meta: {
      title: "LITTLE BOA | 在甘川遇見小王子",
      description: "甘川文化村，小王子與蟒蛇相遇的小小世界。LITTLE BOA。",
    },
  },

  th: {
    htmlLang: "th",
    mapHl: "th",
    tagline: "พบกับเจ้าชายน้อยที่กัมชอน",
    status: "เปิดเร็ว ๆ นี้",
    language: "ภาษา",
    cover: { hint: "พลิกหน้ากระดาษ" },
    story: {
      chapterLabel: "บทที่ 1",
      lines: [
        "เมื่อครั้งยังเด็ก เด็กชายคนหนึ่งวาดภาพงูเหลือมที่กลืนช้างเข้าไป",
        "แต่ผู้ใหญ่กลับเรียกมันว่าหมวก",
        "เด็กชายจึงเข้าใจ",
        "ว่าดวงตาของผู้ใหญ่ถูกฝึกให้มองเห็นเพียงพื้นผิว",
        "เขาหยุดวาดรูป และในที่สุดก็กลายเป็นผู้ใหญ่เสียเอง",
        "แต่ในมุมหนึ่งของหัวใจ คำถามหนึ่งยังคงอยู่เสมอ",
        "“ดวงตาที่เคยมองเห็น เราทำมันหายไปที่ใดกันแน่?”",
      ],
    },
    chapter2: {
      chapterLabel: "บทที่ 2",
      lines: [
        "งูเหลือมที่เจ้าชายน้อยวาด",
        "สิ่งที่ซ่อนอยู่ข้างในไม่ใช่ดวงดาว",
        "แต่เป็นโลกใบเล็ก",
        "ตรงหน้าเจ้าชายน้อยแห่งกัมชอน",
        "เราเปิดโลกใบเล็กนั้นออก",
        "LITTLE BOA",
        "สิ่งที่สำคัญที่สุดมองไม่เห็นด้วยสายตา",
      ],
    },
    location: {
      chapterLabel: "บทที่ 3",
      title: "การเดินทาง",
      hoursLabel: "เวลาทำการ",
      mapLinkLabel: "ดูใน Google Maps",
    },
    nav: {
      navigation: "การนำทางหน้า",
      prev: "หน้าก่อนหน้า",
      next: "หน้าถัดไป",
      page: "หน้า",
    },
    meta: {
      title: "LITTLE BOA | พบกับเจ้าชายน้อยที่กัมชอน",
      description:
        "หมู่บ้านวัฒนธรรมกัมชอน โลกใบเล็กที่เจ้าชายน้อยและงูเหลือมได้พบกัน LITTLE BOA",
    },
  },

  vi: {
    htmlLang: "vi",
    mapHl: "vi",
    tagline: "Gặp Hoàng tử bé ở Gamcheon",
    status: "SẮP KHAI TRƯƠNG",
    language: "Ngôn ngữ",
    cover: { hint: "Lật trang sách" },
    story: {
      chapterLabel: "Chương I",
      lines: [
        "Thuở nhỏ, một cậu bé từng vẽ bức tranh con trăn nuốt chửng một con voi.",
        "Người lớn lại gọi đó là một chiếc mũ.",
        "Cậu bé chợt hiểu ra.",
        "rằng đôi mắt người lớn đã quen chỉ nhìn thấy bề mặt.",
        "Cậu ngừng vẽ, và rồi cũng trở thành một người lớn.",
        "Nhưng nơi một góc trái tim cậu, một câu hỏi vẫn luôn còn đó.",
        "“Đôi mắt từng biết nhìn, ta đã đánh mất nó ở nơi đâu?”",
      ],
    },
    chapter2: {
      chapterLabel: "Chương II",
      lines: [
        "Con trăn mà Hoàng tử bé đã vẽ",
        "Điều ẩn giấu bên trong không phải một vì sao,",
        "mà là một thế giới nhỏ bé.",
        "Trước Hoàng tử bé của Gamcheon,",
        "chúng tôi mở ra thế giới nhỏ bé ấy.",
        "LITTLE BOA",
        "Điều quan trọng thì mắt không nhìn thấy được.",
      ],
    },
    location: {
      chapterLabel: "Chương III",
      title: "Đường đi",
      hoursLabel: "Giờ mở cửa",
      mapLinkLabel: "Xem trên Google Maps",
    },
    nav: {
      navigation: "Điều hướng trang",
      prev: "Trang trước",
      next: "Trang sau",
      page: "Trang",
    },
    meta: {
      title: "LITTLE BOA | Gặp Hoàng tử bé ở Gamcheon",
      description:
        "Làng văn hóa Gamcheon — thế giới nhỏ bé nơi Hoàng tử bé và con trăn gặp nhau. LITTLE BOA.",
    },
  },
};

export type SiteContent = ReturnType<typeof buildContent>;

/** Merge shared constants with the dictionary for a locale. */
export function buildContent(locale: Locale) {
  const d = dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
  return {
    name: shared.name,
    tagline: d.tagline,
    status: d.status,
    language: d.language,
    social: shared.social,
    cover: {
      subtitle: shared.coverSubtitle,
      hint: d.cover.hint,
    },
    story: d.story,
    chapter2: d.chapter2,
    location: {
      chapterLabel: d.location.chapterLabel,
      title: d.location.title,
      address: shared.address,
      hours: shared.hours,
      hoursLabel: d.location.hoursLabel,
      mapLinkLabel: d.location.mapLinkLabel,
      mapEmbedUrl: `https://maps.google.com/maps?q=${shared.mapQuery}&hl=${d.mapHl}&z=17&output=embed`,
      mapLinkUrl: shared.mapLinkUrl,
    },
    nav: d.nav,
    meta: d.meta,
  };
}
