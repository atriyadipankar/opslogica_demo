import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClickToCall from "@/components/ClickToCall";
import Chatbot from "@/components/Chatbot";

export const metadata: Metadata = {
  title: "Sterling & Associates Law Group | Trusted Legal Representation",
  description:
    "Sterling & Associates Law Group provides expert legal services in Estate & Probate, Civil Litigation, Business Law, Real Estate, Family Law, and Criminal Defense across Montana and Arizona.",
  keywords:
    "law firm, attorney, lawyer, legal services, Montana, Arizona, estate planning, civil litigation, business law, real estate law",
  openGraph: {
    title: "Sterling & Associates Law Group",
    description: "Protecting Your Legal Interests in Montana & Arizona",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ClickToCall />
        <Chatbot />
      </body>
    </html>
  );
}
