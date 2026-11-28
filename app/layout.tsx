import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
const geist = Geist({ subsets: ["latin"] });
export const metadata: Metadata = { title: "Sacrament Meeting Planner", description: "View and print current and past sacrament meeting programs.",
  metadataBase: new URL(process.env.NEXTAUTH_URL ?? 'http://localhost:3000'),
  openGraph: {
    title: "Sacrament Meeting Planner",
    description: "View and print current and past sacrament meeting programs.",
    siteName: "Sacrament Meeting Planner",
    images: [{ url: "/opengraph-image", width: 640, height: 480, alt: "Sacrament meeting program illustration" }],
    type: "website",
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body className={geist.className}><Header/><main>{children}</main><Footer/></body></html>; }
