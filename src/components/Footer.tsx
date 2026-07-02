export default function Footer() {
  return (
    <footer className="w-full mt-section-gap border-t border-white/5 bg-background">
      <div className="flex flex-col md:flex-row justify-between items-center gap-12 px-margin-mobile md:px-margin-desktop py-margin-desktop max-w-container-max mx-auto">
        <div className="font-display text-2xl text-primary uppercase tracking-tighter">
          Monolith Visuals
        </div>
        
        <div className="flex gap-12 font-sans text-xs uppercase tracking-widest text-on-surface-variant">
          <a className="hover:text-primary hover:underline decoration-white/30 underline-offset-8 transition-all duration-300" href="#">Instagram</a>
          <a className="hover:text-primary hover:underline decoration-white/30 underline-offset-8 transition-all duration-300" href="#">Vimeo</a>
          <a className="hover:text-primary hover:underline decoration-white/30 underline-offset-8 transition-all duration-300" href="#">Behance</a>
          <a className="hover:text-primary hover:underline decoration-white/30 underline-offset-8 transition-all duration-300" href="#contact">Contact</a>
        </div>
        
        <div className="font-sans text-[10px] uppercase tracking-widest text-on-surface-variant opacity-40">
          © 2024 Monolith Visuals. CINEMATIC NARRATIVES.
        </div>
      </div>
    </footer>
  );
}
