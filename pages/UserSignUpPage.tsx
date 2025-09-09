import React from 'react';
import { Page } from '../types';
import { ArrowLeftIcon, GoogleIcon } from '../components/Icons';

interface UserSignUpPageProps {
    onNavigate: (page: Page) => void;
    onSignUp: (email: string, pass: string) => void;
    onGoogleLogin: () => void;
}

const UserSignUpPage = ({ onNavigate, onSignUp, onGoogleLogin }: UserSignUpPageProps) => (
    <div className="min-h-screen flex items-center justify-center p-4 animate-fade-in bg-slate-900">
        <button
            onClick={() => onNavigate('home')}
            className="absolute top-6 left-6 flex items-center text-slate-300 hover:text-white transition-colors z-20">
            <ArrowLeftIcon />
            Back to Home
        </button>
        <div className="w-full max-w-md bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-2xl shadow-slate-900/50">
            <h2 className="text-3xl font-bold mb-6 text-white text-center">Create an Account</h2>
            <form className="space-y-4 text-left" onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                onSignUp(formData.get('email') as string, formData.get('password') as string);
            }}>
                <div>
                    <label htmlFor="signup-email" className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                    <input type="email" id="signup-email" name="email" required className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors hover:border-slate-500" placeholder="you@example.com" />
                </div>
                <div>
                    <label htmlFor="signup-password" className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                    <input type="password" id="signup-password" name="password" required className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors hover:border-slate-500" placeholder="••••••••" />
                </div>
                <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg shadow-emerald-500/20">
                    Sign Up
                </button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-slate-600" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-slate-800 px-2 text-slate-400">OR</span>
              </div>
            </div>

            <button
                onClick={onGoogleLogin}
                className="w-full flex justify-center items-center bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
                <GoogleIcon />
                Sign up with Google
            </button>

            <p className="text-sm text-slate-400 text-center pt-6">
                Already have an account? <button type="button" onClick={() => onNavigate('userLogin')} className="font-medium text-emerald-400 hover:text-emerald-300 bg-transparent border-none p-0">Login</button>
            </p>
        </div>
    </div>
);

export default UserSignUpPage;