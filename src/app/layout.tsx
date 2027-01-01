import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Anand Kalirana — Full-Stack Developer",
  description:
    "Full-stack developer and IoT engineering student in Mumbai. I build web applications for real problems, with a security mindset. Open to internships.",
  keywords: [
    "Anand Kalirana",
    "IoT Engineer",
    "Full-Stack Developer",
    "Cybersecurity",
    "Next.js",
    "React",
    "Node.js",
    "Portfolio",
  ],
  authors: [{ name: "Anand Kalirana" }],
  creator: "Anand Kalirana",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://anandkalirana.dev",
    siteName: "Anand Kalirana",
    title: "Anand Kalirana — Full-Stack Developer",
    description:
      "Full-stack developer and IoT engineering student in Mumbai. Open to internships.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anand Kalirana — Full-Stack Developer",
    description:
      "Full-stack developer and IoT engineering student in Mumbai. Open to internships.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&family=Reenie+Beanie&display=swap"
        />
      </head>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
