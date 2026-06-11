const navItems = [
  { label: 'AURA', href: '#institucional' },
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Projeto', href: '#empreendimento' },
  { label: 'VIP', href: '#vip' }
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-aura-black/45 backdrop-blur-xl">
      <nav className="container-aura flex h-20 items-center justify-between gap-6" aria-label="Navegação principal">
        <a href="#hero" className="group flex items-center gap-3" aria-label="Voltar ao início">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-aura-gold/45">
            <span className="absolute inset-1 rounded-full border border-aura-goldLight/20" />
            <span className="h-2 w-2 rounded-full bg-aura-goldLight shadow-gold" />
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.38em] text-aura-warm/70 transition group-hover:text-aura-goldLight">
            AURA DiMob
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[10px] uppercase tracking-[0.26em] text-aura-warm/48 transition hover:text-aura-goldLight"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a href="#vip" className="outline-button hidden px-5 py-2.5 md:inline-flex">
          Cadastro VIP
        </a>
      </nav>
    </header>
  );
}
