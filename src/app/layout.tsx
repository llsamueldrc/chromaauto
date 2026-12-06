import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chromaauto.com.ve"),
  title: {
    default: "ChromaAuto — Estudio Automotriz",
    template: "%s · ChromaAuto",
  },
  description:
    "Latonería, pintura automotriz y detailing de precisión en Venezuela. Cotiza por pieza o pintura completa en USD y sigue tu orden paso a paso.",
  keywords: [
    "latonería",
    "pintura automotriz",
    "detailing",
    "Caracas",
    "Valencia",
    "Maracaibo",
    "Venezuela",
    "cotizador",
  ],
  authors: [{ name: "ChromaAuto Estudio Automotriz" }],
  openGraph: {
    title: "ChromaAuto — Estudio Automotriz",
    description:
      "Color, forma y precisión. Cotiza tu pintura automotriz en USD y sigue tu orden en tiempo real.",
    type: "website",
    locale: "es_VE",
    siteName: "ChromaAuto",
    images: ["/images/hero.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChromaAuto — Estudio Automotriz",
    description:
      "Color, forma y precisión. Cotiza tu pintura automotriz en USD y sigue tu orden en tiempo real.",
    images: ["/images/hero.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f3ee" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0e12" },
  ],
  width: "device-width",
  initialScale: 1,
};

const temaInicial = `(function(){try{var t=localStorage.getItem("chromaauto.theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es-VE"
      suppressHydrationWarning
      className={`${sora.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-cream font-sans text-ink">
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{ __html: temaInicial }}
        />
        {children}
      </body>
    </html>
  );
}
