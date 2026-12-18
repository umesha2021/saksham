import type { Metadata } from "next";
import { Fraunces, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ORGANIZATION } from "@/data/saksham";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SAKSHAM Karnataka | Empowerment of Specially Abled People",
    template: "%s | SAKSHAM Karnataka",
  },
  description: `${ORGANIZATION.fullName} — ${ORGANIZATION.tagline}. Award-winning Divyang empowerment across education, healthcare, assistive devices, para-sports, culture, and vision care.`,
  keywords: [
    "SAKSHAM",
    "SAKSHAM Karnataka",
    "Divyang empowerment",
    "Specially Abled",
    "Vidya SAKSHAM",
    "Jnana SAKSHAM",
    "Nethra Kumbha",
    "Divyanga Seva Kendra",
    "Best NGO of 2022 Karnataka",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${fraunces.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)] selection:bg-[#fde2cc] selection:text-[#7c2d08]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
