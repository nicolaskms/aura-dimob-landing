const points = ['Metrô', 'Comércio', 'Serviços', 'Hospitais', 'Universidades', 'Vias importantes'];

export default function LocationSection() {
  return (
    <section id="localizacao" className="py-24 sm:py-32">
      <div className="container-aura grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow mb-5">Localização</p>
          <h2 className="section-title mb-8">Conectado ao que movimenta a cidade.</h2>
          <p className="section-copy mb-10">
            O posicionamento prioriza proximidade com mobilidade urbana, comércio, serviços essenciais, hospitais, universidades e vias relevantes. A proposta é unir conveniência cotidiana e inteligência de valorização.
          </p>
          <div className="flex flex-wrap gap-3">
            {points.map((point) => (
              <span key={point} className="border border-aura-gold/25 px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-aura-warm/62">
                {point}
              </span>
            ))}
          </div>
        </div>

        <div className="premium-card relative min-h-[440px] overflow-hidden p-6">
          <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(237,232,220,0.28)_1px,transparent_1px),linear-gradient(90deg,rgba(237,232,220,0.28)_1px,transparent_1px)] [background-size:42px_42px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(200,151,42,0.22),transparent_34%),radial-gradient(circle_at_50%_48%,rgba(255,210,80,0.10),transparent_18%)]" />
          <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-aura-gold/20" />
          <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-aura-gold/30" />
          <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-aura-goldLight shadow-gold" />
          <div className="absolute left-1/2 top-[calc(50%+18px)] h-16 w-px -translate-x-1/2 bg-gradient-to-b from-aura-goldLight to-transparent" />
          <div className="relative z-10 flex h-full min-h-[390px] flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.30em] text-aura-warm/38">
              <span>Mapa conceitual</span>
              <span>AURA</span>
            </div>
            <div className="max-w-xs border border-aura-gold/25 bg-black/50 p-5 backdrop-blur-md">
              <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-aura-goldLight/75">Placeholder</p>
              <p className="text-sm font-light leading-6 tracking-[0.04em] text-aura-warm/62">
                Substitua esta área por mapa real, imagem aérea ou embed após definição oficial do endereço.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
