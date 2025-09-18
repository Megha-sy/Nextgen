import { format, formatDistanceToNow, parse, differenceInDays, isFuture } from 'date-fns';
import { quizzes, type Quiz } from './quizzes';
import { sessions, type LiveSession } from './sessions';
import { Sparkles, BookCheck, Clapperboard } from 'lucide-react';
import type { ReactNode } from 'react';

export interface Notification {
    id: string;
    title: string;
    description: string;
    type: 'quiz' | 'session' | 'request';
    href?: string;
    date: Date;
    icon: ReactNode;
}

const getUpcomingQuizzes = (): Notification[] => {
    const today = new Date();
    
    return quizzes
        .filter((quiz): quiz is Quiz & { scheduledDate: string; scheduledTime: string } => 
            !!quiz.scheduledDate && !!quiz.scheduledTime
        )
        .filter(quiz => {
            const scheduledDateTime = parse(`${quiz.scheduledDate} ${quiz.scheduledTime}`, 'yyyy-MM-dd HH:mm', new Date());
            return isFuture(scheduledDateTime) && differenceInDays(scheduledDateTime, today) <= 7;
        })
        .map((quiz): Notification => {
            const scheduledDateTime = parse(`${quiz.scheduledDate} ${quiz.scheduledTime}`, 'yyyy-MM-dd HH:mm', new Date());
            const pagePath = quiz.type === 'Written Exam' ? `/quizzes/${quiz.id}/written` : `/quizzes/${quiz.id}`;
            return {
                id: `quiz-${quiz.id}`,
                title: `${quiz.title} is scheduled!`,
                description: `Starts on ${format(scheduledDateTime, "MMM do 'at' p")}.`,
                type: 'quiz',
                href: pagePath,
                date: scheduledDateTime,
                icon: <BookCheck className="text-primary" />
            };
        });
};

const getUpcomingSessions = (): Notification[] => {
    const today = new Date();
    
    return sessions
        .filter(session => {
            const sessionStartDateTime = parse(`${session.date} ${session.startTime}`, 'yyyy-MM-dd HH:mm', new Date());
            return isFuture(sessionStartDateTime) && differenceInDays(sessionStartDateTime, today) <= 7;
        })
        .map((session): Notification => {
            const sessionStartDateTime = parse(`${session.date} ${session.startTime}`, 'yyyy-MM-dd HH:mm', new Date());
            return {
                id: `session-${session.id}`,
                title: `Live Session: ${session.title}`,
                description: `Starts on ${format(sessionStartDateTime, "MMM do 'at' p")}.`,
                type: 'session',
                href: '/sessions',
                date: sessionStartDateTime,
                icon: <Clapperboard className="text-primary" />
            };
        });
};

const getSpecialRequestUpdates = (): Notification[] => {
    // In a real app, this would come from a database. Here we simulate it.
    // We check localStorage for requests and then add some mock updates.
    const specialRequests = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('specialRequests') || '[]') : [];

    const mockUpdates: Notification[] = [
        {
            id: 'request-1',
            title: 'Request Approved!',
            description: `Your request for 'Trigonometry Basics' is approved.`,
            type: 'request',
            href: '/special-request',
            date: new Date(),
            icon: <Sparkles className="text-primary" />
        },
    ];
    
    return mockUpdates;
}


const getAllNotifications = (): Notification[] => {
    const quizNotifs = getUpcomingQuizzes();
    const sessionNotifs = getUpcomingSessions();
    const requestNotifs = getSpecialRequestUpdates();

    const all = [...quizNotifs, ...sessionNotifs, ...requestNotifs];
    
    return all.sort((a, b) => a.date.getTime() - b.date.getTime());
}

export const notifications: Notification[] = getAllNotifications();