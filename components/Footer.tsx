const links = [
  { label: 'Institucional', href: '#institucional' },
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Empreendimento', href: '#empreendimento' },
  { label: 'Localização', href: '#localizacao' },
  { label: 'Fases', href: '#fases' },
  { label: 'VIP', href: '#vip' }
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-aura-black py-12">
      <div className="container-aura">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div>
            <a href="#hero" className="mb-4 inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-aura-gold/45">
                <span className="h-2 w-2 rounded-full bg-aura-goldLight" />
              </span>
              <span className="text-[12px] font-medium uppercase tracking-[0.38em] text-aura-warm/72">AURA DiMob</span>
            </a>
            <p className="max-w-sm text-sm font-light leading-7 tracking-[0.04em] text-aura-warm/45">
              Empreendimentos imobiliários pensados para desenvolvimento, investimento e patrimônio.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-aura-goldLight/65">Contato</p>
              <div className="space-y-3 text-sm tracking-[0.04em] text-aura-warm/58">
                <p><a className="transition hover:text-aura-goldLight" href="mailto:aura@auradimob.com.br">aura@auradimob.com.br</a></p>
                <p><a className="transition hover:text-aura-goldLight" href="tel:+5511926405550">(11) 92640-5550</a></p>
                <p><a className="transition hover:text-aura-goldLight" href="https://instagram.com/auradimob" target="_blank" rel="noreferrer">@auradimob</a></p>
              </div>
            </div>

            <div>
              <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-aura-goldLight/65">Links</p>
              <div className="flex flex-wrap gap-x-5 gap-y-3">
                {links.map((link) => (
                  <a key={link.href} href={link.href} className="text-[11px] uppercase tracking-[0.20em] text-aura-warm/42 transition hover:text-aura-goldLight">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/5 pt-6 text-[10px] uppercase tracking-[0.25em] text-aura-warm/28 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AURA DiMob. Todos os direitos reservados.</p>
          <p>Landing estática · Next.js · Cloudflare Pages</p>
        </div>
      </div>
    </footer>
  );
}
