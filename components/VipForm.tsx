'use client';

import { FormEvent, useState } from 'react';

const profiles = ['Investidor', 'Futuro morador', 'Ambos'];
const sources = ['Instagram', 'Indicação', 'Google', 'Outro'];

export default function VipForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="vip" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute right-[-10rem] top-20 h-96 w-96 rounded-full bg-aura-gold/5 blur-3xl" />
      <div className="container-aura relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow mb-5">Formulário VIP</p>
          <h2 className="section-title mb-8">Acesso reservado para quem chega antes.</h2>
          <p className="section-copy">
            Preencha seus dados para entrar na lista de relacionamento da AURA DiMob. A estrutura está pronta para integração futura com Formspree, Resend, Google Sheets ou webhook.
          </p>
        </div>

        <div className="premium-card p-5 sm:p-8 lg:p-10">
          {submitted ? (
            <div className="border border-aura-gold/35 bg-black/45 px-6 py-10 text-center">
              <p className="font-display text-3xl italic text-aura-goldLight">Sua vaga VIP foi registrada.</p>
              <p className="mx-auto mt-4 max-w-md text-sm font-light leading-7 tracking-[0.04em] text-aura-warm/58">
                Quando a integração for conectada, este formulário poderá enviar os dados para CRM, planilha, e-mail ou automação comercial.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5">
              <div>
                <label className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-aura-warm/50" htmlFor="name">
                  Nome completo
                </label>
                <input id="name" name="name" type="text" className="premium-input" autoComplete="name" required />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-aura-warm/50" htmlFor="whatsapp">
                    WhatsApp
                  </label>
                  <input id="whatsapp" name="whatsapp" type="tel" className="premium-input" autoComplete="tel" required />
                </div>
                <div>
                  <label className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-aura-warm/50" htmlFor="email">
                    E-mail
                  </label>
                  <input id="email" name="email" type="email" className="premium-input" autoComplete="email" required />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-aura-warm/50" htmlFor="profile">
                    Perfil
                  </label>
                  <select id="profile" name="profile" className="premium-input" defaultValue="" required>
                    <option value="" disabled>Selecione</option>
                    {profiles.map((profile) => <option key={profile}>{profile}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-aura-warm/50" htmlFor="source">
                    Como conheceu
                  </label>
                  <select id="source" name="source" className="premium-input" defaultValue="" required>
                    <option value="" disabled>Selecione</option>
                    {sources.map((source) => <option key={source}>{source}</option>)}
                  </select>
                </div>
              </div>

              <button type="submit" className="gold-button mt-3 w-full">Garantir minha vaga VIP</button>
              <p className="text-center text-[11px] tracking-[0.08em] text-aura-warm/42">
                Seus dados são confidenciais. Sem spam.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
