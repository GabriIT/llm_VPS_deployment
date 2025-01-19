import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Private Chat",
  description: "Demo application of a chat app using a locally hosted LLM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
