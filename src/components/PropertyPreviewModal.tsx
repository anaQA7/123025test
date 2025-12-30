import { useState } from "react";
import { Property } from "@/data/mockProperties";
import { X, ChevronLeft, ChevronRight, Star, Users, Home as HomeIcon, Bath, Wifi, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { motion, AnimatePresence } from "framer-motion";

interface PropertyPreviewModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export function PropertyPreviewModal({ property, isOpen, onClose }: PropertyPreviewModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);

  if (!property) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white hover:bg-muted transition-colors shadow-lg"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Image carousel */}
          <div className="relative h-[400px] bg-muted">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImageIndex}
                src={property.images[currentImageIndex]}
                alt={property.title}
                className="w-full h-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </AnimatePresence>

            {/* Navigation buttons */}
            {property.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white hover:bg-muted transition-all shadow-lg hover:scale-110"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white hover:bg-muted transition-all shadow-lg hover:scale-110"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Image counter */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/70 text-white text-sm rounded-full backdrop-blur-sm">
                  {currentImageIndex + 1} / {property.images.length}
                </div>
              </>
            )}

            {/* Favorite button */}
            <button
              onClick={() => setIsFavorited(!isFavorited)}
              className="absolute top-4 left-4 p-2 rounded-full bg-white hover:bg-muted transition-all shadow-lg hover:scale-110"
            >
              <Heart
                className={`w-5 h-5 transition-all ${
                  isFavorited ? "fill-primary text-primary" : "text-foreground/70"
                }`}
              />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-2">
                <h2 
                  className="text-3xl font-bold text-foreground"
                  style={{ fontFamily: 'Fraunces, serif' }}
                >
                  {property.title}
                </h2>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="font-bold">{property.rating}</span>
                  <span className="text-muted-foreground">({property.reviewCount} reviews)</span>
                </div>
              </div>
              <p className="text-muted-foreground">{property.location}</p>
            </div>

            {/* Host info */}
            <div className="flex items-center gap-3 pb-6 border-b">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
                {property.hostName.charAt(0)}
              </div>
              <div>
                <p className="font-semibold">Hosted by {property.hostName}</p>
                {property.hostBadge === "Superhost" && (
                  <p className="text-sm text-muted-foreground">⭐ Superhost</p>
                )}
              </div>
            </div>

            {/* Property details */}
            <div className="grid grid-cols-4 gap-4 pb-6 border-b">
              <div className="flex flex-col items-center p-4 bg-muted/50 rounded-xl">
                <Users className="w-6 h-6 text-primary mb-2" />
                <span className="text-sm font-semibold">{property.guests} guests</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-muted/50 rounded-xl">
                <HomeIcon className="w-6 h-6 text-primary mb-2" />
                <span className="text-sm font-semibold">{property.bedrooms} bedrooms</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-muted/50 rounded-xl">
                <HomeIcon className="w-6 h-6 text-primary mb-2" />
                <span className="text-sm font-semibold">{property.beds} beds</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-muted/50 rounded-xl">
                <Bath className="w-6 h-6 text-primary mb-2" />
                <span className="text-sm font-semibold">{property.baths} baths</span>
              </div>
            </div>

            {/* Description */}
            <div className="pb-6 border-b">
              <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Fraunces, serif' }}>
                About this place
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="pb-6 border-b">
              <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Fraunces, serif' }}>
                What this place offers
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {property.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Wifi className="w-5 h-5 text-muted-foreground" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking section */}
            <div className="flex items-center justify-between p-6 bg-muted/30 rounded-2xl">
              <div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-3xl font-bold">${property.pricePerNight}</span>
                  <span className="text-muted-foreground">night</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  <Star className="w-4 h-4 inline fill-current" /> {property.rating} · {property.reviewCount} reviews
                </p>
              </div>
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Reserve
              </Button>
            </div>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
