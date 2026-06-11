import Image from 'next/image';

const highlights = ['Studios compactos', 'Próximo ao metrô', 'Entrega futura', 'Cadastro VIP'];

export default function FeaturedProject() {
  return (
    <section id="empreendimento" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aura-gold/30 to-transparent" />
      <div className="container-aura">
        <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow mb-5">Empreendimento em destaque</p>
            <h2 className="section-title">Um projeto desenhado para demanda real.</h2>
          </div>
          <a href="#vip" className="outline-button w-fit">Entrar na lista VIP</a>
        </div>

        <div className="premium-card grid overflow-hidden lg:grid-cols-[1.12fr_0.88fr]">
          <div className="relative min-h-[440px] overflow-hidden border-b border-aura-line lg:border-b-0 lg:border-r">
            <Image
              src="/images/aura-hero-tower.png"
              alt="Fachada conceitual do empreendimento AURA"
              fill
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="object-cover object-center brightness-[0.78] contrast-[0.94] saturate-[1.08] transition duration-700 hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-aura-black via-aura-black/35 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2">
              {highlights.map((item) => (
                <span key={item} className="border border-aura-gold/40 bg-black/50 px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-aura-warm/70 backdrop-blur-md">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
            <div className="absolute right-8 top-8 h-24 w-24 rounded-full border border-aura-gold/15" />
            <p className="mb-5 text-[10px] uppercase tracking-[0.34em] text-aura-goldLight/70">Pré-lançamento</p>
            <h3 className="mb-7 font-display text-4xl leading-tight text-aura-warmLight sm:text-5xl">
              AURA Studios — São Paulo
            </h3>
            <p className="section-copy mb-10">
              Área reservada para apresentar o empreendimento principal com narrativa comercial, diferenciais de produto e informações de entrada antecipada. O visual já está preparado para receber renders oficiais, plantas e imagens de localização.
            </p>

            <div className="grid gap-px overflow-hidden border border-aura-line bg-aura-line sm:grid-cols-2">
              {[
                ['Tipologia', 'Studios compactos'],
                ['Mobilidade', 'Próximo ao metrô'],
                ['Status', 'Entrega futura'],
                ['Acesso', 'Cadastro VIP']
              ].map(([label, value]) => (
                <div key={label} className="bg-aura-black/95 px-5 py-5">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.28em] text-aura-gold/65">{label}</p>
                  <p className="text-sm tracking-[0.04em] text-aura-warm/75">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
