'use client';
import { useEffect } from "react";
import { X } from "lucide-react";
import type { Service } from "@/data/services";
import Placeholder from "./Placeholder";
export default function ServiceModal({ service, onClose }: {service:Service|null; onClose:()=>void}) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e:KeyboardEvent) => { if(e.key==="Escape") onClose(); };
    document.addEventListener("keydown",onKey);
    document.body.style.overflow="hidden";
    return () => { document.removeEventListener("keydown",onKey); document.body.style.overflow=""; };
  },[service,onClose]);
  if(!service) return null;
  return <div className="modal-backdrop" onMouseDown={(e)=>{if(e.target===e.currentTarget) onClose();}}>
    <section className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="service-title">
      <div className="flex justify-end p-4 pb-0"><button onClick={onClose} aria-label="Zamknij opis" className="rounded-full p-2 hover:bg-[#f7f3f9]"><X/></button></div>
      <div className="grid md:grid-cols-2 gap-7 p-5 pt-1 md:p-8">
        <Placeholder label={service.imageLabel} className="min-h-[260px] rounded-2xl"/>
        <div><p className="eyebrow">Oferta Equinedog</p><h2 id="service-title" className="text-3xl font-serif mt-2 mb-4">{service.title}</h2><p className="leading-7 text-[#716a7d]">{service.description}</p>
          <ul className="mt-5 space-y-3">{service.bullets.map(b=><li key={b} className="flex gap-3 text-sm"><span className="text-[#9f82bc]">✦</span>{b}</li>)}</ul>
          <a className="btn mt-7" href="#kontakt" onClick={onClose}>Zapytaj o usługę</a>
        </div>
      </div>
    </section>
  </div>;
}
