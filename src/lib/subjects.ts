

export interface Subject {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    standards: string[];
    tutors: string[];
  }

export interface Tutor {
  name: string;
  qualification: string;
  experience: string;
  subjects: string[];
}
  
  export const subjects: Subject[] = [
    {
      id: 1,
      title: "English",
      description: "A playful introduction to letters and sounds, building a strong foundation for reading.",
      category: "English",
      price: 29,
      standards: ["LKG", "UKG"],
      tutors: ["Ms. Evelyn Reed", "Ms. Clara Finch"],
    },
    {
      id: 2,
      title: "Maths",
      description: "Explore the world of numbers through fun games and activities. Learn counting, shapes, and simple addition.",
      category: "Maths",
      price: 29,
      standards: ["LKG", "UKG"],
      tutors: ["Mr. Leo Maxwell", "Mr. Samuel Grant"],
    },
    {
      id: 3,
      title: "English",
      description: "Develop fluency and comprehension skills with engaging stories and interactive exercises.",
      category: "English",
      price: 39,
      standards: ["1st", "2nd", "3rd"],
      tutors: ["Ms. Clara Finch", "Mr. Benjamin Poe"],
    },
    {
      id: 4,
      title: "Maths",
      description: "Master addition, subtraction, multiplication, and division with fun challenges and real-world examples.",
      category: "Maths",
      price: 39,
      standards: ["1st", "2nd", "3rd", "4th", "5th"],
      tutors: ["Mr. Samuel Grant", "Ms. Sofia Rossi"],
    },
    {
      id: 5,
      title: "Biology",
      description: "Discover the wonders of the natural world through hands-on experiments and exciting projects.",
      category: "Biology",
      price: 45,
      standards: ["3rd", "4th", "5th"],
      tutors: ["Dr. Olivia Chen"],
    },
    {
      id: 6,
      title: "English",
      description: "Master the rules of grammar and punctuation to become a confident and effective writer.",
      category: "English",
      price: 49,
      standards: ["4th", "5th", "6th", "7th"],
      tutors: ["Mr. Benjamin Poe", "Dr. Eleanor Vance", "Mr. William Shakespeare"],
    },
     {
      id: 7,
      title: "Maths",
      description: "Build a strong foundation for algebra with concepts like fractions, decimals, percentages, and basic equations.",
      category: "Maths",
      price: 59,
      standards: ["6th", "7th", "8th"],
      tutors: ["Ms. Sofia Rossi", "Prof. Arthur Pendelton"],
    },
    {
        id: 9,
        title: "English",
        description: "Learn to write compelling, well-structured essays for school and beyond.",
        category: "English",
        price: 55,
        standards: ["9th", "10th", "11th", "12th"],
        tutors: ["Dr. Eleanor Vance", "Mr. Benjamin Poe"],
    },
    {
        id: 10,
        title: "Maths",
        description: "Master the core concepts of calculus, including limits, derivatives, and integrals.",
        category: "Maths",
        price: 79,
        standards: ["11th", "12th"],
        tutors: ["Prof. Arthur Pendelton", "Ms. Ada Lovelace"],
    },
    {
        id: 11,
        title: "Chemistry",
        description: "A comprehensive overview of key chemistry topics to prepare for exams.",
        category: "Chemistry",
        price: 75,
        standards: ["10th", "11th", "12th"],
        tutors: ["Dr. Marie Curie", "Dr. Olivia Chen"],
    },
    {
        id: 12,
        title: "Physics",
        description: "A deep dive into mechanics, electricity, and magnetism.",
        category: "Physics",
        price: 75,
        standards: ["10th", "11th", "12th"],
        tutors: ["Mr. Isaac Vance", "Dr. Marie Curie"],
    },
    {
        id: 13,
        title: "Social",
        description: "Journey through the major events and civilizations that shaped our world.",
        category: "Social",
        price: 65,
        standards: ["6th", "7th", "8th", "9th"],
        tutors: ["Dr. Henry Jones", "Mr. Marco Polo"],
    },
    {
        id: 14,
        title: "Hindi",
        description: "Improve your Hindi reading, writing, and comprehension skills.",
        category: "Hindi",
        price: 49,
        standards: ["All"],
        tutors: ["Ms. Maya Singh"],
    }
  ];

