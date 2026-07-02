import type { Metadata } from "next";
import { Noto_Sans, Noto_Sans_KR, Noto_Serif, Noto_Serif_KR, Playfair_Display } from "next/font/google";
import { DEFAULT_LOCALE, dictionaries } from "@/content/i18n";
import { LocaleProvider } from "@/i18n/locale-context";
import "./globals.css";

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500"],
});

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  weight: ["400", "500"],
});

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "600"],
});

const notoSerifKR = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  weight: ["400", "600"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const defaultDict = dictionaries[DEFAULT_LOCALE];

export const metadata: Metadata = {
  title: defaultDict.meta.title,
  description: defaultDict.meta.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={defaultDict.htmlLang}
      className={`${notoSans.variable} ${notoSansKR.variable} ${notoSerif.variable} ${notoSerifKR.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
