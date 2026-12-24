
import type { Metadata } from "next";
import Script from "next/script";
import StorageHealthBanner from "./components/StorageHealthBanner";
import "./globals.css";
import "../../theme-backgrounds.css";
import "../../shared/learning-player/player.css";
import "../../shared/studies/landing.css";
import "../../shared/studies/learner-experience.css";
import "../../shared/studies/study-utility-nav.css";
import "../../shared/studies/study-navigation.css";
// Neon Nocturne is enabled for Probability; Metallurgy remains protected pending visual review.
import "../../shared/studies/neon-cyberpunk.css";

export const metadata: Metadata = {
  title: "Limitless Probability — The Probability Archive",
  description:
    "A gothic academic archive for learning probability, from first principles to stochastic processes.",
  icons: {
    icon: [
      {
        url: "/favicon.svg",
        type: "image/webp",
        sizes: "512x512",
      },
    ],
    shortcut: ["/favicon.svg"],
    apple: ["/favicon.svg"],
  },
};

// Restore the persistent site-wide theme before first paint.
const themeInit = `try{var t=localStorage.getItem("limitless.site.theme");if(t!=="light"&&t!=="dark")t="dark";document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        {/* Load Supabase and cloud sync in order. The DOM-mutating account UI runs after hydration. */}
        <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2" defer />
        <script src="/supabase/config.js" defer />
        <script src="/supabase/client.js" defer />
        <script src="/supabase/cloud-sync.js" defer />
      </head>
      <body className="study-neon">
        <StorageHealthBanner />
        {children}
        <Script src="/supabase/auth.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
