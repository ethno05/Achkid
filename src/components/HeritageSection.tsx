import React from 'react';
import { AchkidLogo } from './AchkidLogo';
import { TESTIMONIALS } from '../data/cateringData';

export const HeritageSection: React.FC = () => {
  return (
    <section id="maison" className="bg-[#7A0F1D] text-[#F7F2E9] py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Brand Identity & Heritage Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 sm:p-10 bg-[#F7F2E9] text-[#221512] moroccan-arch-frame border-2 border-[#D4AF37]">
            <AchkidLogo variant="emblem" tone="dark" />
            <p className="text-sm text-[#614E48] text-center mt-5 max-w-xs leading-relaxed">
              Sous l’arche marocaine, le tajine fumant symbolise l’hospitalité généreuse et la transmission culinaire.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
              <span>La Maison Achkid</span>
              <span aria-hidden="true">·</span>
              <span className="font-arabic text-base normal-case tracking-normal" dir="rtl" lang="ar">
                تراث وفن الضيافة
              </span>
            </div>

            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F7F2E9] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              L’élégance du patrimoine marocain au service de vos grands moments
            </h2>

            <p className="text-[#F7F2E9]/85 text-base leading-relaxed max-w-2xl">
              Fondée autour de l’art de recevoir à la marocaine, la Maison Achkid unit la noblesse du rouge bordeaux, l’éclat de l’or artisanal et la fraîcheur des jardins du Maroc. Chaque réception est préparée le jour même avec des épices moulues à la commande.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#D4AF37]/30">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#D4AF37]">
                  Le Tajine &amp; la Terre Cuite
                </h3>
                <p className="text-sm text-[#F7F2E9]/80 mt-1.5 leading-relaxed">
                  Cuisson douce et aromatique qui révèle la tendreté des viandes et la profondeur du safran.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#D4AF37]">
                  L’Arche &amp; la Géométrie
                </h3>
                <p className="text-sm text-[#F7F2E9]/80 mt-1.5 leading-relaxed">
                  Un dressage inspiré du zellige et de l’architecture fassie, entre authenticité et modernité.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Attributable Client Testimonials */}
        <div className="mt-16 pt-12 border-t border-[#D4AF37]/30">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
                Témoignages de Réceptions
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F2E9] mt-1">
                Ils ont célébré leur table avec Achkid
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="bg-[#5C0B15]/70 border border-[#D4AF37]/30 rounded-xl p-6 flex flex-col justify-between"
              >
                <p className="text-sm sm:text-[15px] text-[#F7F2E9]/90 leading-relaxed mb-6">
                  « {item.quote} »
                </p>
                <footer className="pt-4 border-t border-[#D4AF37]/20">
                  <p className="font-display text-lg font-semibold text-[#D4AF37]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#F7F2E9]/75 mt-0.5">
                    {item.role} · {item.city}
                  </p>
                  <p className="text-xs text-[#F7F2E9]/60 mt-1">
                    {item.eventSummary}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
