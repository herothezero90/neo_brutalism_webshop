import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ShopProvider } from "@/context/ShopContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "GeekVault | Built For The Bold",
  description: "A neo-brutalist geeky webshop built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} antialiased font-sans flex flex-col min-h-screen bg-[#fffcf7] text-[#383835]`}>
        <ShopProvider>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </ShopProvider>
      </body>
    </html>
  );
}
