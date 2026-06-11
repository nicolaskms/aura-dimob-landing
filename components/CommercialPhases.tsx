const phases = [
  {
    name: 'Seed',
    badge: 'Ativa',
    text: 'Entrada inicial para relacionamento, validação de interesse e acesso prioritário.'
  },
  {
    name: 'Early Investors',
    badge: 'Próxima',
    text: 'Condição antecipada para investidores que querem chegar antes do mercado.'
  },
  {
    name: 'VIP Pre-Launch',
    badge: 'Lista',
    text: 'Comunicação reservada, materiais comerciais e prioridade no pré-lançamento.'
  },
  {
    name: 'Lançamento',
    badge: 'Futuro',
    text: 'Abertura pública de campanha, tabela oficial e disponibilidade geral.'
  }
];

export default function CommercialPhases() {
  return (
    <section id="fases" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-aura-gold/20 to-transparent" />
      <div className="container-aura relative">
        <div className="mb-14 max-w-3xl">
          <p className="eyebrow mb-5">Fases comerciais</p>
          <h2 className="section-title">Acesso progressivo. Oportunidade limitada.</h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-4">
          {phases.map((phase, index) => {
            const active = index === 0;
            return (
              <article
                key={phase.name}
                className={`relative overflow-hidden border px-6 py-7 transition duration-500 ${
                  active
                    ? 'border-aura-gold/75 bg-aura-gold/10 shadow-gold'
                    : 'border-aura-line bg-white/[0.025] hover:border-aura-gold/45'
                }`}
              >
                {active && <div className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-aura-gold/15 blur-xl" />}
                <div className="relative mb-9 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-aura-warm/38">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={`border px-3 py-1 text-[9px] uppercase tracking-[0.22em] ${active ? 'border-aura-goldLight/55 text-aura-goldLight' : 'border-aura-gold/20 text-aura-warm/40'}`}>
                    {phase.badge}
                  </span>
                </div>
                <h3 className="relative mb-4 font-display text-2xl text-aura-warmLight">{phase.name}</h3>
                <p className="relative text-sm font-light leading-7 tracking-[0.04em] text-aura-warm/55">{phase.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
