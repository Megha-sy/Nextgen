

export interface Resource {
  id: number;
  title: string;
  description: string;
  type: 'video' | 'note';
  standard: string;
  subject: string;
  url: string;
}

export const resources: Resource[] = [
  // LKG/UKG
  {
    id: 1,
    title: "Alphabet Song",
    description: "A fun animated video to learn the ABCs.",
    type: "video",
    standard: "LKG",
    subject: "English",
    url: "#"
  },
  {
    id: 3,
    title: "Printable Coloring Sheets",
    description: "Download and print these fun coloring sheets for shapes and letters.",
    type: "note",
    standard: "LKG",
    subject: "English",
    url: "#"
  },
  {
    id: 33,
    title: "Vowel Sounds Song",
    description: "Learn the short and long sounds of vowels (A, E, I, O, U).",
    type: "video",
    standard: "LKG",
    subject: "English",
    url: "#"
  },
  {
    id: 2,
    title: "Counting to 10",
    description: "Learn to count from 1 to 10 with our friendly characters.",
    type: "video",
    standard: "UKG",
    subject: "Maths",
    url: "#"
  },
   {
    id: 19,
    title: "Number Tracing Worksheet",
    description: "Practice writing numbers from 1 to 10.",
    type: "note",
    standard: "UKG",
    subject: "Maths",
    url: "#"
  },
   {
    id: 34,
    title: "Printable Number Matching Game",
    description: "A fun game to match numbers with quantities.",
    type: "note",
    standard: "UKG",
    subject: "Maths",
    url: "#"
  },
  {
    id: 46,
    title: "Shapes Around Us",
    description: "A video identifying circles, squares, and triangles in everyday objects.",
    type: "video",
    standard: "UKG",
    subject: "Maths",
    url: "#"
  },
  // 1st
  {
    id: 4,
    title: "Intro to Addition",
    description: "A video explaining the basics of adding numbers.",
    type: "video",
    standard: "1st",
    subject: "Maths",
    url: "#"
  },
  {
    id: 47,
    title: "Addition Worksheet",
    description: "Practice single-digit addition with this fun printable worksheet.",
    type: "note",
    standard: "1st",
    subject: "Maths",
    url: "#"
  },
  {
    id: 20,
    title: "Basic Sentence Structure",
    description: "A printable worksheet on how to form simple sentences.",
    type: "note",
    standard: "1st",
    subject: "English",
    url: "#"
  },
  {
    id: 35,
    title: "Hindi Alphabets Song",
    description: "Learn the Hindi alphabet (varnmala) with this catchy song.",
    type: "video",
    standard: "1st",
    subject: "Hindi",
    url: "#"
  },
  // 2nd
  {
    id: 21,
    title: "States of Matter",
    description: "A simple video explaining solids, liquids, and gases.",
    type: "video",
    standard: "2nd",
    subject: "Chemistry",
    url: "#"
  },
  {
    id: 5,
    title: "Reading Comprehension Practice",
    description: "A worksheet with a short story and questions.",
    type: "note",
    standard: "2nd",
    subject: "English",
    url: "#"
  },
  {
    id: 36,
    title: "Subtraction Practice Sheet",
    description: "A worksheet with single and double-digit subtraction problems.",
    type: "note",
    standard: "2nd",
    subject: "Maths",
    url: "#"
  },
  {
    id: 48,
    title: "Understanding Place Value",
    description: "Learn about ones, tens, and hundreds with this animated video.",
    type: "video",
    standard: "2nd",
    subject: "Maths",
    url: "#"
  },
  // 3rd
  {
    id: 6,
    title: "The Solar System",
    description: "Explore the planets in our solar system in this exciting video.",
    type: "video",
    standard: "3rd",
    subject: "Physics",
    url: "#"
  },
  {
    id: 22,
    title: "Parts of a Flower",
    description: "A labeled diagram of a flower's parts and functions.",
    type: "note",
    standard: "3rd",
    subject: "Biology",
    url: "#"
  },
  {
    id: 49,
    title: "Introduction to Multiplication",
    description: "A fun video explaining the concept of multiplication as repeated addition.",
    type: "video",
    standard: "3rd",
    subject: "Maths",
    url: "#"
  },
  // 4th
   {
    id: 23,
    title: "Digestive System Explained",
    description: "Follow the journey of food through the human body.",
    type: "video",
    standard: "4th",
    subject: "Biology",
    url: "#"
  },
  {
    id: 7,
    title: "Multiplication Tables",
    description: "A printable chart of multiplication tables from 1 to 12.",
    type: "note",
    standard: "4th",
    subject: "Maths",
    url: "#"
  },
  {
    id: 50,
    title: "Basics of Division",
    description: "Learn the fundamentals of division with clear examples.",
    type: "video",
    standard: "4th",
    subject: "Maths",
    url: "#"
  },
  {
    id: 29,
    title: "Hindi Vowels and Consonants",
    description: "Learn the basic script of Hindi.",
    type: "note",
    standard: "4th",
    subject: "Hindi",
    url: "#"
  },
  {
    id: 37,
    title: "The Rock Cycle Explained",
    description: "Learn about igneous, sedimentary, and metamorphic rocks.",
    type: "video",
    standard: "4th",
    subject: "Social",
    url: "#"
  },
  // 5th
  {
    id: 8,
    title: "Parts of a Plant",
    description: "Learn about the different parts of a plant and their functions.",
    type: "video",
    standard: "5th",
    subject: "Biology",
    url: "#"
  },
  {
    id: 24,
    title: "Map of India",
    description: "A printable map showing the states and union territories of India.",
    type: "note",
    standard: "5th",
    subject: "Social",
    url: "#"
  },
  {
    id: 38,
    title: "Introduction to Percentages",
    description: "Understand what percentages are and how to calculate them.",
    type: "video",
    standard: "5th",
    subject: "Maths",
    url: "#"
  },
  {
    id: 51,
    title: "Fractions and Decimals Worksheet",
    description: "A practice sheet for converting between fractions and decimals.",
    type: "note",
    standard: "5th",
    subject: "Maths",
    url: "#"
  },
  // 6th
  {
    id: 9,
    title: "Understanding Fractions",
    description: "A video guide to adding, subtracting, and multiplying fractions.",
    type: "video",
    standard: "6th",
    subject: "Maths",
    url: "#"
  },
  {
    id: 52,
    title: "Decimals Quick Reference",
    description: "A handy guide to decimal place value and operations.",
    type: "note",
    standard: "6th",
    subject: "Maths",
    url: "#"
  },
  {
    id: 25,
    title: "Cell Structure Diagram",
    description: "A detailed diagram of plant and animal cells.",
    type: "note",
    standard: "6th",
    subject: "Biology",
    url: "#"
  },
  {
    id: 39,
    title: "The Mughal Empire in India",
    description: "A brief history of the Mughal dynasty and its impact on India.",
    type: "video",
    standard: "6th",
    subject: "Social",
    url: "#"
  },
  // 7th
  {
    id: 26,
    title: "Light and Reflection",
    description: "A video demonstrating the laws of reflection.",
    type: "video",
    standard: "7th",
    subject: "Physics",
    url: "#"
  },
  {
    id: 10,
    title: "Indian Freedom Struggle Summary",
    description: "Key dates and events in India's fight for independence.",
    type: "note",
    standard: "7th",
    subject: "Social",
    url: "#"
  },
  {
    id: 53,
    title: "Basic Geometry Concepts",
    description: "A video explaining points, lines, angles, and shapes.",
    type: "video",
    standard: "7th",
    subject: "Maths",
    url: "#"
  },
  {
    id: 40,
    title: "Chemical Formulas of Common Compounds",
    description: "A handy list of chemical formulas for compounds like water, salt, etc.",
    type: "note",
    standard: "7th",
    subject: "Chemistry",
    url: "#"
  },
  // 8th
  {
    id: 11,
    title: "Newton's Laws of Motion",
    description: "An animated explanation of Newton's three laws of motion.",
    type: "video",
    standard: "8th",
    subject: "Physics",
    url: "#"
  },
  {
    id: 54,
    title: "Solving Linear Equations",
    description: "A step-by-step guide to solving linear equations in one variable.",
    type: "note",
    standard: "8th",
    subject: "Maths",
    url: "#"
  },
  {
    id: 27,
    title: "The Periodic Table",
    description: "A printable and easy-to-read periodic table of elements.",
    type: "note",
    standard: "8th",
    subject: "Chemistry",
    url: "#"
  },
  {
    id: 41,
    title: "Hindi Tenses Explained",
    description: "Learn about present, past, and future tenses in Hindi grammar.",
    type: "video",
    standard: "8th",
    subject: "Hindi",
    url: "#"
  },
  // 9th
  {
    id: 30,
    title: "Structure of an Atom",
    description: "An in-depth video on protons, neutrons, and electrons.",
    type: "video",
    standard: "9th",
    subject: "Chemistry",
    url: "#"
  },
  {
    id: 12,
    title: "Algebraic Identities Cheatsheet",
    description: "A quick reference guide for all important algebraic identities.",
    type: "note",
    standard: "9th",
    subject: "Maths",
    url: "#"
  },
  {
    id: 55,
    title: "Introduction to Coordinate Geometry",
    description: "A video explaining the Cartesian plane and how to plot points.",
    type: "video",
    standard: "9th",
    subject: "Maths",
    url: "#"
  },
  {
    id: 42,
    title: "The French Revolution",
    description: "A video summary of the key events and figures of the French Revolution.",
    type: "video",
    standard: "9th",
    subject: "Social",
    url: "#"
  },
  // 10th
  {
    id: 13,
    title: "Trigonometry Basics",
    description: "An introduction to trigonometric ratios and their applications.",
    type: "video",
    standard: "10th",
    subject: "Maths",
    url: "#"
  },
  {
    id: 56,
    title: "Theorems of Circles",
    description: "A summary sheet of the most important theorems related to circles.",
    type: "note",
    standard: "10th",
    subject: "Maths",
    url: "#"
  },
  {
    id: 28,
    title: "Chemical Reactions Notes",
    description: "Summary notes on types of chemical reactions with examples.",
    type: "note",
    standard: "10th",
    subject: "Chemistry",
    url: "#"
  },
  {
    id: 43,
    title: "Human Eye and its Defects",
    description: "Learn about the structure of the human eye and common vision problems.",
    type: "video",
    standard: "10th",
    subject: "Physics",
    url: "#"
  },
  // 11th
  {
    id: 14,
    title: "Calculus: Derivatives Explained",
    description: "A deep dive into the concept of derivatives and how to calculate them.",
    type: "video",
    standard: "11th",
    subject: "Maths",
    url: "#"
  },
  {
    id: 57,
    title: "Sets, Relations, and Functions",
    description: "A concise summary of key concepts for quick revision.",
    type: "note",
    standard: "11th",
    subject: "Maths",
    url: "#"
  },
  {
    id: 15,
    title: "Organic Chemistry: Naming Conventions",
    description: "A detailed PDF on IUPAC nomenclature for organic compounds.",
    type: "note",
    standard: "11th",
    subject: "Chemistry",
    url: "#"
  },
  {
    id: 44,
    title: "Laws of Thermodynamics",
    description: "A video lecture explaining the fundamental laws of thermodynamics.",
    type: "video",
    standard: "11th",
    subject: "Physics",
    url: "#"
  },
  // 12th
  {
    id: 16,
    title: "Electromagnetism Lecture",
    description: "A comprehensive video lecture covering key concepts in electromagnetism.",
    type: "video",
    standard: "12th",
    subject: "Physics",
    url: "#"
  },
  {
    id: 17,
    title: "Modern Physics Quick Notes",
    description: "Revision notes covering topics like dual nature of matter, atoms, and nuclei.",
    type: "note",
    standard: "12th",
    subject: "Physics",
    url: "#"
  },
  {
    id: 31,
    title: "Human Reproduction Explained",
    description: "A detailed video lecture on the human reproductive system.",
    type: "video",
    standard: "12th",
    subject: "Biology",
    url: "#"
  },
  {
    id: 32,
    title: "Genetics and Evolution Notes",
    description: "A comprehensive summary on Mendelian genetics and Darwin's theory.",
    type: "note",
    standard: "12th",
    subject: "Biology",
    url: "#"
  },
  {
    id: 45,
    title: "Integration by Parts",
    description: "A video tutorial on how to use the integration by parts formula.",
    type: "video",
    standard: "12th",
    subject: "Maths",
    url: "#"
  },
  {
    id: 58,
    title: "Matrices and Determinants",
    description: "Summary notes on the properties and operations of matrices and determinants.",
    type: "note",
    standard: "12th",
    subject: "Maths",
    url: "#"
  }
];
