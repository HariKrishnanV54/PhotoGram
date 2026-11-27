import { createSlice } from "@reduxjs/toolkit";

const initialImages = [
  {
    id: 1,
    title: "Obsidian GT3",
    photographer: "Hari Krishnan",
    location: "Kochi",
    category: "Automotive",
    price4K: 1200,
    resolution: "6000 × 4000 px",
    image: "https://i.pinimg.com/1200x/82/bd/8c/82bd8c580d65d10a4ee7e5d9ea5649f0.jpg",
    description: "High-contrast trackside capture in low ambient light with sharp aerodynamic lines."
  },
  {
    id: 2,
    title: "Monsoon Mist",
    photographer: "Aarav Menon",
    location: "Wayanad",
    category: "Nature",
    price4K: 950,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    description: "Early morning valley fog drifting over lush Western Ghats ridges."
  },
  {
    id: 3,
    title: "Chiaroscuro Noir",
    photographer: "Elena Vance",
    location: "Studio Noir",
    category: "Portraits",
    price4K: 1500,
    resolution: "5472 × 3648 px",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    description: "Editorial low-key studio portrait emphasizing dramatic shadow falloff."
  },
  {
    id: 4,
    title: "Brutalist Geometry",
    photographer: "Kiran Das",
    location: "Bengaluru",
    category: "Minimalist",
    price4K: 850,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    description: "Clean architectural lines and soft daylight shadows on raw concrete."
  },
  {
    id: 5,
    title: "Harbor Dawn",
    photographer: "Nikhil Varma",
    location: "Fort Kochi",
    category: "Nature",
    price4K: 1100,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    description: "Calm coastal horizon at first light with warm golden reflections."
  },
  {
    id: 6,
    title: "Alpine Ridge",
    photographer: "Meera Nair",
    location: "Munnar",
    category: "Nature",
    price4K: 1350,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    description: "Crisp high-altitude mountain peaks piercing through thin morning clouds."
  },
  {
    id: 7,
    title: "Midnight Apex",
    photographer: "Rohan Shenoy",
    location: "Chennai",
    category: "Automotive",
    price4K: 1400,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    description: "Rear three-quarter angle of a matte black sports coupe under street lamps."
  },
  {
    id: 8,
    title: "Neon Rain",
    photographer: "Devika Pillai",
    location: "Mumbai",
    category: "Portraits",
    price4K: 1250,
    resolution: "5472 × 3648 px",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
    description: "Candid night portrait lit by wet pavement reflections and city neon."
  },
  {
    id: 9,
    title: "Silent Dune",
    photographer: "Arjun Kurup",
    location: "Jaisalmer",
    category: "Minimalist",
    price4K: 900,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=80",
    description: "Wind-sculpted desert ridge dividing warm sunlight and deep shadow."
  },
  {
    id: 10,
    title: "Turbo Heritage",
    photographer: "Hari Krishnan",
    location: "Coimbatore",
    category: "Automotive",
    price4K: 1300,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=800&q=80",
    description: "Classic European grand tourer captured on a misty hill climb."
  },
  {
    id: 11,
    title: "Emerald Canopy",
    photographer: "Sneha Thomas",
    location: "Silent Valley",
    category: "Nature",
    price4K: 1050,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
    description: "Sunbeams cutting through dense rainforest foliage after afternoon rain."
  },
  {
    id: 12,
    title: "Monochrome Gaze",
    photographer: "Vikramaditya Rao",
    location: "Delhi",
    category: "Portraits",
    price4K: 1150,
    resolution: "5472 × 3648 px",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    description: "Sharp black-and-white character portrait shot on an 85mm prime lens."
  },
  {
    id: 13,
    title: "Nordic Stairwell",
    photographer: "Kiran Das",
    location: "Hyderabad",
    category: "Minimalist",
    price4K: 800,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=800&q=80",
    description: "Spiral geometry and monochrome light gradient in a modern gallery."
  },
  {
    id: 14,
    title: "Carbon Drift",
    photographer: "Rohan Shenoy",
    location: "Buddh Circuit",
    category: "Automotive",
    price4K: 1450,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=800&q=80",
    description: "Rolling motion blur shot highlighting carbon fiber bodywork."
  },
  {
    id: 15,
    title: "Glacial Mirror",
    photographer: "Meera Nair",
    location: "Ladakh",
    category: "Nature",
    price4K: 1600,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
    description: "Still mountain lake reflecting snow-dusted peaks at twilight."
  },
  {
    id: 16,
    title: "Golden Hour Muse",
    photographer: "Elena Vance",
    location: "Goa",
    category: "Portraits",
    price4K: 1300,
    resolution: "5472 × 3648 px",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
    description: "Warm sunset rim light in an outdoor editorial fashion frame."
  },
  {
    id: 17,
    title: "Pastel Facade",
    photographer: "Ananya Iyer",
    location: "Puducherry",
    category: "Minimalist",
    price4K: 850,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80",
    description: "Minimalist window symmetry against a clean pastel stucco wall."
  },
  {
    id: 18,
    title: "Silver Arrow",
    photographer: "Hari Krishnan",
    location: "Kochi",
    category: "Automotive",
    price4K: 1250,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80",
    description: "Sleek metallic silhouette photographed at dusk on an empty overpass."
  },
  {
    id: 19,
    title: "Basalt Coast",
    photographer: "Nikhil Varma",
    location: "Varkala",
    category: "Nature",
    price4K: 1150,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?auto=format&fit=crop&w=800&q=80",
    description: "Long-exposure ocean waves crashing against dark coastal cliffs."
  },
  {
    id: 20,
    title: "Shadow Line",
    photographer: "Arjun Kurup",
    location: "Jaipur",
    category: "Minimalist",
    price4K: 950,
    resolution: "6000 × 4000 px",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    description: "High-angle architectural glass grid fading into crisp sky reflections."
  }
];

const ImgSlice = createSlice({
  name: "images",
  initialState: {
    allImages: initialImages,
    filteredImages: initialImages,
    selectedCategory: "All",
    searchQuery: ""
  },
  reducers: {
    filterByCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.filteredImages = state.allImages.filter((item) => {
        const matchesCat =
          action.payload === "All" || item.category === action.payload;
        const matchesSearch =
          item.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
          item.photographer.toLowerCase().includes(state.searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
      });
    },
    searchImages: (state, action) => {
      state.searchQuery = action.payload;
      state.filteredImages = state.allImages.filter((item) => {
        const matchesCat =
          state.selectedCategory === "All" ||
          item.category === state.selectedCategory;
        const matchesSearch =
          item.title.toLowerCase().includes(action.payload.toLowerCase()) ||
          item.photographer.toLowerCase().includes(action.payload.toLowerCase());
        return matchesCat && matchesSearch;
      });
    },
    addImage: (state, action) => {
      const newImage = {
        id: Date.now(),
        resolution: "6000 × 4000 px",
        photographer: "Hari Krishnan",
        location: "Kochi",
        ...action.payload
      };
      state.allImages.unshift(newImage);
      state.filteredImages = state.allImages;
    },
    deleteImage: (state, action) => {
      state.allImages = state.allImages.filter(
        (item) => item.id !== action.payload
      );
      state.filteredImages = state.filteredImages.filter(
        (item) => item.id !== action.payload
      );
    }
  }
});

export const { filterByCategory, searchImages, addImage, deleteImage } =
  ImgSlice.actions;
export default ImgSlice.reducer;