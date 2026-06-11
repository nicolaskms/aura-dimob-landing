export default function InstitutionalSection() {
  return (
    <section id="institucional" className="relative overflow-hidden border-t border-white/5 py-24 sm:py-32">
      <div className="absolute left-[-12rem] top-16 h-96 w-96 rounded-full bg-aura-gold/5 blur-3xl" />
      <div className="container-aura relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
        <div>
          <p className="eyebrow mb-5">Institucional</p>
          <h2 className="section-title">AURA DiMob</h2>
          <div className="gold-line mt-8" />
        </div>

        <div className="grid gap-8 md:grid-cols-[1fr_0.9fr] md:items-start">
          <p className="section-copy">
            A AURA DiMob desenvolve empreendimentos residenciais e mistos em localizações estratégicas, combinando arquitetura contemporânea, inteligência imobiliária e uma visão clara de patrimônio para o longo prazo.
          </p>
          <div className="premium-card px-6 py-7">
            <p className="mb-4 text-[10px] uppercase tracking-[0.32em] text-aura-goldLight/70">
              Direção estratégica
            </p>
            <p className="font-display text-2xl leading-snug text-aura-warmLight">
              Projetos compactos, bem posicionados e pensados para gerar desejo, liquidez e valor.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
