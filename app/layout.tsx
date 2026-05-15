import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "sonner"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Adwexy Tech | AI, Cybersecurity & Digital Marketing Agency",
  description:
    "Transform your business with cutting-edge AI solutions, robust cybersecurity, and data-driven digital marketing strategies. Schedule your free audit today.",
  keywords: [
    "AI solutions",
    "cybersecurity",
    "digital marketing",
    "tech agency",
    "business automation",
    "SEO",
    "web development",
  ],
  authors: [{ name: "Adwexy Tech" }],
  openGraph: {
    title: "Adwexy Tech | AI, Cybersecurity & Digital Marketing Agency",
    description:
      "Transform your business with cutting-edge AI solutions, robust cybersecurity, and data-driven digital marketing strategies.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adwexy Tech | AI, Cybersecurity & Digital Marketing Agency",
    description:
      "Transform your business with cutting-edge AI solutions, robust cybersecurity, and data-driven digital marketing strategies.",
  },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="bg-background" data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "var(--card)",
                color: "var(--card-foreground)",
                border: "1px solid var(--border)",
              },
            }}
          />
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
