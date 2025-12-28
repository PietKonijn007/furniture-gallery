"use client";

import Image from "next/image";
import { FurnitureItem, getGoogleDriveImageUrl } from "@/lib/furniture-data";
import { useLanguage } from "@/contexts/LanguageContext";

interface FurnitureCardProps {
  item: FurnitureItem;
  onClick: () => void;
}

export default function FurnitureCard({ item, onClick }: FurnitureCardProps) {
  const { language } = useLanguage();
  const imageUrl = getGoogleDriveImageUrl(item.googleDriveId, true);

  const getDescription = () => {
    if (language === "nl") return item.descriptionDutch;
    if (language === "fr") return item.descriptionFrench;
    return item.description;
  };

  const getTitle = () => {
    if (language === "nl") return item.titleDutch;
    if (language === "fr") return item.titleFrench;
    return item.title;
  };

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-[#faf8f5] rounded-sm overflow-hidden transition-all duration-500 hover:shadow-2xl border-2 border-[#d4af37]/20 hover:border-[#d4af37]/50"
    >
      <div className="relative h-72 bg-gradient-to-b from-[#f5f1e8] to-[#faf8f5] overflow-hidden">
        <div className="absolute inset-0 border-4 border-[#d4af37]/10 m-2"></div>
        <Image
          src={imageUrl}
          alt={item.title}
          fill
          className="object-cover transition-all duration-700 group-hover:scale-105 p-3"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <div className="p-6 border-t border-[#d4af37]/20">
        <div className="text-center mb-3">
          <h3 className="text-xl font-serif text-[#2c2416] group-hover:text-[#d4af37] transition-colors duration-300 tracking-wide">
            {getTitle()}
          </h3>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-2"></div>
        </div>
        <p className="text-xs text-[#8b7355] mb-3 uppercase tracking-widest text-center font-light">
          {item.category}
        </p>
        <p className="text-sm text-[#5a4a3a] leading-relaxed text-center font-light">
          {getDescription()}
        </p>
        <div className="mt-5 text-center">
          <span className="text-xs text-[#d4af37] group-hover:text-[#b8941f] font-serif italic tracking-wide">
            View Details
          </span>
        </div>
      </div>
    </div>
  );
}
