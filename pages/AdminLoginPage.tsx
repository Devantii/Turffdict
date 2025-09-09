import React from 'react';
import { Page } from '../types';
import { ArrowLeftIcon } from '../components/Icons';

interface AdminLoginPageProps {
    onNavigate: (page: Page) => void;
    onLogin: (email: string, pass: string) => void;
}

const AdminLoginPage = ({ onNavigate, onLogin }: AdminLoginPageProps) => (
    <div className="min-h-screen flex items-center justify-center p-4 animate-fade-in bg-slate-900">
        <button
            onClick={() => onNavigate('home')}
            className="absolute top-6 left-6 flex items-center text-slate-300 hover:text-white transition-colors z-20">
            <ArrowLeftIcon />
            Back to Home
        </button>
        <div className="w-full max-w-md bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-2xl shadow-slate-900/50">
            <h2 className="text-3xl font-bold mb-6 text-white text-center">Admin Login</h2>
            <form className="space-y-6 text-left" onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                onLogin(formData.get('email') as string, formData.get('password') as string);
            }}>
                <div>
                    <label htmlFor="admin-email" className="block text-sm font-medium text-slate-300 mb-2">Admin Email</label>
                    <input type="email" id="admin-email" name="email" required className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors hover:border-slate-500" placeholder="admin@example.com" />
                </div>
                <div>
                    <label htmlFor="admin-password" className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                    <input type="password" id="admin-password" name="password" required className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors hover:border-slate-500" placeholder="••••••••" />
                </div>
                <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg shadow-cyan-600/20">
                    Admin Login
                </button>
            </form>
        </div>
    </div>
);

export default AdminLoginPage;
