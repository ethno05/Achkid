import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AchkidLogo } from './AchkidLogo';

interface NavbarProps {
  onOpenBookingsModal: () => void;
  onJumpToReservation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBookingsModal,
  onJumpToReservation,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F7F2E9]/95 backdrop-blur-md border-b border-[#D4AF37]/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#accueil"
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A0F1D] rounded-sm"
          aria-label="Accueil Achkid Traiteur Marocain"
        >
          <AchkidLogo variant="compact" tone="dark" />
        </a>

        {/* Zone 2: 4 Concise Single-Line Nav Links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#221512]"
        >
          <a
            href="#maison"
            className="hover:text-[#7A0F1D] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D4AF37]"
          >
            La Maison
          </a>
          <a
            href="#carte"
            className="hover:text-[#7A0F1D] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D4AF37]"
          >
            La Carte
          </a>
          <a
            href="#galerie"
            className="hover:text-[#7A0F1D] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D4AF37]"
          >
            Galerie
          </a>
          <button
            type="button"
            onClick={onOpenBookingsModal}
            className="hover:text-[#7A0F1D] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D4AF37] cursor-pointer"
          >
            Mes Réservations
          </button>
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJumpToReservation}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium bg-[#7A0F1D] text-[#F7F2E9] rounded-lg hover:bg-[#5C0B15] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A0F1D]"
          >
            Réserver
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#7A0F1D] hover:bg-[#EDE4D3] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#D4AF37]/25 bg-[#F7F2E9] px-4 py-4 space-y-2">
          <a
            href="#maison"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-[#221512] hover:bg-[#EDE4D3]"
          >
            La Maison
          </a>
          <a
            href="#carte"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-[#221512] hover:bg-[#EDE4D3]"
          >
            La Carte
          </a>
          <a
            href="#galerie"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-[#221512] hover:bg-[#EDE4D3]"
          >
            Galerie
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBookingsModal();
            }}
            className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium text-[#221512] hover:bg-[#EDE4D3] cursor-pointer"
          >
            Mes Réservations
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onJumpToReservation();
            }}
            className="w-full mt-2 py-2.5 px-4 rounded-lg text-sm font-medium bg-[#7A0F1D] text-[#F7F2E9] hover:bg-[#5C0B15] cursor-pointer"
          >
            Réserver un événement
          </button>
        </div>
      )}
    </header>
  );
};
