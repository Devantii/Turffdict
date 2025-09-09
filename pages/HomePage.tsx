

import React from 'react';
import { Page, Turf } from '../types';
// FIX: Updated the User type import to be compatible with Firebase v8/compat.
import type firebase from 'firebase/compat/app';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TurfCard from '../components/TurfCard';
import { CalendarIcon, ClockIcon, UserGroupIcon } from '../components/Icons';

interface HomePageProps {
    onNavigate: (page: Page) => void;
    onSelectTurf: (turf: Turf) => void;
    turfs: Turf[];
    currentUser: firebase.User | null;
}

const HomePage = ({ onNavigate, onSelectTurf, turfs, currentUser }: HomePageProps) => {
    
    const handleScrollToTurfs = () => {
        const section = document.getElementById('turfs-section');
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
    <div className="bg-slate-900 text-white font-sans animate-fade-in">
        <Header currentUser={currentUser} onNavigate={onNavigate} />

        <main>
            {/* Hero Section */}
            <section
                className="relative min-h-screen flex items-center justify-center text-center p-4"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=2940&auto=format&fit=crop')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed'
                }}
            >
                <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
                <div className="relative z-5 w-full max-w-4xl">
                    <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
                        Book Your Game, Anytime.
                    </h2>
                    <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                        Welcome to Turffdict, the easiest way to find and book football turfs near you. Get real-time availability and secure your spot on the field in just a few clicks.
                    </p>
                    <button 
                      onClick={handleScrollToTurfs}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-emerald-500/20 inline-block"
                    >
                      View Available Turfs
                    </button>
                </div>
            </section>

             {/* Available Turfs Section */}
            <section id="turfs-section" className="py-20 bg-slate-900">
                <div className="container mx-auto px-6 text-center">
                    <h3 className="text-3xl md:text-4xl font-bold mb-12">Available Turfs</h3>
                    {turfs.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
                            {turfs.map((turf) => (
                               <TurfCard key={turf.id} turf={turf} onBookNow={onSelectTurf} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-slate-400 text-lg bg-slate-800/50 py-8 px-4 rounded-lg">No turfs have been added yet. Check back soon!</p>
                    )}
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-slate-800/50">
                <div className="container mx-auto px-6">
                    <h3 className="text-3xl md:text-4xl font-bold mb-12 text-center">Why Choose Us?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="bg-slate-800 p-8 rounded-xl border border-slate-700">
                            <CalendarIcon />
                            <h4 className="text-xl font-bold mb-2">Instant Booking</h4>
                            <p className="text-slate-400">No calls, no waiting. See available slots and book your turf in real-time, 24/7.</p>
                        </div>
                        <div className="bg-slate-800 p-8 rounded-xl border border-slate-700">
                            <ClockIcon />
                            <h4 className="text-xl font-bold mb-2">Flexible Timings</h4>
                            <p className="text-slate-400">From early morning kick-offs to late-night matches, find a time that works for you.</p>
                        </div>
                        <div className="bg-slate-800 p-8 rounded-xl border border-slate-700">
                           <UserGroupIcon />
                            <h4 className="text-xl font-bold mb-2">For Everyone</h4>
                            <p className="text-slate-400">Whether it's a friendly match, a corporate event, or a tournament, we've got you covered.</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
        
        <Footer />
    </div>
);
}
export default HomePage;