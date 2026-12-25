import "./globals.css";
import "./statistics-reader.css";
import "../../shared/learning-player/player.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../../shared/studies/landing.css";
import "../../shared/studies/learner-experience.css";
import "../../shared/studies/components.css";
import "../../shared/studies/neon-cyberpunk.css";

export const metadata: Metadata = {
  title: "Limitless Statistics",
  description: "Statistics discipline workspace.",
};
const themeInit = `try{var t=localStorage.getItem("limitless.site.theme");if(t!=="light"&&t!=="dark")t="dark";document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head>
      <body className="study-neon">{children}</body>
    </html>
  );
}

