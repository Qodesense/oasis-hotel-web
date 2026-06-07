// List of Amenities

export interface Amenity {
  name: string;
  description: string;
  image: string;
  gridClass: string;
}

export const amenitiesData: Amenity[] = [
  {
    name: "The Infinity Pool",
    description: "A seamless edge blending directly into the ocean horizon, featuring heated salt waters and private poolside cabanas.",
    image: "https://images.unsplash.com/photo-1623718649591-311775a30c43?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gridClass: "md:col-span-2 md:row-span-2"
  },
  {
    name: "Solarium Wellness Spa",
    description: "Therapeutic hot stone massage treatments, cedarwood saunas and mindfulness sound baths.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    gridClass: "md:col-span-1 md:row-span-1"
  },
  {
    name: "Ember Fine Dining",
    description: "An open-fire kitchen concept showcasing locally caught coastal seafood paired with rare vintages.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    gridClass: "md:col-span-1 md:row-span-2"
  },
  {
    name: "Private Beach Club",
    description: "Secluded pristine white sand access with full lounge concierge service and evening bonfire gatherings.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    gridClass: "md:col-span-2 md:row-span-1"
  }
];