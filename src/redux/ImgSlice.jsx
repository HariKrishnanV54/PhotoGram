import { createSlice } from "@reduxjs/toolkit";

const initialImages = [
  // Automotive
  {
    id: 1,
    title: "Obsidian GT3",
    photographer: "Hari Krishnan",
    location: "Kochi",
    category: "Automotive",
    price4K: 1200,
    resolution: "6000 × 4000 px",
    image: "https://i.pinimg.com/1200x/4c/cb/64/4ccb649f0c4929d0a0eda00badfb479c.jpg",
    description: "High-contrast trackside capture in low ambient light with sharp aerodynamic lines."
  },
  {
    id: 2,
    title: "Midnight Apex",
    photographer: "Rohan Shenoy",
    location: "Chennai",
    category: "Automotive",
    price4K: 1400,
    resolution: "6000 × 4000 px",
    image: "https://i.pinimg.com/1200x/f5/1f/2d/f51f2d2bf37ca6455dc3db8fa6fcd28d.jpg",
    description: "Rear three-quarter angle of a matte black sports coupe under street lamps."
  },
  {
    id: 3,
    title: "Turbo Heritage",
    photographer: "Hari Krishnan",
    location: "Coimbatore",
    category: "Automotive",
    price4K: 1300,
    resolution: "6000 × 4000 px",
    image: "https://i.pinimg.com/736x/96/16/6d/96166dc527781eb7c9f8608056227e5a.jpg",
    description: "Classic European grand tourer captured on a misty hill climb."
  },
  {
    id: 4,
    title: "Carbon Drift",
    photographer: "Rohan Shenoy",
    location: "Buddh Circuit",
    category: "Automotive",
    price4K: 1450,
    resolution: "6000 × 4000 px",
    image: "https://i.pinimg.com/736x/20/1a/c3/201ac34f5ce4d9b847ee74a45671fb7c.jpg",
    description: "Rolling motion blur shot highlighting carbon fiber bodywork."
  },

  // Minimalist
  {
    id: 5,
    title: "Brutalist Geometry",
    photographer: "Kiran Das",
    location: "Bengaluru",
    category: "Minimalist",
    price4K: 850,
    resolution: "6000 × 4000 px",
    image: "https://i.pinimg.com/1200x/82/bd/8c/82bd8c580d65d10a4ee7e5d9ea5649f0.jpg",
    description: "Clean architectural lines and soft daylight shadows on raw concrete."
  },
  {
    id: 6,
    title: "Silent Dune",
    photographer: "Arjun Kurup",
    location: "Jaisalmer",
    category: "Minimalist",
    price4K: 900,
    resolution: "6000 × 4000 px",
    image: "https://i.pinimg.com/736x/23/9c/82/239c821659ea5c68b03981d2f5266028.jpg",
    description: "Wind-sculpted desert ridge dividing warm sunlight and deep shadow."
  },
  {
    id: 7,
    title: "Nordic Stairwell",
    photographer: "Kiran Das",
    location: "Hyderabad",
    category: "Minimalist",
    price4K: 800,
    resolution: "6000 × 4000 px",
    image: "https://i.pinimg.com/736x/a7/62/35/a76235251c6b33e8d39ec63444f19653.jpg",
    description: "Spiral geometry and monochrome light gradient in a modern gallery."
  },
  {
    id: 8,
    title: "Pastel Facade",
    photographer: "Ananya Iyer",
    location: "Puducherry",
    category: "Minimalist",
    price4K: 850,
    resolution: "6000 × 4000 px",
    image: "https://i.pinimg.com/736x/cf/4c/65/cf4c6533cf5c9e59fbc6b40532a50444.jpg",
    description: "Minimalist window symmetry against a clean pastel stucco wall."
  },

  // Portraits
  {
    id: 9,
    title: "Chiaroscuro Noir",
    photographer: "Elena Vance",
    location: "Studio Noir",
    category: "Portraits",
    price4K: 1500,
    resolution: "5472 × 3648 px",
    image: "https://i.pinimg.com/1200x/36/e3/1f/36e31f8be9ba9840ef3a824fbcc0d055.jpg",
    description: "Editorial low-key studio portrait emphasizing dramatic shadow falloff."
  },
  {
    id: 10,
    title: "Neon Rain",
    photographer: "Devika Pillai",
    location: "Mumbai",
    category: "Portraits",
    price4K: 1250,
    resolution: "5472 × 3648 px",
    image: "https://i.pinimg.com/736x/ac/f6/b7/acf6b76a8c9d39e6a53db969b269566d.jpg",
    description: "Candid night portrait lit by wet pavement reflections and city neon."
  },
  {
    id: 11,
    title: "Monochrome Gaze",
    photographer: "Vikramaditya Rao",
    location: "Delhi",
    category: "Portraits",
    price4K: 1150,
    resolution: "5472 × 3648 px",
    image: "https://i.pinimg.com/736x/1c/93/72/1c9372340f47cc399fa9c951096f4c53.jpg",
    description: "Sharp black-and-white character portrait shot on an 85mm prime lens."
  },
  {
    id: 12,
    title: "Golden Hour Muse",
    photographer: "Elena Vance",
    location: "Goa",
    category: "Portraits",
    price4K: 1300,
    resolution: "5472 × 3648 px",
    image: "https://i.pinimg.com/736x/dc/b6/98/dcb698d9ec6206cd6f75d6e5c0679fd9.jpg",
    description: "Warm sunset rim light in an outdoor editorial fashion frame."
  },

  // Nature
  {
    id: 13,
    title: "Monsoon Mist",
    photographer: "Aarav Menon",
    location: "Wayanad",
    category: "Nature",
    price4K: 950,
    resolution: "6000 × 4000 px",
    image: "https://i.pinimg.com/1200x/1b/da/12/1bda12741e17dc4192cf014509103b0e.jpg",
    description: "Early morning valley fog drifting over lush Western Ghats ridges."
  },
  {
    id: 14,
    title: "Harbor Dawn",
    photographer: "Nikhil Varma",
    location: "Fort Kochi",
    category: "Nature",
    price4K: 1100,
    resolution: "6000 × 4000 px",
    image: "https://i.pinimg.com/1200x/64/bd/ec/64bdecb22954064a86dbd58aa0201c36.jpg",
    description: "Calm coastal horizon at first light with warm golden reflections."
  },
  {
    id: 15,
    title: "Alpine Ridge",
    photographer: "Meera Nair",
    location: "Munnar",
    category: "Nature",
    price4K: 1350,
    resolution: "6000 × 4000 px",
    image: "https://i.pinimg.com/1200x/d1/28/07/d128075c58738f2ade425a5a8edbed1d.jpg",
    description: "Crisp high-altitude mountain peaks piercing through thin morning clouds."
  },
  {
    id: 16,
    title: "Emerald Canopy",
    photographer: "Sneha Thomas",
    location: "Silent Valley",
    category: "Nature",
    price4K: 1050,
    resolution: "6000 × 4000 px",
    image: "https://i.pinimg.com/1200x/cf/1d/b8/cf1db89fc8b650f69258258cb3423655.jpg",
    description: "Sunbeams cutting through dense rainforest foliage after afternoon rain."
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