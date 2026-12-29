import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hoàng Thị Ngọc Lan — Digital Marketing & AI Growth Portfolio",
  description:
    "Elegant bilingual (EN/VI) portfolio showcasing Digital Marketing strategy, Paid Ads performance, Social Media content creation, and AI-powered growth workflows.",
  openGraph: {
    title: "Hoàng Thị Ngọc Lan — Digital Marketing & AI Growth Portfolio",
    description:
      "Digital marketer & content creator growing brands with psychology-led storytelling and AI workflows.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/*
          Google Fonts API import:
          - Display / Headings: Cormorant Garamond (with Vietnamese support)
          - Body / UI: Be Vietnam Pro (crafted for crisp Vietnamese & English)
          Replace or extend this URL with your own Google Fonts API link if needed.
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-beige-100 text-ink-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