export const tutorsData: Tutor[] = [
    {
        name: "Ms. Evelyn Reed",
        qualification: "M.A. in English Literature",
        experience: "8 years of experience in early childhood education.",
        subjects: ["English"],
    },
    {
        name: "Mr. Leo Maxwell",
        qualification: "B.Sc. in Mathematics",
        experience: "5 years of experience teaching foundational math concepts.",
        subjects: ["Maths"],
    },
    {
        name: "Ms. Clara Finch",
        qualification: "M.Ed. in Reading & Literacy",
        experience: "10 years of experience helping students become confident readers.",
        subjects: ["English"],
    },
    {
        name: "Mr. Samuel Grant",
        qualification: "B.S. in Mathematics",
        experience: "7 years of teaching experience with a focus on elementary and middle school math.",
        subjects: ["Maths"],
    },
    {
        name: "Dr. Olivia Chen",
        qualification: "Ph.D. in Biology",
        experience: "12 years of experience in science education and curriculum development.",
        subjects: ["Biology", "Chemistry"],
    },
    {
        name: "Mr. Benjamin Poe",
        qualification: "M.A. in English",
        experience: "9 years of experience teaching writing and grammar.",
        subjects: ["English"],
    },
    {
        name: "Ms. Sofia Rossi",
        qualification: "M.S. in Applied Mathematics",
        experience: "6 years of experience tutoring pre-algebra and algebra.",
        subjects: ["Maths"],
    },
    {
        name: "Mr. Isaac Vance",
        qualification: "M.S. in Physics",
        experience: "8 years of teaching high school physics.",
        subjects: ["Physics"],
    },
    {
        name: "Dr. Eleanor Vance",
        qualification: "Ph.D. in Rhetoric and Composition",
        experience: "15 years of experience teaching advanced writing and literature.",
        subjects: ["English"],
    },
    {
        name: "Prof. Arthur Pendelton",
        qualification: "Ph.D. in Mathematics",
        experience: "20 years of university-level calculus instruction.",
        subjects: ["Maths"],
    },
    {
        name: "Dr. Marie Curie",
        qualification: "Ph.D. in Chemistry",
        experience: "A renowned researcher with 10 years of teaching experience.",
        subjects: ["Chemistry", "Physics"],
    },
    {
        name: "Ms. Maya Singh",
        qualification: "MFA in Hindi Literature",
        experience: "Professional Hindi instructor with 5 years of teaching experience.",
        subjects: ["Hindi"],
    },
    {
        name: "Dr. Henry Jones",
        qualification: "Ph.D. in History",
        experience: "18 years of teaching World History and Archaeology.",
        subjects: ["Social", "Humanities"],
    },
    {
        name: "Ms. Ada Lovelace",
        qualification: "M.S. in Computer Science",
        experience: "10 years as a software engineer and programming instructor.",
        subjects: ["Maths", "Computer Science"],
    },
    {
        name: "Mr. Marco Polo",
        qualification: "B.A. in Geography",
        experience: "15 years exploring and teaching world geography and cultures.",
        subjects: ["Social", "Humanities"],
    },
    {
        name: "Mr. William Shakespeare",
        qualification: "Honorary Doctorate in Literature",
        experience: "A timeless master of the English language, specializing in drama and poetry.",
        subjects: ["English"],
    },
    {
        name: "Mr. Adam Smith",
        qualification: "Ph.D. in Economics",
        experience: "25 years of experience in economic theory and business studies.",
        subjects: ["Commerce"],
    },
    {
        name: "Ms. Isabella Rossi",
        qualification: "Chartered Accountant",
        experience: "12 years of professional accounting and teaching experience.",
        subjects: ["Commerce"],
    },
    {
        name: "Mr. Alan Turing",
        qualification: "Ph.D. in Computer Science",
        experience: "Pioneering work in algorithms and computation.",
        subjects: ["Computer Science"],
    }
];


