export type Page = 'home' | 'userLogin' | 'userSignUp' | 'adminLogin' | 'adminDashboard' | 'addTurf' | 'editTurf' | 'userDashboard' | 'booking' | 'myBookings' | 'bookingConfirmation';

export interface Turf {
    id: number;
    name: string;
    location: string;
    price: string;
    imageUrl: string;
    description: string;
}

export interface Booking {
    id: number;
    userId: string; // Changed to string for Firebase UID
    turf: Turf;
    date: string;
    time: string;
}
