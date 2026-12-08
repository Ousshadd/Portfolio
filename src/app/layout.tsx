import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "katex/dist/katex.min.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mhaddouche.com"),
  title: {
    default: "Oussama Haddouche | Digital Solutions Architect & AI Consultant",
    template: "%s | Oussama Haddouche",
  },
  description:
    "Digital Solutions Architect & AI Consultant : conception d'architectures modernes, intégration IA et solutions logicielles performantes.",
  icons: {
    icon: "/logo-haddouche.png",
  },
  keywords: [
    "Digital Solutions Architect",
    "AI Consultant",
    "Software Engineer",
    "Next.js",
    "Full-Stack",
    "Cloud Architecture",
    "AI Integration",
  ],
  openGraph: {
    type: "website",
    siteName: "Oussama Haddouche",
    locale: "fr_FR",
    url: "/",
    title: "Oussama Haddouche | Digital Solutions Architect & AI Consultant",
    description:
      "Digital Solutions Architect & AI Consultant : conception d'architectures modernes, intégration IA et solutions logicielles performantes.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oussama Haddouche | Digital Solutions Architect & AI Consultant",
    description:
      "Digital Solutions Architect & AI Consultant : conception d'architectures modernes, intégration IA et solutions logicielles performantes.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
