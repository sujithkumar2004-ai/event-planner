import { Bodoni_Moda } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata = {
  title: "Opulent Event Planners — We Plan, You Shine. | Chennai, India",
  description:
    "Opulent Event Planners in Chennai, India — bespoke planning, mood boards, decor, hospitality, and onground execution for Weddings, Social Events, Corporate Events, PR Events, and Workshops.",
  icons: {
    icon: [
      { url: "/images/favicon.png?v=3", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico?v=3", sizes: "64x64" },
    ],
    shortcut: "/favicon.ico?v=3",
    apple: "/images/favicon.png?v=3",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#102B27] text-[#F7F4ED]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
