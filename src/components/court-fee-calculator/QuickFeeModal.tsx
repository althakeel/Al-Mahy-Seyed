"use client";
import { useEffect, useRef } from "react";
import CourtFeeCalculator from "./CourtFeeCalculator";
import styles from "./Calculator.module.css";
export default function QuickFeeModal({locale,onClose}:{locale:"en"|"ar";onClose:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const dialog=ref.current;
    const previous=document.body.style.overflow;
    dialog?.showModal(); document.body.style.overflow="hidden";
    return ()=>{dialog?.close(); document.body.style.overflow=previous;};
  },[]);
  return <dialog ref={ref} className={styles.quickDialog} dir={locale==="ar"?"rtl":"ltr"} aria-labelledby="quickfee-title" onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
    <div className={styles.quickShell}>
      <header className={styles.quickHeader}><div><small>{locale==="ar"?"أدوات الماحي القانونية":"ALMAHY LEGAL TOOLS"}</small><h2 id="quickfee-title">{locale==="ar"?"حاسبة رسوم المحاكم الإماراتية":"UAE Court Fee Calculator"}</h2></div><button type="button" aria-label={locale==="ar"?"إغلاق":"Close"} onClick={onClose}>×</button></header>
      <CourtFeeCalculator locale={locale} compact />
    </div>
  </dialog>;
}