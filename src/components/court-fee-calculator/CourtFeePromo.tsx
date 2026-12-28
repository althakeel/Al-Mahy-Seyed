"use client";
import { useState } from "react";
import QuickFeeModal from "./QuickFeeModal";

interface CourtFeePromoProps {
  locale: string;
}

export default function CourtFeePromo({ locale }: CourtFeePromoProps) {
  const isRTL = locale === "ar";
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative z-[1] mt-5 border-t pt-5"
      style={{ borderColor: "rgba(179,141,66,0.30)" }}
    >
      <p className="mb-2 text-[11px] font-semibold tracking-[0.12em] text-[#E8D5A8]">
        {isRTL ? "حاسبة الرسوم القضائية" : "DUBAI COURT FEE CALCULATOR"}
      </p>

      <p className="mb-4 text-[13px] leading-relaxed text-[#D0CACA]">
        {isRTL
          ? "احسب الرسوم القضائية التقديرية قبل رفع الدعوى."
          : "Estimate your court fees before filing a case."}
      </p>

      <button
        type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}
        className="flex w-full items-center justify-center gap-3 rounded-md bg-[#B38D42] px-4 py-3.5 text-[13px] font-semibold text-[#160A0A] transition-colors hover:bg-[#C5A35C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D5A8]"
        style={{
          display: "flex",
          width: "100%",
          minHeight: "50px",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#B38D42",
          borderRadius: "6px",
          color: "#160A0A",
          textDecoration: "none",
          fontWeight: 600,
          gap: "10px",
        }}
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <rect x="5" y="2" width="14" height="20" rx="3" />
          <path d="M8 6h8v4H8zM8 14h2m4 0h2M8 18h2m4 0h2" />
        </svg>

        <span>
          {isRTL ? "احسب الرسوم القضائية" : "Calculate Court Fees"}
        </span>

        <span aria-hidden="true">
          {isRTL ? "←" : "→"}
        </span>
      </button>
      {open && <QuickFeeModal locale={isRTL ? "ar" : "en"} onClose={() => setOpen(false)} />}
    </div>
  );
}