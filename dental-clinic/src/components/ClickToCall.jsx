import { Phone } from "lucide-react";

export default function ClickToCall() {
  return (
    <a
      href="tel:+15551234567"
      className="group fixed left-6 bottom-6 z-40 flex items-center"
      aria-label="Call +1 (555) 123-4567"
    >
      {/* Pulsing ring */}
      <span className="absolute inset-0 h-14 w-14 rounded-full bg-[#c9956b]/40 animate-[ctc-ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" />

      {/* Button */}
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#c9956b] shadow-lg shadow-[#c9956b]/30 animate-[ctc-float_3s_ease-in-out_infinite] transition-shadow duration-300 group-hover:shadow-xl group-hover:shadow-[#c9956b]/40">
        <Phone className="h-6 w-6 text-white" />
      </span>

      {/* Tooltip */}
      <span className="pointer-events-none ml-3 whitespace-nowrap rounded-lg bg-[#c9956b] px-4 py-2 text-sm font-medium text-white shadow-lg opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
        Call +1 (555) 123-4567
      </span>

      {/* Keyframes injected via style tag */}
      <style>{`
        @keyframes ctc-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes ctc-ping {
          0% { transform: scale(1); opacity: 0.5; }
          75%, 100% { transform: scale(1.6); opacity: 0; }
        }
      `}</style>
    </a>
  );
}
