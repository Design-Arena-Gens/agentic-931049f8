import "./globals.css";
import { ReactNode } from "react";
import { Outfit } from "next/font/google";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  display: "swap"
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Man Walking on Street</title>
        <meta
          name="description"
          content="Stylized animation of a man walking along a vibrant street."
        />
      </head>
      <body className={outfit.className}>
        {children}
      </body>
    </html>
  );
}
