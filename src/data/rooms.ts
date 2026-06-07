// List of Rooms

export interface Room {
  name: string;
  size: string;
  view: string;
  price: string;
  description: string;
  image: string;
}

export const featuredRooms: Room[] = [
  {
    name: "The Grand Suite",
    size: "240 m²",
    view: "Ocean & Sunset View",
    price: "$2,450",
    description: "Our largest space, featuring a private dining table, master lounge room and custom marble baths looking right out onto the water.",
    image: "https://images.unsplash.com/photo-1757524619631-ab883c3a7de5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    name: "The Horizon Suite",
    size: "185 m²",
    view: "Sunset View",
    price: "$1,800",
    description: "A beautiful top-floor escape layout complete with a personal open-air balcony space and a glass-enclosed rain shower.",
    image: "https://images.unsplash.com/photo-1757524579381-4f0543ef0d63?q=80&w=2038&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];