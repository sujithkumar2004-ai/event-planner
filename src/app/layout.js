import { Caveat, Lobster } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const lobster = Lobster({
  variable: "--font-lobster",
  subsets: ["latin"],
  weight: ["400"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Opulent Event Planners — We Plan, You Shine. | Chennai, India",
  description:
    "Opulent Event Planners in Chennai, India — bespoke planning, mood boards, decor, hospitality, and onground execution for Weddings, Social Events, Corporate Events, PR Events, and Workshops.",
  icons: {
    icon: "/images/opulent-logo.jpg",
    shortcut: "/images/opulent-logo.jpg",
    apple: "/images/opulent-logo.jpg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${lobster.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#102B27] text-[#F7F4ED]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
