import React from 'react';
import { AchkidLogo } from './AchkidLogo';

interface FooterProps {
  onOpenBookingsModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBookingsModal }) => {
  return (
    <footer className="bg-[#5C0B15] text-[#F7F2E9] border-t border-[#D4AF37]/40 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#D4AF37]/25">
          <div className="md:col-span-5 space-y-4">
            <AchkidLogo variant="compact" tone="light" />
            <p className="text-sm text-[#F7F2E9]/80 max-w-sm leading-relaxed">
              Traiteur gastronomique marocain. Pastillas royales, tajines mijotés, méchouis au safran et pâtisseries orientales pour vos mariages et réceptions.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="text-xs uppercase tracking-[0.16em] text-[#D4AF37] font-semibold mb-3">
              Navigation
            </p>
            <a href="#maison" className="block text-[#F7F2E9]/85 hover:text-[#D4AF37] transition-colors">
              La Maison Achkid
            </a>
            <a href="#carte" className="block text-[#F7F2E9]/85 hover:text-[#D4AF37] transition-colors">
              La Carte &amp; Formules
            </a>
            <a href="#galerie" className="block text-[#F7F2E9]/85 hover:text-[#D4AF37] transition-colors">
              Galerie Culinaire
            </a>
            <a href="#reservation" className="block text-[#F7F2E9]/85 hover:text-[#D4AF37] transition-colors">
              Réserver un événement
            </a>
            <button
              type="button"
              onClick={onOpenBookingsModal}
              className="block text-[#F7F2E9]/85 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Mes Réservations
            </button>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm">
            <p className="text-xs uppercase tracking-[0.16em] text-[#D4AF37] font-semibold mb-3">
              Atelier &amp; Réceptions
            </p>
            <p className="text-[#F7F2E9]/85">Paris · Île-de-France · Lyon · Bruxelles</p>
            <p className="text-[#F7F2E9]/85">contact@achkid-traiteur.fr</p>
            <p className="text-[#F7F2E9]/85 tabular-nums">+33 1 84 60 29 10</p>
            <p className="text-xs text-[#F7F2E9]/65 pt-1">
              Dégustations privées sur rendez-vous du mardi au samedi.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F7F2E9]/70">
          <p>© {new Date().getFullYear()} Maison Achkid (أشكيد) — Tous droits réservés.</p>
          <p>Chaque table est une fête</p>
        </div>
      </div>
    </footer>
  );
};
