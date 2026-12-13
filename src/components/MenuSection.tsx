import React, { useMemo, useState } from 'react';
import { Check, Plus, Search, Sparkles } from 'lucide-react';
import {
  CATERING_FORMULAS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type CateringFormula,
  type MenuCategory,
  type MenuItem,
} from '../data/cateringData';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  selectedFormulaId: string;
  selectedDishes: string[];
  onSelectFormula: (formula: CateringFormula) => void;
  onToggleDish: (dishName: string) => void;
  onProceedToReservation: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  selectedFormulaId,
  selectedDishes,
  onSelectFormula,
  onToggleDish,
  onProceedToReservation,
}) => {
  const [activeCategory, setActiveCategory] = useState<'Tous' | MenuCategory>('Tous');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlySignatures, setOnlySignatures] = useState(false);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'Tous' && item.category !== activeCategory) return false;
      if (onlySignatures && !item.isSignature) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.origin.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, searchQuery, onlySignatures]);

  return (
    <section id="carte" className="bg-[#F7F2E9] py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-[#7A0F1D] font-semibold mb-2">
            <span>Menu en ligne</span>
            <span aria-hidden="true">·</span>
            <span className="font-arabic text-base normal-case tracking-normal text-[#B69024]" dir="rtl" lang="ar">
              قائمة الطعام
            </span>
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#221512]"
            style={{ textWrap: 'balance' }}
          >
            Nos formules de réception &amp; spécialités à la carte
          </h2>
          <p className="text-[#614E48] text-base mt-3 leading-relaxed">
            Choisissez l’une de nos formules clés en main ou composez votre propre sélection de plats traditionnels pour pré-remplir votre demande de réservation.
          </p>
        </div>

        {/* Catering Formulas Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {CATERING_FORMULAS.map((formula) => {
            const isSelected = selectedFormulaId === formula.id;
            return (
              <div
                key={formula.id}
                className={`rounded-2xl p-7 flex flex-col justify-between transition-all duration-200 ${
                  isSelected
                    ? 'bg-white border-2 border-[#7A0F1D] shadow-sm'
                    : 'bg-white/80 border border-[#D4AF37]/40 hover:border-[#D4AF37]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <span className="font-arabic text-xl text-[#7A0F1D]" dir="rtl" lang="ar">
                      {formula.arabicTitle}
                    </span>
                    <span className="text-xs text-[#3B5F3E] font-medium whitespace-nowrap">
                      Dès {formula.minGuests} convives
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#221512]">
                    {formula.name}
                  </h3>
                  <p className="text-xs text-[#614E48] mt-1">{formula.subtitle}</p>

                  <div className="my-5 py-4 border-y border-[#D4AF37]/25 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-semibold text-[#7A0F1D] tabular-nums">
                      {formula.pricePerGuest} €
                    </span>
                    <span className="text-xs text-[#614E48]">/ convive TTC</span>
                  </div>

                  <p className="text-sm text-[#614E48] leading-relaxed mb-5">
                    {formula.description}
                  </p>

                  <ul className="space-y-2.5 text-sm text-[#221512] mb-6">
                    {formula.courses.map((course, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 rotate-45 bg-[#D4AF37] shrink-0"
                        />
                        <span className="leading-snug">{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <p className="text-xs text-[#614E48] mb-3">
                    Idéal pour : {formula.recommendedFor}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectFormula(formula)}
                    className={`w-full py-3 px-4 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#3B5F3E] text-[#F7F2E9] hover:bg-[#2F4D32]'
                        : 'bg-[#7A0F1D] text-[#F7F2E9] hover:bg-[#5C0B15]'
                    }`}
                  >
                    {isSelected ? 'Formule sélectionnée' : 'Choisir cette formule'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Menu Filter Toolbar */}
        <div className="bg-white border border-[#D4AF37]/35 rounded-2xl p-5 sm:p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Segmented Tabs */}
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Catégories du menu">
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'Tous'}
                onClick={() => setActiveCategory('Tous')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === 'Tous'
                    ? 'bg-[#7A0F1D] text-[#F7F2E9]'
                    : 'text-[#614E48] hover:bg-[#F7F2E9] hover:text-[#221512]'
                }`}
              >
                Toute la carte
              </button>
              {MENU_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategory === category
                      ? 'bg-[#7A0F1D] text-[#F7F2E9]'
                      : 'text-[#614E48] hover:bg-[#F7F2E9] hover:text-[#221512]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Search & Signature Filter */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
              <div className="relative flex-1 sm:w-56">
                <Search className="w-4 h-4 text-[#614E48] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher un plat..."
                  aria-label="Rechercher un plat dans le menu"
                  className="w-full pl-9 pr-3 py-2 text-sm bg-[#F7F2E9]/70 border border-[#D4AF37]/40 rounded-lg text-[#221512] placeholder:text-[#614E48]/70 focus:outline-none focus:border-[#7A0F1D]"
                />
              </div>

              <button
                type="button"
                onClick={() => setOnlySignatures((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  onlySignatures
                    ? 'bg-[#3B5F3E] text-[#F7F2E9] border-[#3B5F3E]'
                    : 'bg-white text-[#221512] border-[#D4AF37]/50 hover:border-[#7A0F1D]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Plats signatures</span>
              </button>
            </div>
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white/70 border border-[#D4AF37]/30 rounded-2xl p-10 text-center">
            <p className="font-display text-2xl text-[#221512]">
              Aucun plat ne correspond à votre recherche
            </p>
            <p className="text-sm text-[#614E48] mt-1 mb-4">
              Réinitialisez les filtres pour découvrir l’ensemble de nos spécialités marocaines.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Tous');
                setSearchQuery('');
                setOnlySignatures(false);
              }}
              className="px-5 py-2 bg-[#7A0F1D] text-[#F7F2E9] text-sm font-medium rounded-lg hover:bg-[#5C0B15] transition-colors cursor-pointer"
            >
              Afficher toute la carte
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item: MenuItem) => {
              const isAdded = selectedDishes.includes(item.name);
              return (
                <article
                  key={item.id}
                  className="bg-white border border-[#D4AF37]/35 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row gap-5 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {item.image && (
                    <div className="sm:w-36 sm:h-36 w-full h-44 rounded-lg overflow-hidden shrink-0 border border-[#D4AF37]/30">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        fallbackTitle={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#614E48] mb-1.5">
                        <span className="text-[#7A0F1D] font-semibold uppercase tracking-wider">
                          {item.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.origin}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#3B5F3E] font-medium">{item.dietaryNote}</span>
                      </div>

                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-xl font-semibold text-[#221512] leading-snug">
                          {item.name}
                        </h3>
                        <span className="font-display text-xl font-semibold text-[#7A0F1D] tabular-nums shrink-0">
                          {item.pricePerGuest} €
                        </span>
                      </div>

                      <p
                        className="font-arabic text-base text-[#B69024] mt-0.5"
                        dir="rtl"
                        lang="ar"
                      >
                        {item.arabicName}
                      </p>

                      <p className="text-sm text-[#614E48] mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#D4AF37]/20 flex items-center justify-between gap-3">
                      <span className="text-xs text-[#614E48] tabular-nums">
                        Tarif indicatif par convive
                      </span>

                      <button
                        type="button"
                        onClick={() => onToggleDish(item.name)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isAdded
                            ? 'bg-[#3B5F3E] text-[#F7F2E9] hover:bg-[#2F4D32]'
                            : 'bg-[#F7F2E9] text-[#7A0F1D] border border-[#D4AF37]/60 hover:bg-[#EDE4D3]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Sélectionné</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Ajouter au devis</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Active Dish Selection Callout Bar */}
        {selectedDishes.length > 0 && (
          <div className="mt-8 bg-[#3B5F3E] text-[#F7F2E9] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#D4AF37]/40">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#D4AF37]">
                Votre sélection personnalisée
              </p>
              <p className="font-display text-xl font-medium mt-0.5 tabular-nums">
                {selectedDishes.length} {selectedDishes.length > 1 ? 'plats sélectionnés' : 'plat sélectionné'} pour votre réception
              </p>
            </div>
            <button
              type="button"
              onClick={onProceedToReservation}
              className="px-5 py-2.5 bg-[#D4AF37] text-[#221512] text-sm font-semibold rounded-lg hover:bg-[#c5a02c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Compléter ma réservation
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
