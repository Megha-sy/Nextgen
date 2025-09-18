
export interface BlogPost {
  id: number;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  category: "Maths Tips" | "Grammar Hacks" | "Science Tricks" | "Study Skills";
  standards: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Master Multiplication Tables in 5 Minutes",
    description: "A fun and easy trick to remember any multiplication table quickly.",
    videoUrl: "#",
    thumbnailUrl: "https://placehold.co/600x400.png",
    category: "Maths Tips",
    standards: ["3rd", "4th", "5th", "6th"],
  },
  {
    id: 2,
    title: "The Difference Between 'Your' and 'You're'",
    description: "Never get confused between these two words again with this simple explanation.",
    videoUrl: "#",
    thumbnailUrl: "https://placehold.co/600x400.png",
    category: "Grammar Hacks",
    standards: ["All"],
  },
  {
    id: 3,
    title: "Easy Mnemonic for the Planets",
    description: "A memorable sentence to help you remember the order of the planets in our solar system.",
    videoUrl: "#",
    thumbnailUrl: "https://placehold.co/600x400.png",
    category: "Science Tricks",
    standards: ["3rd", "4th", "5th"],
  },
  {
    id: 4,
    title: "How to Take Effective Study Notes",
    description: "Learn the Cornell Note-Taking Method to improve your revision and memory.",
    videoUrl: "#",
    thumbnailUrl: "https://placehold.co/600x400.png",
    category: "Study Skills",
    standards: ["All"],
  },
  {
    id: 5,
    title: "Solving Quadratic Equations with the 'X' Method",
    description: "A visual and intuitive way to factor and solve quadratic equations.",
    videoUrl: "#",
    thumbnailUrl: "https://placehold.co/600x400.png",
    category: "Maths Tips",
    standards: ["8th", "9th", "10th"],
  },
  {
    id: 6,
    title: "When to Use Commas: The 4 Main Rules",
    description: "A clear guide on the fundamental rules for using commas correctly in your sentences.",
    videoUrl: "#",
    thumbnailUrl: "https://placehold.co/600x400.png",
    category: "Grammar Hacks",
    standards: ["6th", "7th", "8th", "9th", "10th", "11th", "12th"],
  },
  {
    id: 7,
    title: "Balancing Chemical Equations: The Basics",
    description: "A step-by-step guide to balancing chemical equations, made simple.",
    videoUrl: "#",
    thumbnailUrl: "https://placehold.co/600x400.png",
    category: "Science Tricks",
    standards: ["9th", "10th", "11th"],
  },
  {
    id: 8,
    title: "The Pomodoro Technique for Studying",
    description: "Boost your focus and avoid burnout with this time management method.",
    videoUrl: "#",
    thumbnailUrl: "https://placehold.co/600x400.png",
    category: "Study Skills",
    standards: ["All"],
  },
];
