import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Web Development Services - Nexa Solutions",
  description: "Custom web development services -- Shopify, WordPress, React, Flask, Python and more. We build every type of website that converts visitors into customers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
