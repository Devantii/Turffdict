import React, { useState, useMemo } from 'react';
import { Page, Turf, Booking } from '../types';
import { ArrowLeftIcon, LocationMarkerIcon } from '../components/Icons';

interface BookingPageProps {
    turf: Turf;
    bookings: Booking[];
    onNavigate: (page: Page) => void;
    onConfirmBooking: (bookingDetails: { turf: Turf; date: string; time: string; }) => void;
}

const BookingPage = ({ turf, bookings, onNavigate, onConfirmBooking }: BookingPageProps) => {
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');

    const dates = useMemo(() => {
        const d = [];
        const today = new Date();
        for (let i = 0; i < 14; i++) { // Generate next 14 days
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            d.push({
                iso: date.toISOString().split('T')[0],
                day: date.toLocaleDateString('en-US', { weekday: 'short' }),
                date: date.getDate()
            });
        }
        return d;
    }, []);

    const ALL_TIMES = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"];

    const bookedTimes = useMemo(() => {
        if (!selectedDate) return [];
        return bookings
            .filter(b => b.turf.id === turf.id && b.date === selectedDate)
            .map(b => b.time);
    }, [selectedDate, turf.id, bookings]);

    const handleDateSelect = (dateIso: string) => {
        setSelectedDate(dateIso);
        setSelectedTime('');
    };

    const handleBookingConfirm = () => {
        if (!selectedDate || !selectedTime) {
            alert("Please select both a date and a time slot.");
            return;
        }
        onConfirmBooking({ turf, date: selectedDate, time: selectedTime });
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 animate-fade-in">
            <button
                onClick={() => onNavigate('userDashboard')}
                className="absolute top-6 left-6 flex items-center text-slate-300 hover:text-white transition-colors z-20">
                <ArrowLeftIcon />
                Back to Dashboard
            </button>
            <div className="w-full max-w-4xl bg-slate-800 rounded-2xl border border-slate-700 flex flex-col md:flex-row overflow-hidden shadow-2xl shadow-slate-900/50">
                <div className="md:w-1/2">
                    <img src={turf.imageUrl} alt={turf.name} className="w-full h-64 md:h-full object-cover" />
                </div>
                <div className="md:w-1/2 p-8 flex flex-col">
                    <h2 className="text-3xl font-bold mb-2 text-white">{turf.name}</h2>
                    <p className="text-slate-400 mb-4 flex items-center"><LocationMarkerIcon /> {turf.location}</p>
                    <p className="text-4xl font-bold text-emerald-400 mb-8">${turf.price}<span className="text-lg font-normal text-slate-400">/hr</span></p>
                    
                    <div className="space-y-6 flex-grow">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-3">1. Select Date</label>
                            <div className="horizontal-scrollbar flex overflow-x-auto space-x-3 pb-2 -mx-1 px-1">
                                {dates.map(({ iso, day, date }) => (
                                    <button 
                                        key={iso} 
                                        onClick={() => handleDateSelect(iso)}
                                        className={`flex-shrink-0 text-center rounded-lg p-3 w-16 transition-all duration-200 border-2 ${selectedDate === iso ? 'bg-emerald-500 text-white border-emerald-500 shadow-lg scale-105' : 'bg-slate-700 border-transparent hover:border-slate-500'}`}
                                    >
                                        <span className="block text-xs font-bold uppercase">{day}</span>
                                        <span className="block text-xl font-semibold">{date}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {selectedDate && (
                            <div className="animate-fade-in">
                                <label className="block text-sm font-medium text-slate-300 mb-3">2. Select Time</label>
                                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                    {ALL_TIMES.map(time => {
                                        const isBooked = bookedTimes.includes(time);
                                        const isSelected = selectedTime === time;
                                        return (
                                            <button 
                                                key={time}
                                                onClick={() => setSelectedTime(time)}
                                                disabled={isBooked}
                                                className={`p-3 text-center rounded-md transition-all duration-200 text-sm font-semibold border ${isBooked ? 'bg-slate-700 text-slate-500 cursor-not-allowed line-through border-slate-600' : isSelected ? 'bg-emerald-500 text-white border-emerald-500 scale-105 shadow-lg' : 'bg-slate-700/50 border-slate-600 hover:border-emerald-500 hover:text-emerald-400'}`}
                                            >
                                                {time}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                    
                    <button 
                        onClick={handleBookingConfirm} 
                        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 mt-8 disabled:bg-slate-600 disabled:cursor-not-allowed transform hover:scale-105 shadow-lg shadow-emerald-500/20" 
                        disabled={!selectedDate || !selectedTime}
                    >
                        Confirm Booking
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
