import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mas Encung Menjawab | Bahtsul Masail",
  description: "Tanya jawab fiqih berbasis kitab turats dengan pendekatan Bahtsul Masail.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}