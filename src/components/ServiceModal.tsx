'use client';
import { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { Service } from "@/data/services";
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
    <section className="modal-panel relative" role="dialog" aria-modal="true" aria-labelledby="service-title">
      <button onClick={onClose} aria-label="Zamknij opis" className="absolute right-4 top-4 z-10 rounded-full p-2 bg-white/90 hover:bg-[#f7f3f9]"><X/></button>
      <div className="grid md:grid-cols-2 gap-7 p-5 md:p-8 pt-12 md:pt-8">
        <div className="relative min-h-[260px] rounded-2xl overflow-hidden"><Image src={`/EquineDog${service.detailImage}?v=2`} alt={service.imageAlt} fill unoptimized sizes="(max-width: 768px) 100vw, 50vw" className="object-cover"/></div>
        <div><p className="eyebrow">Oferta Equinedog</p><h2 id="service-title" className="text-3xl font-serif mt-2 mb-4">{service.title}</h2><p className="leading-7 text-[#716a7d]">{service.description}</p>
          <ul className="mt-5 space-y-3">{service.bullets.map(b=><li key={b} className="flex gap-3 text-sm"><span className="text-[#9f82bc]">✦</span>{b}</li>)}</ul>
          {service.additionalDescription && <p className="leading-7 text-[#716a7d] mt-5">{service.title === "Fizjoterapia" ? <>W procesie rehabilitacji stosuje się również <strong><u>kinezyterapię</u></strong>, która jest terapią wykorzystującą ćwiczenie i formę ruchu dobrane odpowiednio do pacjenta, jego możliwości oraz celów fizjoterapii.</> : service.additionalDescription}</p>}
          <a className="btn mt-7" href="#kontakt" onClick={onClose}>Zapytaj o usługę</a>
        </div>
      </div>
    </section>
  </div>;
}
