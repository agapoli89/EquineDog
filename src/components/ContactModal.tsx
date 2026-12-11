'use client';
import { FormEvent, useEffect, useState } from "react";
import { X, Send } from "lucide-react";

export default function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    if (!open) return;
    setStatus("idle");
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

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/mgayazwv", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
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

          {status === "sent" ? (
            <div className="rounded-2xl border border-[#e5ddec] bg-[#f7f3f9] p-5 text-sm leading-6">
              Formularz został wysłany. Odpowiem tak szybko, jak to możliwe.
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
              <button type="submit" className="btn mt-1 justify-self-start" disabled={status === "sending"}>
                {status === "sending" ? "Wysyłanie..." : <><Send size={17}/> Wyślij wiadomość</>}
              </button>
              {status === "error" && (
                <div className="text-red-600 text-sm mt-2">
                  Coś poszło nie tak. Spróbuj ponownie później.
                </div>
              )}
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
