
import React from 'react';
import { Page, Turf } from '../types';
// FIX: Updated the User type import to be compatible with Firebase v8/compat.
import type firebase from 'firebase/compat/app';
import TurfCard from '../components/TurfCard';

interface UserDashboardPageProps {
    turfs: Turf[];
    onNavigate: (page: Page) => void;
    onSelectTurf: (turf: Turf) => void;
    onLogout: () => void;
    currentUser: firebase.User | null;
}

const UserDashboardPage = ({ turfs, onNavigate, onSelectTurf, onLogout, currentUser }: UserDashboardPageProps) => (
    <div className="min-h-screen text-white p-4 sm:p-6 md:p-8 animate-fade-in">
        <header className="container mx-auto flex flex-wrap justify-between items-center mb-10 gap-4">
            <div>
                 <h2 className="text-3xl font-bold">Welcome, Player!</h2>
                 <p className="text-slate-400">{currentUser?.email}</p>
            </div>
            <div className="flex items-center gap-4">
                 <button
                    onClick={() => onNavigate('myBookings')}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-emerald-500/20">
                    My Bookings
                </button>
                <button
                    onClick={onLogout}
                    className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-slate-900/30">
                    Logout
                </button>
            </div>
        </header>
        <main className="container mx-auto">
            <h3 className="text-2xl font-bold mb-8 text-center">Available Turfs for Booking</h3>
            {turfs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
                    {turfs.map((turf) => (
                        <TurfCard key={turf.id} turf={turf} onBookNow={onSelectTurf} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-slate-800/50 rounded-lg">
                    <p className="text-slate-400 text-lg">No turfs are available right now. Please check back later.</p>
                </div>
            )}
        </main>
    </div>
);

export default UserDashboardPage;