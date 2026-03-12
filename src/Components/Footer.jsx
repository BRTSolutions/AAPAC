  import React from "react";

  const Footer = () => {
    return (
      <footer className="bg-[#1A1A1A] text-[#E8D8C3] pt-20 pb-10 px-6 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tighter text-white">
              FILAP<span className="text-[#8B1E2D]">.</span>
            </h1>
            <p className="text-sm leading-relaxed text-[#E8D8C3]/60 max-w-xs">
              Festival International de Laâyoune des Arts Populaires. Organisé par
              l'Association <span className="text-[#C6A75E]">AAPAC</span> pour la préservation et la promotion du patrimoine saharien.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-6">
            <h3 className="text-white font-bold tracking-widest text-sm uppercase border-b border-white/10 pb-2 w-fit">
              Navigation
            </h3>
            <ul className="space-y-4 text-sm text-[#E8D8C3]/60">
              {["Accueil", "AAPAC", "Événements", "Actualités", "Galerie", "Contact"].map((item) => (
                <li key={item} className="hover:text-[#C6A75E] transition-colors cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-6">
            <h3 className="text-white font-bold tracking-widest text-sm uppercase border-b border-white/10 pb-2 w-fit">
              Contact
            </h3>
            <ul className="space-y-4 text-sm text-[#E8D8C3]/60">
              <li className="flex items-center gap-3 italic">
                <span>📍</span> Place Charle Nicol, Résidence Pasteur Bluid 7éme étage, N°3, Casablanca - Maroc
              </li>
              <li className="flex items-center gap-3">
                <span>✉️</span> contact@aapac.ma
              </li>
              <li className="flex items-center gap-3 font-medium text-white">
                <span>📞</span> +212 661 047 945
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
        
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-[0.2em] uppercase text-[#E8D8C3]/30">
          <p>© 2026 FILAP. TOUS DROITS RÉSERVÉS.</p>
          <p>CONÇU AVEC PASSION POUR LE PATRIMOINE</p>
        </div>
      </footer>
    );
  };

  export default Footer;