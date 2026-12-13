/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from './firebase';
import { type CateringFormula } from './data/cateringData';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HeritageSection } from './components/HeritageSection';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { ReservationSection } from './components/ReservationSection';
import { BookingsModal } from './components/BookingsModal';
import { Footer } from './components/Footer';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [selectedFormulaId, setSelectedFormulaId] = useState<string>('formule-fassi');
  const [selectedDishes, setSelectedDishes] = useState<string[]>([]);
  const [isBookingsOpen, setIsBookingsOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const handleSelectFormula = (formula: CateringFormula) => {
    setSelectedFormulaId(formula.id);
    scrollToSection('reservation');
  };

  const handleToggleDish = (dishName: string) => {
    setSelectedDishes((prev) => {
      if (prev.includes(dishName)) {
        return prev.filter((item) => item !== dishName);
      }
      if (prev.length >= 15) return prev;
      return [...prev, dishName];
    });
  };

  const handleAddFromGallery = (dishTitle: string) => {
    setSelectedDishes((prev) => {
      if (prev.includes(dishTitle) || prev.length >= 15) return prev;
      return [...prev, dishTitle];
    });
    scrollToSection('reservation');
  };

  const handleRemoveDish = (dishName: string) => {
    setSelectedDishes((prev) => prev.filter((item) => item !== dishName));
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#F7F2E9] text-[#221512]">
        <Navbar
          onOpenBookingsModal={() => setIsBookingsOpen(true)}
          onJumpToReservation={() => scrollToSection('reservation')}
        />

        <main className="flex-1">
          <HeroSection onJumpToReservation={() => scrollToSection('reservation')} />
          <HeritageSection />
          <MenuSection
            selectedFormulaId={selectedFormulaId}
            selectedDishes={selectedDishes}
            onSelectFormula={handleSelectFormula}
            onToggleDish={handleToggleDish}
            onProceedToReservation={() => scrollToSection('reservation')}
          />
          <GallerySection
            selectedDishes={selectedDishes}
            onAddFromGallery={handleAddFromGallery}
          />
          <ReservationSection
            user={user}
            selectedFormulaId={selectedFormulaId}
            selectedDishes={selectedDishes}
            onChangeFormulaId={setSelectedFormulaId}
            onRemoveDish={handleRemoveDish}
            onOpenBookingsModal={() => setIsBookingsOpen(true)}
          />
        </main>

        <Footer onOpenBookingsModal={() => setIsBookingsOpen(true)} />

        <BookingsModal
          isOpen={isBookingsOpen}
          authReady={authReady}
          user={user}
          onClose={() => setIsBookingsOpen(false)}
        />
      </div>
    </ErrorBoundary>
  );
}
