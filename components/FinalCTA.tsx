export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-[#030303] py-24 text-center sm:py-32">
      <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-aura-gold/10 animate-slow-pulse" />
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-aura-gold/10 blur-3xl" />
      <div className="container-aura relative">
        <p className="eyebrow mb-5">Cadastro antecipado</p>
        <h2 className="mx-auto max-w-4xl font-display text-5xl font-normal leading-none text-aura-warmLight sm:text-7xl lg:text-8xl">
          Entre cedo. <em className="italic text-aura-goldLight">Saia na frente.</em>
        </h2>
        <p className="section-copy mx-auto mt-8 max-w-2xl">
          Receba informações reservadas sobre o empreendimento, fase comercial, materiais de apresentação e abertura da lista VIP.
        </p>
        <a href="#vip" className="gold-button mt-10">Garantir minha vaga VIP</a>
      </div>
    </section>
  );
}
