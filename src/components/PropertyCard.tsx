import { useState } from "react";
import { Heart, Star, Badge } from "lucide-react";
import { Property } from "@/data/mockProperties";
import { motion } from "framer-motion";

interface PropertyCardProps {
  property: Property;
  index: number;
  onClick: () => void;
}

export function PropertyCard({ property, index, onClick }: PropertyCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
        ease: [0.4, 0, 0.2, 1]
      }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative overflow-hidden rounded-2xl mb-3 aspect-[4/3] bg-muted">
        {/* Image with hover effect */}
        <div className="relative w-full h-full">
          <img
            src={property.images[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Image indicators */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-1.5">
            {property.images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImageIndex(idx);
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentImageIndex 
                    ? "bg-white w-2" 
                    : "bg-white/60 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        )}

        {/* Favorite button */}
        <button
          onClick={handleFavorite}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white hover:scale-110 transition-all duration-200"
        >
          <Heart
            className={`w-5 h-5 transition-all duration-200 ${
              isFavorited 
                ? "fill-primary text-primary scale-110" 
                : "text-foreground/70"
            }`}
          />
        </button>

        {/* Host badge */}
        {property.hostBadge && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-white rounded-full text-xs font-semibold shadow-sm flex items-center gap-1">
            {property.hostBadge === "Superhost" && (
              <>
                <Badge className="w-3 h-3 text-primary" />
                <span>Superhost</span>
              </>
            )}
            {property.hostBadge === "New" && <span>New</span>}
          </div>
        )}
      </div>

      {/* Card content */}
      <div className="space-y-1.5 px-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 
              className="font-bold text-foreground truncate group-hover:text-primary transition-colors"
              style={{ fontFamily: 'Fraunces, serif', fontSize: '18px' }}
            >
              {property.title}
            </h3>
            <p className="text-sm text-muted-foreground truncate">
              {property.location}
            </p>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-4 h-4 fill-current text-foreground" />
            <span className="text-sm font-semibold">{property.rating}</span>
            <span className="text-sm text-muted-foreground">({property.reviewCount})</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground">
          {property.guests} guests · {property.bedrooms} bedrooms · {property.beds} beds
        </p>

        <div className="flex items-baseline gap-1 pt-1">
          <span className="text-lg font-bold text-foreground">
            ${property.pricePerNight}
          </span>
          <span className="text-sm text-muted-foreground">night</span>
        </div>
      </div>
    </motion.div>
  );
}
