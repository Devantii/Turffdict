import React from 'react';
import { Page, Booking } from '../types';
import { CheckCircleIcon } from '../components/Icons';

interface BookingConfirmationPageProps {
    booking: Booking | null;
    onNavigate: (page: Page) => void;
}

const BookingConfirmationPage = ({ booking, onNavigate }: BookingConfirmationPageProps) => {
    if (!booking) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4 animate-fade-in text-white text-center">
                <div>
                    <h2 className="text-2xl font-bold mb-4">Something went wrong.</h2>
                    <p className="text-slate-400 mb-6">We couldn't find your booking details.</p>
                    <button 
                        onClick={() => onNavigate('userDashboard')} 
                        className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-6 rounded-full"
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4 animate-fade-in">
            <div className="w-full max-w-2xl bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl shadow-slate-900/50">
                <div className="p-8 text-center">
                    <CheckCircleIcon />
                    <h2 className="text-3xl font-bold text-white mt-4 mb-2">Booking Confirmed!</h2>
                    <p className="text-slate-400 mb-8">Your spot is secured. We're looking forward to seeing you on the field.</p>
                </div>
                
                <div className="bg-slate-800/50 px-8 pb-8">
                    <div className="border-t border-b border-slate-700 divide-y divide-slate-700">
                        <div className="py-4 flex justify-between items-center">
                            <span className="text-slate-400">Turf Name</span>
                            <span className="text-white font-semibold">{booking.turf.name}</span>
                        </div>
                         <div className="py-4 flex justify-between items-center">
                            <span className="text-slate-400">Location</span>
                            <span className="text-white font-semibold">{booking.turf.location}</span>
                        </div>
                        <div className="py-4 flex justify-between items-center">
                            <span className="text-slate-400">Date</span>
                            <span className="text-white font-semibold">{booking.date}</span>
                        </div>
                        <div className="py-4 flex justify-between items-center">
                            <span className="text-slate-400">Time</span>
                            <span className="text-white font-semibold">{booking.time}</span>
                        </div>
                         <div className="py-4 flex justify-between items-center">
                            <span className="text-slate-400">Price</span>
                            <span className="text-emerald-400 font-bold text-lg">${booking.turf.price}/hr</span>
                        </div>
                    </div>
                </div>

                <div className="p-8 flex flex-col sm:flex-row gap-4 bg-slate-800">
                    <button 
                        onClick={() => onNavigate('myBookings')} 
                        className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
                    >
                        View All My Bookings
                    </button>
                    <button 
                        onClick={() => onNavigate('userDashboard')} 
                        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
                    >
                        Book Another Turf
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookingConfirmationPage;
