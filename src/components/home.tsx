import { useState, useEffect } from "react";
import { SearchBar, SearchFilters } from "./SearchBar";
import { FilterToolbar } from "./FilterToolbar";
import { PropertyGrid } from "./PropertyGrid";
import { PropertyPreviewModal } from "./PropertyPreviewModal";
import { MapToggle } from "./MapToggle";
import { mockProperties, Property } from "@/data/mockProperties";
import { motion, AnimatePresence } from "framer-motion";

function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(mockProperties);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMapView, setIsMapView] = useState(false);
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    location: "",
    dateRange: undefined,
    guests: 1,
  });

  // Filter properties based on category and search filters
  useEffect(() => {
    let filtered = mockProperties;

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((property) =>
        property.category.some((cat) => 
          cat.toLowerCase().includes(selectedCategory.toLowerCase().replace("-", " "))
        )
      );
    }

    // Filter by location
    if (searchFilters.location) {
      filtered = filtered.filter((property) =>
        property.location.toLowerCase().includes(searchFilters.location.toLowerCase())
      );
    }

    // Filter by guests
    if (searchFilters.guests) {
      filtered = filtered.filter((property) => property.guests >= searchFilters.guests);
    }

    setFilteredProperties(filtered);
  }, [selectedCategory, searchFilters]);

  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProperty(null), 300);
  };

  const handleSearch = (filters: SearchFilters) => {
    setSearchFilters(filters);
  };

  return (
    <div className="min-h-screen bg-background noise-texture">
      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        <SearchBar onSearch={handleSearch} />
      </motion.div>

      {/* Filter Toolbar */}
      <FilterToolbar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Property Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory + searchFilters.location}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <PropertyGrid
            properties={filteredProperties}
            onPropertyClick={handlePropertyClick}
          />
        </motion.div>
      </AnimatePresence>

      {/* Map Toggle */}
      <MapToggle onToggle={() => setIsMapView(!isMapView)} isMapView={isMapView} />

      {/* Property Preview Modal */}
      <PropertyPreviewModal
        property={selectedProperty}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default Home
