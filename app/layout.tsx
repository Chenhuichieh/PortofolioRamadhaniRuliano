import "../components/plasmic/porto/plasmic.css"; // plasmic-import: 6MGmwjkHKNS1oZ4E7nwJcJ/projectcss
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});
import CustomCursor from "../components/CustomCursor";

export const metadata: Metadata = {
  title: "Dhani Ruliano",
  description: "Portfolio of Dhani Ruliano",
  icons: {
    icon: "/Iconweb.png",
    shortcut: "/Iconweb.png",
    apple: "/Iconweb.png",
  },
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CustomCursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
