

import React from 'react';
import { Page } from '../types';
// FIX: Updated the User type import to be compatible with Firebase v8/compat.
import type firebase from 'firebase/compat/app';

interface HeaderProps {
    currentUser: firebase.User | null;
    onNavigate: (page: Page) => void;
}

const Header = ({ currentUser, onNavigate }: HeaderProps) => (
    <header className="absolute top-0 left-0 w-full z-10 p-4 md:p-6 bg-gradient-to-b from-black/50 to-transparent">
        <div className="container mx-auto flex justify-between items-center">
            <h1 
                className="text-2xl md:text-3xl font-bold text-white tracking-wider cursor-pointer"
                onClick={() => onNavigate('home')}
            >
                Turffdict
            </h1>
            <div className="flex items-center gap-4">
                 {currentUser ? (
                     <button 
                        onClick={() => onNavigate('userDashboard')}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-6 rounded-full text-sm transition-all duration-300 transform hover:scale-105 shadow-lg shadow-emerald-500/20">
                        My Dashboard
                    </button>
                 ) : (
                    <button 
                        onClick={() => onNavigate('userLogin')}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-6 rounded-full text-sm transition-all duration-300 transform hover:scale-105 shadow-lg shadow-emerald-500/20">
                        User Login
                    </button>
                 )}
                <button 
                    onClick={() => onNavigate('adminLogin')}
                    className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-6 rounded-full text-sm transition-all duration-300 transform hover:scale-105 shadow-lg shadow-slate-900/30">
                    Admin Login
                </button>
            </div>
        </div>
    </header>
);

export default Header;