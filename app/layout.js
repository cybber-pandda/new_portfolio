import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Jonh Daveson Dator — Software / Web Developer",
  description:
    "Portfolio of Jonh Daveson Dator, a fresh Bachelor of Science in Information Technology graduate with OJT experience at Certicode.",
  keywords: ["developer", "portfolio", "IT graduate", "software developer", "web developer", "react", "next.js"],
  openGraph: {
    title: "Jonh Daveson Dator — Software / Web Developer",
    description: "Portfolio of Jonh Daveson Dator, a fresh Bachelor of Science in Information Technology graduate.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-noise">{children}</body>
    </html>
  );
}
