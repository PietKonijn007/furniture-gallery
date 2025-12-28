"use client";

import { useState } from "react";
import FurnitureCard from "./FurnitureCard";
import MultilingualLightbox from "./MultilingualLightbox";
import { FurnitureItem, getCategories, filterByCategory } from "@/lib/furniture-data";
import { useLanguage } from "@/contexts/LanguageContext";

interface FurnitureGalleryProps {
  items: FurnitureItem[];
}

export default function FurnitureGallery({ items }: FurnitureGalleryProps) {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const allText = t("All", "Alles", "Tous");
  const categories = [allText, ...getCategories()];
  const filteredItems = filterByCategory(selectedCategory === allText ? null : selectedCategory);

  const handleCardClick = (index: number) => {
    setSelectedIndex(index);
    setLightboxOpen(true);
  };

  const handlePrevious = () => {
    if (selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  const handleNext = () => {
    if (selectedIndex < filteredItems.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    }
  };

  return (
    <div className="w-full">
      {/* Decorative header ornament */}
      <div className="flex justify-center mb-8">
        <div className="w-48 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
      </div>

      {/* Category Filter with Louis XVI styling */}
      <div className="mb-12 flex flex-wrap gap-4 justify-center">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-8 py-3 font-serif tracking-wider text-sm transition-all duration-300 border-2 ${
              selectedCategory === category
                ? "bg-[#d4af37] text-white border-[#d4af37] shadow-lg"
                : "bg-[#faf8f5] text-[#5a4a3a] border-[#d4af37]/30 hover:border-[#d4af37] hover:bg-[#f5f1e8]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Items Count with decorative elements */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-4">
          <div className="w-12 h-px bg-[#d4af37]/50"></div>
          <p className="text-sm text-[#8b7355] font-serif italic tracking-wide">
            {filteredItems.length} {filteredItems.length === 1 
              ? t("Piece", "Stuk", "Pièce")
              : t("Pieces", "Stuks", "Pièces")
            }
          </p>
          <div className="w-12 h-px bg-[#d4af37]/50"></div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {filteredItems.map((item, index) => (
          <FurnitureCard
            key={item.id}
            item={item}
            onClick={() => handleCardClick(index)}
          />
        ))}
      </div>

      {/* Bottom decorative ornament */}
      <div className="flex justify-center mt-12">
        <div className="w-48 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
      </div>

      {/* Multilingual Lightbox for high-resolution images */}
      <MultilingualLightbox
        items={filteredItems}
        selectedIndex={selectedIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
    </div>
  );
}
