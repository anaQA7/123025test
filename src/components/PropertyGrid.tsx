import { Property } from "@/data/mockProperties";
import { PropertyCard } from "./PropertyCard";

interface PropertyGridProps {
  properties: Property[];
  onPropertyClick: (property: Property) => void;
}

export function PropertyGrid({ properties, onPropertyClick }: PropertyGridProps) {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {properties.map((property, index) => (
          <PropertyCard
            key={property.id}
            property={property}
            index={index}
            onClick={() => onPropertyClick(property)}
          />
        ))}
      </div>

      {properties.length === 0 && (
        <div className="text-center py-20">
          <h2 
            className="text-3xl font-bold text-foreground mb-3"
            style={{ fontFamily: 'Fraunces, serif' }}
          >
            No properties found
          </h2>
          <p className="text-muted-foreground">
            Try adjusting your filters to see more results
          </p>
        </div>
      )}
    </div>
  );
}
