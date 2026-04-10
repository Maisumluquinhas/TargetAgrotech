export function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-brand-darker">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-green rounded-lg flex items-center justify-center font-black text-brand-darker text-lg">
              T
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-black text-lg tracking-tighter">TARGET</span>
              <span className="text-[8px] font-bold tracking-[0.2em] text-brand-green">AGROTECH</span>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-sm text-white/40 mb-2">
              © 2026 Target Agrotech. Todos os direitos reservados.
            </p>
            <div className="flex items-center justify-center md:justify-end gap-6">
              <a href="#" className="text-xs text-white/30 hover:text-white transition-colors">Termos de Uso</a>
              <a href="#" className="text-xs text-white/30 hover:text-white transition-colors">Privacidade</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
