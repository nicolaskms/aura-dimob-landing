'use client';

import { FormEvent, useState } from 'react';

export default function LeadCaptureForm() {
  const [sent, setSent] = useState(false);
  const [value, setValue] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!value.trim()) return;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="mx-auto w-full max-w-xl border border-aura-gold/35 bg-black/55 px-6 py-4 text-center backdrop-blur-md animate-fade-up">
        <p className="font-display text-lg italic text-aura-goldLight">
          Cadastro recebido. Entraremos em contato.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-xl animate-fade-up" style={{ animationDelay: '620ms' }}>
      <label htmlFor="lead-contact" className="mb-3 block text-[10px] font-medium uppercase tracking-[0.30em] text-aura-warm/80">
        Cadastre-se para acesso antecipado
      </label>
      <div className="flex flex-col border border-aura-gold/35 bg-black/60 backdrop-blur-xl transition focus-within:border-aura-goldLight/75 sm:flex-row">
        <input
          id="lead-contact"
          name="contact"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="E-mail ou WhatsApp"
          autoComplete="email"
          className="min-h-12 flex-1 bg-transparent px-4 py-3 text-sm font-light tracking-[0.08em] text-aura-warm outline-none placeholder:text-aura-warm/28"
          aria-label="Informe seu e-mail ou WhatsApp"
          required
        />
        <button type="submit" className="gold-button min-h-12 border-0 sm:min-w-64">
          Quero receber informações
        </button>
      </div>
      <p className="mt-3 text-center text-[11px] tracking-[0.08em] text-aura-warm/48">
        Entraremos em contato com informações exclusivas.
      </p>
    </form>
  );
}
