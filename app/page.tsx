"use client";

import FurnitureGallery from "@/components/FurnitureGallery";
import LanguageToggle from "@/components/LanguageToggle";
import { furnitureItems } from "@/lib/furniture-data";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { t } = useLanguage();
  
  return (
    <main className="min-h-screen bg-[#f5f1e8]">
      {/* Ornamental Top Border */}
      <div className="h-2 bg-gradient-to-r from-[#d4af37]/20 via-[#d4af37] to-[#d4af37]/20"></div>
      
      {/* Header with Louis XVI styling */}
      <header className="bg-gradient-to-b from-[#faf8f5] to-[#f5f1e8] border-b-2 border-[#d4af37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Language Toggle in top right */}
          <div className="flex justify-end mb-6">
            <LanguageToggle />
          </div>
          
          <div className="text-center">
            {/* Decorative top ornament */}
            <div className="flex justify-center mb-6">
              <svg className="w-24 h-12 text-[#d4af37]" viewBox="0 0 100 50" fill="currentColor">
                <path d="M50 10 L55 20 L50 30 L45 20 Z M30 15 L35 25 L30 35 L25 25 Z M70 15 L75 25 L70 35 L65 25 Z" />
                <circle cx="50" cy="20" r="3" />
                <circle cx="30" cy="25" r="2" />
                <circle cx="70" cy="25" r="2" />
              </svg>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-serif text-[#2c2416] mb-4 tracking-wide">
              {t("Furniture Collection", "Meubel Collectie", "Collection de Meubles")}
            </h1>
            
            <div className="flex justify-center items-center gap-4 mb-4">
              <div className="w-24 h-px bg-[#d4af37]"></div>
              <div className="w-2 h-2 rotate-45 bg-[#d4af37]"></div>
              <div className="w-24 h-px bg-[#d4af37]"></div>
            </div>
            
            <p className="text-lg text-[#5a4a3a] font-serif italic max-w-2xl mx-auto leading-relaxed">
              {t(
                "A refined selection of exceptional furniture",
                "Een verfijnde selectie van uitzonderlijke meubels",
                "Une sélection raffinée de meubles d'exception"
              )}
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <FurnitureGallery items={furnitureItems} />
      </div>

      {/* Footer with elegant styling */}
      <footer className="bg-gradient-to-b from-[#f5f1e8] to-[#faf8f5] border-t-2 border-[#d4af37]/30 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            {/* Decorative ornament */}
            <div className="flex justify-center mb-6">
              <div className="w-32 h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
            </div>
            
            <p className="text-[#5a4a3a] font-serif mb-3 text-lg">
              {t("For any information", "Voor meer informatie", "Pour toute information")}
            </p>
            <p className="text-sm text-[#8b7355] font-light tracking-wide">
              {t(
                "Contact us to discover our exceptional pieces",
                "Neem contact met ons op om onze uitzonderlijke stukken te ontdekken",
                "Contactez-nous pour découvrir nos pièces d'exception"
              )}
            </p>
            
            <div className="flex justify-center mt-6">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Ornamental Bottom Border */}
      <div className="h-2 bg-gradient-to-r from-[#d4af37]/20 via-[#d4af37] to-[#d4af37]/20"></div>
    </main>
  );
}
