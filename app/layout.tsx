import type { Metadata } from "next";
import { Inter, Rubik } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const rubik = Rubik({
  subsets: ["latin"],
  variable: "--font-rubik",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Talleres Mecánicos | RedGestioncar",
  description: "Encuentra los mejores talleres mecánicos cerca de ti. Compara precios, lee reseñas y agenda tu hora online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL">
      <body className={`${inter.variable} ${rubik.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
