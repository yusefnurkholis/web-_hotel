import "./globals.css";
import type { Metadata } from "next";
import { HotelProvider } from "@/components/hotel-context";
export const metadata: Metadata = { title: "Arunika — A Stay Above the Ordinary", description: "Temukan ketenangan dan kenyamanan di Arunika Hotel." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body><HotelProvider>{children}</HotelProvider></body></html>; }
