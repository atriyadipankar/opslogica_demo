"use client";

import { FiPhone } from "react-icons/fi";
import { siteConfig } from "@/data/siteData";

export default function ClickToCall() {
  return (
    <a
      href={`tel:${siteConfig.phone}`}
      className="fixed bottom-24 right-6 z-40 w-14 h-14 rounded-full bg-green-500 text-white
                 shadow-2xl flex items-center justify-center hover:bg-green-600 transition-all
                 duration-300 hover:scale-110 animate-float"
      aria-label="Call us now"
    >
      <FiPhone size={24} />
    </a>
  );
}
