import { Turf, Booking } from './types';

const DB_TURFS_KEY = 'turffdict_turfs';
const DB_BOOKINGS_KEY = 'turffdict_bookings';

// --- Turf Data ---
export const getTurfsFromDB = (): Turf[] => {
    try {
        const storedTurfs = localStorage.getItem(DB_TURFS_KEY);
        return storedTurfs ? JSON.parse(storedTurfs) : [];
    } catch (error) {
        console.error("Failed to parse turfs from localStorage", error);
        return [];
    }
};

export const saveTurfsToDB = (turfs: Turf[]) => {
    localStorage.setItem(DB_TURFS_KEY, JSON.stringify(turfs));
};

// --- Booking Data ---
export const getBookingsFromDB = (): Booking[] => {
    try {
        const storedBookings = localStorage.getItem(DB_BOOKINGS_KEY);
        return storedBookings ? JSON.parse(storedBookings) : [];
    } catch (error) {
        console.error("Failed to parse bookings from localStorage", error);
        return [];
    }
};

export const saveBookingsToDB = (bookings: Booking[]) => {
    localStorage.setItem(DB_BOOKINGS_KEY, JSON.stringify(bookings));
};