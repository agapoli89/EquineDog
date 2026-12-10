'use client';
import { FormEvent, useEffect, useState } from "react";
import { X, Send } from "lucide-react";

export default function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSent(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const message = String(form.get("message") || "");
    const subject = encodeURIComponent(`Zapytanie ze strony — ${name}`);
    const body = encodeURIComponent(
      `Imię: ${name}\nE-mail: ${email}\n\nWiadomość:\n${message}`
    );
    setSent(true);
    window.location.href = `mailto:equine.dog.anna@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="modal-panel !w-[min(680px,100%)]" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
        <div className="flex items-center justify-between px-5 pt-5 md:px-8 md:pt-7">
          <p className="eyebrow">Equinedog</p>
          <button type="button" onClick={onClose} aria-label="Zamknij formularz" className="rounded-full p-2 hover:bg-[#f7f3f9]"><X /></button>
        </div>
        <div className="px-5 pb-6 pt-2 md:px-8 md:pb-8">
          <h2 id="contact-modal-title" className="font-serif text-3xl md:text-4xl mb-2">Napisz do mnie</h2>

          {sent ? (
            <div className="rounded-2xl border border-[#e5ddec] bg-[#f7f3f9] p-5 text-sm leading-6">
              Formularz został przygotowany do wysłania. Jeśli aplikacja pocztowa się nie otworzyła, napisz bezpośrednio na <strong>equine.dog.anna@gmail.com</strong>.
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="grid gap-2 text-sm font-bold">Imię
                  <input name="name" required className="w-full rounded-xl border border-[#e5ddec] px-4 py-3 font-normal outline-none focus:border-[#9f82bc]" />
                </label>
                <label className="grid gap-2 text-sm font-bold">Adres e-mail
                  <input name="email" type="email" required className="w-full rounded-xl border border-[#e5ddec] px-4 py-3 font-normal outline-none focus:border-[#9f82bc]" />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-bold">Wiadomość
                <textarea name="message" required rows={5} className="w-full resize-y rounded-xl border border-[#e5ddec] px-4 py-3 font-normal outline-none focus:border-[#9f82bc]" />
              </label>
              <button type="submit" className="btn mt-1 justify-self-start"><Send size={17}/> Wyślij wiadomość</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
