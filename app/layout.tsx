import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hithesh C H — Full Stack Developer",
  description:
    "Portfolio of Hithesh Chettenahalli Honnegowda — Full Stack Developer specializing in React, TypeScript, Node.js, and MongoDB.",
  openGraph: {
    title: "Hithesh C H — Full Stack Developer",
    description:
      "Building responsive, scalable web applications with React, TypeScript, Node.js, and MongoDB.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
