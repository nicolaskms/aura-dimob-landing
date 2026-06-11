const benefits = [
  {
    title: 'Localização estratégica',
    text: 'Endereços escolhidos por mobilidade, demanda urbana e conexão com polos de serviços.'
  },
  {
    title: 'Potencial de valorização',
    text: 'Produtos pensados para regiões com evolução urbana e maior atratividade de mercado.'
  },
  {
    title: 'Produto compacto e inteligente',
    text: 'Plantas funcionais, metragens eficientes e experiência de moradia adequada ao novo perfil urbano.'
  },
  {
    title: 'Gestão profissional',
    text: 'Processo comercial organizado, comunicação clara e visão de incorporação orientada por dados.'
  },
  {
    title: 'Segurança patrimonial',
    text: 'Imóvel como ativo tangível, com estratégia de preservação e construção de patrimônio.'
  },
  {
    title: 'Investimento imobiliário acessível',
    text: 'Entrada planejada para ampliar o acesso a oportunidades imobiliárias de alto padrão.'
  }
];

export default function BenefitsSection() {
  return (
    <section id="beneficios" className="py-24 sm:py-32">
      <div className="container-aura">
        <div className="mb-14 max-w-3xl">
          <p className="eyebrow mb-5">Por que entrar cedo</p>
          <h2 className="section-title">Valor imobiliário com leitura de futuro.</h2>
        </div>

        <div className="grid gap-px overflow-hidden border border-aura-line bg-aura-line md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <article key={benefit.title} className="group bg-aura-black px-6 py-8 transition duration-500 hover:bg-white/[0.035] sm:px-8 sm:py-10">
              <div className="mb-10 flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.28em] text-aura-gold/75">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="h-px w-8 bg-aura-gold/35 transition group-hover:w-14 group-hover:bg-aura-goldLight/80" />
              </div>
              <h3 className="mb-4 font-display text-2xl text-aura-warmLight">{benefit.title}</h3>
              <p className="text-sm font-light leading-7 tracking-[0.04em] text-aura-warm/56">{benefit.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
