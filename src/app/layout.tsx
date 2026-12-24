import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Noto_Sans_Ethiopic, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { I18nProvider } from "@/i18n/I18nProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: ["400", "500", "600", "700", "800"] });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap", weight: ["400", "500", "600", "700"] });
const ethiopic = Noto_Sans_Ethiopic({ subsets: ["ethiopic"], variable: "--font-ethiopic", display: "swap", weight: ["400", "500", "600", "700"] });
const arabic = Noto_Naskh_Arabic({ subsets: ["arabic"], variable: "--font-arabic", display: "swap", weight: ["400", "500", "600", "700"] });

const site = "https://visitwerabe.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: "Visit Werabe — Tourism & Culture of Silte Zone",
    template: "%s | Visit Werabe",
  },
  description: "Discover Worabe and Silte Zone: highland landscapes, living heritage, hotels, festivals and investment opportunities in Central Ethiopia.",
  keywords: ["Werabe", "Worabe", "Silte Zone", "Ethiopia tourism", "Silte culture", "Visit Werabe"],
  alternates: { canonical: site },
  openGraph: {
    type: "website",
    url: site,
    siteName: "Visit Werabe",
    title: "Visit Werabe — Tourism & Culture of Silte Zone",
    description: "Highland hospitality, vibrant Silte heritage, and a rising gateway in Central Ethiopia.",
    images: [{ url: "https://visitwerabe.vercel.app/images/worabe-skyline.svg", width: 1200, height: 630, alt: "Silte highlands" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Visit Werabe — Tourism & Culture of Silte Zone",
    description: "Discover Worabe and Silte Zone in Central Ethiopia.",
    images: ["https://visitwerabe.vercel.app/images/worabe-skyline.svg"],
  },
  manifest: "/manifest.json",
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${display.variable} ${body.variable} ${ethiopic.variable} ${arabic.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var l=localStorage.getItem("werabe-lang");if(l==="ar"){document.documentElement.lang="ar";document.documentElement.dir="rtl";}else if(l){document.documentElement.lang=l;document.documentElement.dir="ltr";}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="font-body">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <ThemeProvider>
          <I18nProvider>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
          </I18nProvider>
        </ThemeProvider>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}

