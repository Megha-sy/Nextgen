

import { format, addDays } from 'date-fns';

export interface Question {
  id: number;
  text: string;
  type: 'multiple-choice' | 'written';
  options?: string[];
  correctAnswer?: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  category: string;
  standard: string;
  type: 'Quiz' | 'Written Exam';
  duration: number; // in minutes
  questions: Question[];
  scheduledDate?: string; // YYYY-MM-DD
  scheduledTime?: string; // HH:mm
}

const now = new Date();

export const quizzes: Quiz[] = [
  {
    id: 'math-lkg-1',
    title: 'Shape Recognition',
    description: 'A fun quiz to identify basic shapes.',
    category: 'Maths',
    standard: 'LKG',
    type: 'Quiz',
    duration: 5,
    questions: [
      { id: 1, text: 'Which shape is round?', type: 'multiple-choice', options: ['Square', 'Circle', 'Triangle'], correctAnswer: 'Circle' },
      { id: 2, text: 'How many sides does a triangle have?', type: 'multiple-choice', options: ['2', '3', '4'], correctAnswer: '3' },
    ],
  },
  {
    id: 'lang-ukg-1',
    title: 'Letter Sounds',
    description: 'Match the letter to its sound.',
    category: 'English',
    standard: 'UKG',
    type: 'Quiz',
    duration: 5,
    questions: [
      { id: 1, text: 'What sound does the letter "C" make in "Cat"?', type: 'multiple-choice', options: ['/s/', '/k/', '/ch/'], correctAnswer: '/k/' },
      { id: 2, text: 'Which word starts with the letter "A"?', type: 'multiple-choice', options: ['Ball', 'Cat', 'Apple'], correctAnswer: 'Apple' },
    ],
  },
  {
    id: 'sci-3-1',
    title: 'Living and Non-Living Things',
    description: 'Test your knowledge about what makes something living.',
    category: 'Biology',
    standard: '3rd',
    type: 'Quiz',
    duration: 10,
    questions: [
      { id: 1, text: 'Which of these is a living thing?', type: 'multiple-choice', options: ['Rock', 'Tree', 'Car'], correctAnswer: 'Tree' },
      { id: 2, text: 'What do plants need to grow?', type: 'multiple-choice', options: ['Sunlight', 'Milk', 'Bread'], correctAnswer: 'Sunlight' },
      { id: 3, text: 'Is a river a living thing?', type: 'multiple-choice', options: ['Yes', 'No'], correctAnswer: 'No' },
    ],
  },
   {
    id: 'sci-5-1',
    title: 'The Water Cycle',
    description: 'Understand the different stages of the water cycle.',
    category: 'Chemistry',
    standard: '5th',
    type: 'Quiz',
    duration: 10,
    questions: [
      { id: 1, text: 'What is the process of water turning into vapor called?', type: 'multiple-choice', options: ['Condensation', 'Evaporation', 'Precipitation'], correctAnswer: 'Evaporation' },
      { id: 2, text: 'What are clouds made of?', type: 'multiple-choice', options: ['Smoke', 'Water Droplets', 'Air'], correctAnswer: 'Water Droplets' },
      { id: 3, text: 'Rain, snow, and hail are forms of...?', type: 'multiple-choice', options: ['Evaporation', 'Condensation', 'Precipitation'], correctAnswer: 'Precipitation' },
    ],
  },
  {
    id: 'math-7-exam',
    title: 'Mid-Term Math Quiz',
    description: 'A comprehensive quiz covering fractions, decimals, and geometry.',
    category: 'Maths',
    standard: '7th',
    type: 'Quiz',
    duration: 45,
    scheduledDate: format(addDays(now, 2), 'yyyy-MM-dd'),
    scheduledTime: '10:00',
    questions: [
      { id: 1, text: 'What is 1/2 + 1/4?', type: 'multiple-choice', options: ['1/3', '3/4', '1/6'], correctAnswer: '3/4' },
      { id: 2, text: 'What is the area of a rectangle with length 5cm and width 3cm?', type: 'multiple-choice', options: ['15 sq cm', '8 sq cm', '16 sq cm'], correctAnswer: '15 sq cm' },
      { id: 3, text: 'Solve for x: 2x + 5 = 15', type: 'multiple-choice', options: ['x=5', 'x=10', 'x=7.5'], correctAnswer: 'x=5' },
      { id: 4, text: 'What is 0.75 as a fraction?', type: 'multiple-choice', options: ['1/4', '3/4', '1/2'], correctAnswer: '3/4' },
      { id: 5, text: 'The sum of angles in a triangle is...?', type: 'multiple-choice', options: ['90 degrees', '180 degrees', '360 degrees'], correctAnswer: '180 degrees' },
    ],
  },
   {
    id: 'social-8-1',
    title: 'Ancient Civilizations',
    description: 'Test your knowledge on ancient world history.',
    category: 'Social',
    standard: '8th',
    type: 'Quiz',
    duration: 15,
    questions: [
      { id: 1, text: 'Which civilization built the pyramids?', type: 'multiple-choice', options: ['Roman', 'Greek', 'Egyptian'], correctAnswer: 'Egyptian' },
      { id: 2, text: 'Where did the Olympic Games originate?', type: 'multiple-choice', options: ['Rome', 'Athens', 'Sparta'], correctAnswer: 'Athens' },
    ],
  },
  {
    id: 'social-8-exam',
    title: 'World History Quiz',
    description: 'A comprehensive quiz on world history.',
    category: 'Social',
    standard: '8th',
    type: 'Quiz',
    duration: 45,
    questions: [
      { id: 1, text: 'The Renaissance began in which country?', type: 'multiple-choice', options: ['France', 'Italy', 'Spain'], correctAnswer: 'Italy' },
      { id: 2, text: 'Who was the first emperor of Rome?', type: 'multiple-choice', options: ['Julius Caesar', 'Augustus', 'Nero'], correctAnswer: 'Augustus' },
      { id: 3, text: 'The Magna Carta was signed in what year?', type: 'multiple-choice', options: ['1066', '1215', '1492'], correctAnswer: '1215' },
    ],
  },
   {
    id: 'eng-10-1',
    title: 'Grammar and Vocabulary Test',
    description: 'Test your knowledge of English grammar rules and vocabulary.',
    category: 'English',
    standard: '10th',
    type: 'Quiz',
    duration: 30,
    questions: [
      { id: 1, text: 'Choose the correct sentence: "He go to school every day."', type: 'multiple-choice', options: ['He go to school every day.', 'He goes to school every day.', 'He going to school every day.'], correctAnswer: 'He goes to school every day.' },
      { id: 2, text: 'What is a synonym for "happy"?', type: 'multiple-choice', options: ['Sad', 'Joyful', 'Angry'], correctAnswer: 'Joyful' },
      { id: 3, text: 'Which word is a verb? "The quick brown fox jumps over the lazy dog."', type: 'multiple-choice', options: ['quick', 'jumps', 'lazy'], correctAnswer: 'jumps' },
    ],
  },
  {
    id: 'eng-10-written-exam',
    title: 'English Essay Exam',
    description: 'Write short essays on the provided topics.',
    category: 'English',
    standard: '10th',
    type: 'Written Exam',
    duration: 60,
    scheduledDate: format(addDays(now, 5), 'yyyy-MM-dd'),
    scheduledTime: '11:00',
    questions: [
      { id: 1, text: 'Write a short essay on the importance of education (approx. 200 words).', type: 'written' },
      { id: 2, text: 'Describe your favorite character from a book you have read. Explain why you like them (approx. 200 words).', type: 'written' },
      { id: 3, text: 'What are your career aspirations? Write about what you want to be when you grow up and why (approx. 200 words).', type: 'written' },
    ],
  },
  {
    id: 'hindi-10-1',
    title: 'Hindi Grammar Test',
    description: 'Test your knowledge of Hindi grammar rules.',
    category: 'Hindi',
    standard: '10th',
    type: 'Quiz',
    duration: 30,
    questions: [
      { id: 1, text: '`कलम` का बहुवचन क्या है?', type: 'multiple-choice', options: ['कलम', 'कलमें', 'कलमों'], correctAnswer: 'कलमें' },
    ],
  },
  {
    id: 'bio-10-exam',
    title: 'Biology Term Quiz',
    description: 'Quiz covering genetics, cells, and human physiology.',
    category: 'Biology',
    standard: '10th',
    type: 'Quiz',
    duration: 50,
    questions: [
      { id: 1, text: 'What is the powerhouse of the cell?', type: 'multiple-choice', options: ['Nucleus', 'Mitochondria', 'Ribosome'], correctAnswer: 'Mitochondria' },
      { id: 2, text: 'How many chromosomes do humans have?', type: 'multiple-choice', options: ['46', '23', '48'], correctAnswer: '46' },
      { id: 3, text: 'What is the main function of red blood cells?', type: 'multiple-choice', options: ['Fight infection', 'Carry oxygen', 'Clot blood'], correctAnswer: 'Carry oxygen' },
    ],
  },
  {
    id: 'chem-11-exam',
    title: 'Chemistry Mid-Term Quiz',
    description: 'Quiz covering chemical bonding, periodic table, and states of matter.',
    category: 'Chemistry',
    standard: '11th',
    type: 'Quiz',
    duration: 60,
    questions: [
      { id: 1, text: 'What type of bond is formed in NaCl?', type: 'multiple-choice', options: ['Covalent', 'Ionic', 'Metallic'], correctAnswer: 'Ionic' },
      { id: 2, text: 'Which element is in Group 1 and Period 3?', type: 'multiple-choice', options: ['Li', 'Na', 'K'], correctAnswer: 'Na' },
      { id: 3, text: 'What is the chemical formula for water?', type: 'multiple-choice', options: ['CO2', 'H2O', 'O2'], correctAnswer: 'H2O' },
    ],
  },
  {
    id: 'sci-12-exam',
    title: 'Physics Final Quiz',
    description: 'A comprehensive quiz covering major topics in 12th grade Physics.',
    category: 'Physics',
    standard: '12th',
    type: 'Quiz',
    duration: 60,
    scheduledDate: format(addDays(now, 1), 'yyyy-MM-dd'),
    scheduledTime: '14:30',
    questions: [
      { id: 1, text: "What is Ohm's Law?", type: 'multiple-choice', options: ['V=IR', 'F=ma', 'E=mc^2'], correctAnswer: 'V=IR' },
      { id: 2, text: 'Which of these is a vector quantity?', type: 'multiple-choice', options: ['Speed', 'Mass', 'Velocity'], correctAnswer: 'Velocity' },
      { id: 3, text: 'What is the unit of electric charge?', type: 'multiple-choice', options: ['Ampere', 'Volt', 'Coulomb'], correctAnswer: 'Coulomb' },
    ],
  },
  {
    id: 'math-12-exam',
    title: 'Maths Final Quiz',
    description: 'A comprehensive quiz covering major topics in 12th grade Maths.',
    category: 'Maths',
    standard: '12th',
    type: 'Quiz',
    duration: 60,
    questions: [
        { id: 1, text: 'What is the derivative of x^2?', type: 'multiple-choice', options: ['2x', 'x', 'x^2/2'], correctAnswer: '2x' },
        { id: 2, text: 'What is the integral of 2x dx?', type: 'multiple-choice', options: ['x^2 + C', '2x^2 + C', 'x + C'], correctAnswer: 'x^2 + C' },
        { id: 3, text: 'What is the value of sin(90 degrees)?', type: 'multiple-choice', options: ['0', '1', '-1'], correctAnswer: '1' },
    ],
  },
];

    