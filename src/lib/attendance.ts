
export type AttendanceStatus = 'present' | 'absent';

// Generate dynamic mock data for the last 3 months
const generateMockData = (): Record<string, AttendanceStatus> => {
    const data: Record<string, AttendanceStatus> = {};
    const today = new Date();
    
    // Go back 90 days from today
    for (let i = 0; i < 90; i++) {
        const date = new Date();
        date.setDate(today.getDate() - i);

        // Skip weekends (Saturday and Sunday)
        if (date.getDay() === 0 || date.getDay() === 6) {
            continue;
        }

        // Randomly assign 'present' or 'absent'
        // Making 'present' more likely
        const status: AttendanceStatus = Math.random() > 0.15 ? 'present' : 'absent';
        
        const dateString = date.toISOString().split('T')[0]; // Format as YYYY-MM-DD
        data[dateString] = status;
    }

    return data;
};

export const attendanceData: Record<string, AttendanceStatus> = generateMockData();
