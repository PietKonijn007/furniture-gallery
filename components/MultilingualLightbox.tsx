"use client";

import { FurnitureItem, getGoogleDriveImageUrl } from "@/lib/furniture-data";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface MultilingualLightboxProps {
  items: FurnitureItem[];
  selectedIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export default function MultilingualLightbox({
  items,
  selectedIndex,
  isOpen,
  onClose,
  onPrevious,
  onNext,
}: MultilingualLightboxProps) {
  if (!isOpen || !items[selectedIndex]) return null;

  const item = items[selectedIndex];
  const imageUrl = getGoogleDriveImageUrl(item.googleDriveId);

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-[#d4af37] transition-colors z-10"
      >
        <X size={32} />
      </button>

      {/* Navigation Buttons */}
      {selectedIndex > 0 && (
        <button
          onClick={onPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-[#d4af37] transition-colors z-10"
        >
          <ChevronLeft size={48} />
        </button>
      )}
      
      {selectedIndex < items.length - 1 && (
        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-[#d4af37] transition-colors z-10"
        >
          <ChevronRight size={48} />
        </button>
      )}

      {/* Content Container */}
      <div className="w-full max-w-7xl mx-auto flex flex-col h-full max-h-[90vh]">
        {/* Titles in 3 languages at the top */}
        <div className="bg-[#faf8f5] p-6 rounded-t-lg mb-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-[#8b7355] uppercase tracking-widest mb-1 font-light">English</p>
              <h3 className="text-lg font-serif text-[#2c2416]">{item.title}</h3>
            </div>
            <div>
              <p className="text-xs text-[#8b7355] uppercase tracking-widest mb-1 font-light">Nederlands</p>
              <h3 className="text-lg font-serif text-[#2c2416]">{item.titleDutch}</h3>
            </div>
            <div>
              <p className="text-xs text-[#8b7355] uppercase tracking-widest mb-1 font-light">Français</p>
              <h3 className="text-lg font-serif text-[#2c2416]">{item.titleFrench}</h3>
            </div>
          </div>
        </div>

        {/* Main content area */}
        <div className="flex-1 flex gap-4 overflow-hidden">
          {/* Image on the left */}
          <div className="flex-1 relative bg-[#faf8f5] rounded-lg overflow-hidden">
            <Image
              src={imageUrl}
              alt={item.title}
              fill
              className="object-contain p-4"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
          </div>

          {/* Descriptions in 3 languages on the right */}
          <div className="w-full md:w-96 bg-[#faf8f5] rounded-lg p-6 overflow-y-auto">
            <div className="space-y-6">
              {/* English Description */}
              <div>
                <h4 className="text-sm font-serif text-[#d4af37] uppercase tracking-widest mb-2">
                  English
                </h4>
                <p className="text-sm text-[#5a4a3a] leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>

              {/* Dutch Description */}
              <div>
                <h4 className="text-sm font-serif text-[#d4af37] uppercase tracking-widest mb-2">
                  Nederlands
                </h4>
                <p className="text-sm text-[#5a4a3a] leading-relaxed">
                  {item.descriptionDutch}
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>

              {/* French Description */}
              <div>
                <h4 className="text-sm font-serif text-[#d4af37] uppercase tracking-widest mb-2">
                  Français
                </h4>
                <p className="text-sm text-[#5a4a3a] leading-relaxed">
                  {item.descriptionFrench}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Counter at bottom */}
        <div className="text-center mt-4 text-white/70 text-sm font-serif">
          {selectedIndex + 1} / {items.length}
        </div>
      </div>
    </div>
  );
}
