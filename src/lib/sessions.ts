
import { format, addHours, subHours, addDays } from 'date-fns';

export interface LiveSession {
  id: number;
  title: string;
  category: string;
  tutor: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  platform: 'Google Meet';
  joinUrl: string;
}

// Dynamically generate session dates and times for demonstration
const now = new Date();

// A session currently live
const liveSessionStart = subHours(now, 0.5); 
const liveSessionEnd = addHours(now, 0.5);

// A session later today
const todayUpcomingStart = addHours(now, 2);
const todayUpcomingEnd = addHours(now, 3);

// A session that is already over today
const todayPastStart = subHours(now, 4);
const todayPastEnd = subHours(now, 3);

export const sessions: LiveSession[] = [
  {
    id: 1,
    title: "Live Doubt Clearing: Algebra",
    category: "Maths",
    tutor: "Ms. Sofia Rossi",
    date: format(liveSessionStart, 'yyyy-MM-dd'),
    startTime: format(liveSessionStart, 'HH:mm'),
    endTime: format(liveSessionEnd, 'HH:mm'),
    platform: "Google Meet",
    joinUrl: "#",
  },
   {
    id: 13,
    title: "Live Physics Q&A",
    category: "Physics",
    tutor: "Mr. Isaac Vance",
    date: format(now, 'yyyy-MM-dd'),
    startTime: format(subHours(now, 0.1), 'HH:mm'),
    endTime: format(addHours(now, 1), 'HH:mm'),
    platform: "Google Meet",
    joinUrl: "#",
  },
  {
    id: 14,
    title: "Live Story Writing",
    category: "English",
    tutor: "Mr. Benjamin Poe",
    date: format(now, 'yyyy-MM-dd'),
    startTime: format(subHours(now, 0.2), 'HH:mm'),
    endTime: format(addHours(now, 0.8), 'HH:mm'),
    platform: "Google Meet",
    joinUrl: "#",
  },
  {
    id: 2,
    title: "Essay Writing Workshop",
    category: "English",
    tutor: "Dr. Eleanor Vance",
    date: format(todayUpcomingStart, 'yyyy-MM-dd'),
    startTime: format(todayUpcomingStart, 'HH:mm'),
    endTime: format(todayUpcomingEnd, 'HH:mm'),
    platform: "Google Meet",
    joinUrl: "#",
  },
  {
    id: 7,
    title: "Intro to Story Writing",
    category: "English",
    tutor: "Mr. William Shakespeare",
    date: format(todayPastStart, 'yyyy-MM-dd'),
    startTime: format(todayPastStart, 'HH:mm'),
    endTime: format(todayPastEnd, 'HH:mm'),
    platform: "Google Meet",
    joinUrl: "#",
  },
  {
    id: 3,
    title: "Physics Lab Simulation",
    category: "Physics",
    tutor: "Mr. Isaac Vance",
    date: format(addDays(now, 1), 'yyyy-MM-dd'),
    startTime: "17:00",
    endTime: "18:30",
    platform: "Google Meet",
    joinUrl: "#",
  },
  {
    id: 4,
    title: "Calculus Problem Solving",
    category: "Maths",
    tutor: "Prof. Arthur Pendelton",
    date: format(addDays(now, 2), 'yyyy-MM-dd'),
    startTime: "19:00",
    endTime: "20:00",
    platform: "Google Meet",
    joinUrl: "#",
  },
  {
    id: 5,
    title: "History of Ancient Rome",
    category: "Social",
    tutor: "Dr. Henry Jones",
    date: format(addDays(now, 3), 'yyyy-MM-dd'),
    startTime: "15:00",
    endTime: "16:00",
    platform: "Google Meet",
    joinUrl: "#",
  },
  {
    id: 6,
    title: "Live Hindi Conversation",
    category: "Hindi",
    tutor: "Ms. Maya Singh",
    date: format(addDays(now, 4), 'yyyy-MM-dd'),
    startTime: "17:00",
    endTime: "18:00",
    platform: "Google Meet",
    joinUrl: "#",
  },
  {
    id: 8,
    title: "Organic Chemistry Basics",
    category: "Chemistry",
    tutor: "Dr. Marie Curie",
    date: format(addDays(now, 1), 'yyyy-MM-dd'),
    startTime: "18:00",
    endTime: "19:00",
    platform: "Google Meet",
    joinUrl: "#",
  },
  {
    id: 9,
    title: "Human Cell Structure",
    category: "Biology",
    tutor: "Dr. Olivia Chen",
    date: format(addDays(now, 2), 'yyyy-MM-dd'),
    startTime: "16:00",
    endTime: "17:00",
    platform: "Google Meet",
    joinUrl: "#",
  },
  {
    id: 10,
    title: "World War II Overview",
    category: "Social",
    tutor: "Dr. Henry Jones",
    date: format(addDays(now, 5), 'yyyy-MM-dd'),
    startTime: "11:00",
    endTime: "12:30",
    platform: "Google Meet",
    joinUrl: "#",
  },
  {
    id: 11,
    title: "Poetry Analysis",
    category: "English",
    tutor: "Mr. Benjamin Poe",
    date: format(addDays(now, 6), 'yyyy-MM-dd'),
    startTime: "14:00",
    endTime: "15:00",
    platform: "Google Meet",
    joinUrl: "#",
  },
  {
    id: 12,
    title: "Thermodynamics Q&A",
    category: "Physics",
    tutor: "Mr. Isaac Vance",
    date: format(addDays(now, 7), 'yyyy-MM-dd'),
    startTime: "20:00",
    endTime: "21:00",
    platform: "Google Meet",
    joinUrl: "#",
  }
];
