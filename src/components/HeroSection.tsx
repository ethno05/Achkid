import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_BANQUET_IMAGE } from '../data/cateringData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onJumpToReservation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onJumpToReservation }) => {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-[#F7F2E9] pt-10 pb-14 lg:pt-16 lg:pb-20 zellige-subtle"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <div className="flex items-center gap-3 text-sm text-[#614E48] mb-5">
              <span className="font-arabic text-xl text-[#7A0F1D]" dir="rtl" lang="ar">
                أشكيد
              </span>
              <span aria-hidden="true" className="text-[#D4AF37]">·</span>
              <span className="uppercase tracking-[0.18em] text-xs font-medium text-[#7A0F1D]">
                Traiteur Marocain Gastronomique
              </span>
            </div>

            <h1
              className="font-display font-semibold text-[#221512] leading-[1.06] tracking-tight mb-6"
              style={{
                fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)',
                textWrap: 'balance',
              }}
            >
              L’art de la table marocaine, pensé comme une fête d’exception
            </h1>

            <p className="text-base sm:text-lg text-[#614E48] leading-relaxed max-w-xl mb-8">
              Des cuisines impériales de Fès aux grands banquets de mariage, la Maison Achkid orchestre vos réceptions autour de pastillas feuilletées main, tajines mijotés au safran et cérémonies du thé à la menthe.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onJumpToReservation}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#7A0F1D] text-[#F7F2E9] text-sm font-medium rounded-lg hover:bg-[#5C0B15] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A0F1D]"
              >
                <span>Réserver votre réception</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#carte"
                className="inline-flex items-center px-5 py-3.5 border border-[#D4AF37] text-[#7A0F1D] text-sm font-medium rounded-lg hover:bg-[#EDE4D3]/70 transition-colors whitespace-nowrap shrink-0"
              >
                Explorer la carte
              </a>
            </div>
          </div>

          {/* Arch-Framed Banquet Visual Column */}
          <div className="lg:col-span-6 flex items-stretch">
            <div className="relative w-full min-h-[340px] lg:min-h-[470px] p-2.5 border border-[#D4AF37]/60 moroccan-arch-frame bg-[#F7F2E9] shadow-sm">
              <div className="relative w-full h-full overflow-hidden moroccan-arch-frame border border-[#7A0F1D]/20">
                <ResilientImage
                  src={HERO_BANQUET_IMAGE}
                  alt="Banquet royal Achkid : tajines en laiton, service du thé à la menthe et chemins de table bordeaux sous arche marocaine"
                  fallbackTitle="Banquet Royal Achkid"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#221512]/80 via-[#221512]/35 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 inset-x-6 flex items-end justify-between text-[#F7F2E9]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
                      Chaque table est une fête
                    </p>
                    <p className="font-display text-xl font-medium">
                      Mariages, Galas &amp; Réceptions Privées
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Heritage & Service Strip */}
        <div className="mt-12 pt-8 border-t border-[#D4AF37]/35 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#7A0F1D] font-semibold mb-1.5">
              01 · Savoir-Faire Fassi
            </p>
            <p className="font-display text-lg font-semibold text-[#221512]">
              Cuisine de tradition
            </p>
            <p className="text-sm text-[#614E48] mt-1 leading-relaxed">
              Ouarka artisanale, safran de Taliouine et mijotage lent en terre cuite.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#3B5F3E] font-semibold mb-1.5">
              02 · Capacité Modulable
            </p>
            <p className="font-display text-lg font-semibold text-[#221512] tabular-nums">
              De 10 à 2 000 convives
            </p>
            <p className="text-sm text-[#614E48] mt-1 leading-relaxed">
              Dîners privés intimes, cérémonies familiales et grands banquets.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#7A0F1D] font-semibold mb-1.5">
              03 · Arts de la Table
            </p>
            <p className="font-display text-lg font-semibold text-[#221512]">
              Service &amp; Scénographie
            </p>
            <p className="text-sm text-[#614E48] mt-1 leading-relaxed">
              Vaisselle fassie, argenterie ciselée et maîtres d’hôtel dédiés.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#3B5F3E] font-semibold mb-1.5">
              04 · Exigence Culinaire
            </p>
            <p className="font-display text-lg font-semibold text-[#221512]">
              100 % Frais &amp; Halal
            </p>
            <p className="text-sm text-[#614E48] mt-1 leading-relaxed">
              Viandes certifiées, options végétariennes et menu dégustation sur demande.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
