import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Arbie Kitchen | Good food, made with care", description: "Freshly prepared meals, catering, food receiving and package delivery from Arbie Kitchen.", applicationName: "Arbie Kitchen" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }