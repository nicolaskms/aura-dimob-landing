import Image from 'next/image';
import LeadCaptureForm from './LeadCaptureForm';

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <Image
        src="/images/aura-hero-tower.png"
        alt="Render arquitetônico de empreendimento AURA DiMob"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-90 brightness-[0.98] contrast-[0.84] saturate-[1.18]"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.36)_0%,rgba(5,5,5,0.74)_58%,rgba(5,5,5,0.97)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,5,5,0.78)_0%,rgba(5,5,5,0.18)_30%,rgba(5,5,5,0.70)_72%,#050505_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_22%,rgba(200,151,42,0.11),transparent_44%),radial-gradient(ellipse_at_25%_65%,rgba(255,210,80,0.06),transparent_42%)]" />

      <div className="container-aura relative z-10 flex min-h-[calc(100vh-6rem)] items-center justify-center py-20 text-center">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-8 w-40 opacity-70 animate-fade-up sm:w-52" style={{ animationDelay: '120ms' }}>
            <Image
              src="/images/aura-logo.jpg"
              alt="Logo AURA DiMob"
              width={520}
              height={520}
              className="h-auto w-full mix-blend-screen"
              priority
            />
          </div>

          <p className="eyebrow mb-5 animate-fade-up" style={{ animationDelay: '260ms' }}>
            Desenvolvimento · Investimento · Patrimônio
          </p>

          <h1 className="mx-auto max-w-4xl font-display text-[clamp(2.45rem,7vw,6.35rem)] font-normal leading-[0.96] tracking-[-0.035em] text-aura-warmLight drop-shadow-[0_3px_45px_rgba(0,0,0,0.9)] animate-fade-up" style={{ animationDelay: '380ms' }}>
            Empreendimentos imobiliários pensados para o{' '}
            <em className="font-normal italic text-aura-goldLight">futuro.</em>
          </h1>

          <div className="mx-auto my-9 h-px w-12 bg-aura-gold/90 animate-fade-in" style={{ animationDelay: '520ms' }} />

          <LeadCaptureForm />
        </div>
      </div>
    </section>
  );
}
