import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryPhoto } from '../data/cateringData';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  selectedDishes: string[];
  onAddFromGallery: (dishTitle: string) => void;
}

type GalleryFilter = 'Tout voir' | GalleryPhoto['category'];

export const GallerySection: React.FC<GallerySectionProps> = ({
  selectedDishes,
  onAddFromGallery,
}) => {
  const [filter, setFilter] = useState<GalleryFilter>('Tout voir');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos =
    filter === 'Tout voir'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, visiblePhotos.length]);

  const categories: GalleryFilter[] = [
    'Tout voir',
    'Banquets',
    'Plats Signatures',
    'Pâtisseries & Thé',
  ];

  return (
    <section id="galerie" className="bg-[#EDE4D3]/60 py-16 lg:py-24 border-y border-[#D4AF37]/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-[#7A0F1D] font-semibold mb-2">
              <span>Galerie Culinaire</span>
              <span aria-hidden="true">·</span>
              <span className="font-arabic text-base normal-case tracking-normal text-[#B69024]" dir="rtl" lang="ar">
                معرض الأطباق
              </span>
            </div>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#221512]"
              style={{ textWrap: 'balance' }}
            >
              Nos plats traditionnels en images
            </h2>
          </div>

          {/* Interactive Gallery Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-white/80 p-1 rounded-xl border border-[#D4AF37]/35">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setActiveIndex(null);
                }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === cat
                    ? 'bg-[#7A0F1D] text-[#F7F2E9]'
                    : 'text-[#614E48] hover:text-[#221512]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((photo, index) => {
            const isHeroSpan = index === 0 && filter === 'Tout voir';
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group relative overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#221512] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A0F1D] ${
                  isHeroSpan ? 'sm:col-span-2 aspect-[16/10] sm:aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.title}
                  fallbackTitle={photo.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#221512]/90 via-[#221512]/30 to-transparent" />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#221512]/60 text-[#F7F2E9] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-[#D4AF37]/50">
                  <ZoomIn className="w-4 h-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs text-[#D4AF37] mb-1">
                    <span>{photo.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{photo.origin}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F7F2E9] leading-snug">
                    {photo.title}
                  </h3>
                  <p className="font-arabic text-base text-[#D4AF37]/90 mt-0.5" dir="rtl" lang="ar">
                    {photo.arabicTitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#221512]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#F7F2E9] rounded-2xl overflow-hidden border border-[#D4AF37] shadow-2xl grid grid-cols-1 lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Fermer l’aperçu"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#221512]/75 text-[#F7F2E9] flex items-center justify-center hover:bg-[#7A0F1D] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="lg:col-span-7 relative bg-[#221512] aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.title}
                fallbackTitle={activePhoto.title}
                className="w-full h-full object-cover"
              />

              {visiblePhotos.length > 1 && (
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between pointer-events-none">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
                      )
                    }
                    aria-label="Photo précédente"
                    className="pointer-events-auto w-10 h-10 rounded-full bg-[#221512]/75 text-[#F7F2E9] flex items-center justify-center hover:bg-[#7A0F1D] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % visiblePhotos.length,
                      )
                    }
                    aria-label="Photo suivante"
                    className="pointer-events-auto w-10 h-10 rounded-full bg-[#221512]/75 text-[#F7F2E9] flex items-center justify-center hover:bg-[#7A0F1D] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#7A0F1D] font-semibold uppercase tracking-wider mb-2">
                  <span>{activePhoto.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activePhoto.origin}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#221512] leading-tight">
                  {activePhoto.title}
                </h3>
                <p className="font-arabic text-xl text-[#B69024] mt-1" dir="rtl" lang="ar">
                  {activePhoto.arabicTitle}
                </p>

                <p className="text-sm text-[#614E48] leading-relaxed mt-4">
                  {activePhoto.caption}
                </p>

                <div className="mt-5 pt-4 border-t border-[#D4AF37]/30">
                  <p className="text-xs uppercase tracking-wider text-[#3B5F3E] font-semibold">
                    Ingrédients &amp; Savoir-faire
                  </p>
                  <p className="text-sm text-[#221512] mt-1">{activePhoto.ingredients}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#D4AF37]/30 flex items-center justify-between gap-3">
                <span className="text-xs text-[#614E48] tabular-nums">
                  {activeIndex !== null ? activeIndex + 1 : 1} / {visiblePhotos.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onAddFromGallery(activePhoto.title);
                    setActiveIndex(null);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#7A0F1D] text-[#F7F2E9] text-sm font-medium rounded-lg hover:bg-[#5C0B15] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>
                    {selectedDishes.includes(activePhoto.title)
                      ? 'Déjà dans votre devis'
                      : 'Ajouter au devis'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
