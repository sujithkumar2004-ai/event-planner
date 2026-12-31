import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ButterflyIntro from "@/components/ButterflyIntro";

export const metadata = {
  title: "Opulent Event Planners — We Plan, You Shine. | Chennai, India",
  description:
    "Opulent Event Planners in Chennai, India — bespoke planning, mood boards, decor, hospitality, and onground execution for Weddings, Social Events, Corporate Events, PR Events, and Workshops.",
  openGraph: {
    title: "Opulent Event Planners — We Plan, You Shine. | Chennai, India",
    description:
      "Chennai's one stop shop for all your Event Needs — End to End Event Planning Solutions across Weddings, Social Events, Corporate Events, PR Events, and Workshops.",
    images: [
      {
        url: "/images/opulent-logo.jpg?v=5",
        width: 1600,
        height: 1600,
        alt: "Opulent Event Planners — We Plan, You Shine.",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Opulent Event Planners — We Plan, You Shine. | Chennai, India",
    description:
      "Chennai's one stop shop for all your Event Needs — End to End Event Planning Solutions.",
    images: ["/images/opulent-logo.jpg?v=5"],
  },
  icons: {
    icon: [
      { url: "/images/favicon.png?v=5", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico?v=5", sizes: "64x64" },
    ],
    shortcut: "/favicon.ico?v=5",
    apple: "/images/favicon.png?v=5",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#102B27] text-[#F7F4ED]">
        <ButterflyIntro />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
