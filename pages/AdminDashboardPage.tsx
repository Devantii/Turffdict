import React, { useMemo } from 'react';
import { Page, Turf, Booking } from '../types';
import { PlusIcon } from '../components/Icons';

interface AdminDashboardPageProps {
    onNavigate: (page: Page) => void;
    turfs: Turf[];
    bookings: Booking[];
    onEdit: (turf: Turf) => void;
    onDelete: (turfId: number) => void;
}

const AdminDashboardPage = ({ onNavigate, turfs, bookings, onEdit, onDelete }: AdminDashboardPageProps) => {

    const monthlyRevenue = useMemo(() => {
        const revenueByMonth: { [key: string]: number } = {};
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

        bookings.forEach(booking => {
            const date = new Date(booking.date);
            const month = date.getMonth();
            const year = date.getFullYear();
            const monthKey = `${monthNames[month]} ${year}`;
            
            const price = parseFloat(booking.turf.price);
            if (!isNaN(price)) {
                revenueByMonth[monthKey] = (revenueByMonth[monthKey] || 0) + price;
            }
        });
        
        const uniqueMonths = [...new Set(bookings.map(b => {
            const date = new Date(b.date);
            return `${date.getFullYear()}-${String(date.getMonth()).padStart(2, '0')}`;
        }))].sort();

        return uniqueMonths.map(ym => {
            const [year, monthNum] = ym.split('-').map(Number);
            const monthName = monthNames[monthNum];
            const monthKey = `${monthName} ${year}`;
            return {
                month: monthKey,
                revenue: revenueByMonth[monthKey] || 0
            };
        });
    }, [bookings]);

    const maxRevenue = useMemo(() => {
        if (monthlyRevenue.length === 0) return 0;
        return Math.max(...monthlyRevenue.map(d => d.revenue));
    }, [monthlyRevenue]);


    return (
        <div className="min-h-screen text-white p-4 sm:p-6 md:p-8 animate-fade-in">
            <header className="container mx-auto flex flex-wrap justify-between items-center mb-10 gap-4">
                <h2 className="text-3xl font-bold">Admin Dashboard</h2>
                <div className="flex flex-wrap items-center gap-4">
                     <button 
                        onClick={() => onNavigate('addTurf')}
                        className="flex items-center bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-emerald-500/20">
                        <PlusIcon />
                        Add New Turf
                    </button>
                    <button 
                        onClick={() => onNavigate('home')}
                        className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-slate-900/30">
                        Logout
                    </button>
                </div>
            </header>
            
            <main className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Turfs Table */}
                <div className="lg:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                    <h3 className="text-xl font-semibold mb-4">Manage Turfs</h3>
                    {turfs.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="border-b border-slate-600">
                                    <tr>
                                        <th className="p-4 text-sm font-semibold text-slate-400">Name</th>
                                        <th className="p-4 text-sm font-semibold text-slate-400">Location</th>
                                        <th className="p-4 text-sm font-semibold text-slate-400">Price</th>
                                        <th className="p-4 text-sm font-semibold text-slate-400 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {turfs.map(turf => (
                                        <tr key={turf.id} className="border-b border-slate-700/50 hover:bg-slate-800 transition-colors">
                                            <td className="p-4 font-medium text-white">{turf.name}</td>
                                            <td className="p-4 text-slate-300">{turf.location}</td>
                                            <td className="p-4 font-semibold text-emerald-400">${turf.price}</td>
                                            <td className="p-4 text-right">
                                                <button onClick={() => onEdit(turf)} className="text-cyan-400 hover:text-cyan-300 font-medium">Edit</button>
                                                <button onClick={() => onDelete(turf.id)} className="text-red-500 hover:text-red-400 font-medium ml-4">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="text-slate-400 text-center py-8">No turfs added yet. Click "Add New Turf" to get started.</p>
                    )}
                </div>

                {/* Monthly Revenue Chart */}
                <div className="lg:col-span-1 bg-slate-800/50 border border-slate-700 rounded-xl p-6 self-start">
                     <h3 className="text-xl font-semibold mb-6">Monthly Revenue</h3>
                     {monthlyRevenue.length > 0 && maxRevenue > 0 ? (
                        <div className="flex items-end justify-center h-64 gap-4 border-l border-b border-slate-600 pl-4 pb-2">
                            {monthlyRevenue.map(({ month, revenue }) => (
                                <div key={month} className="flex flex-col items-center justify-end h-full flex-1 group relative">
                                    <div className="absolute -top-6 text-center w-full">
                                        <span className="text-xs font-bold text-white bg-slate-900/50 px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                                            ${revenue.toFixed(2)}
                                        </span>
                                    </div>
                                    <div 
                                        className="w-full bg-emerald-500 hover:bg-emerald-400 rounded-t-sm transition-all duration-300" 
                                        style={{ height: `${(revenue / maxRevenue) * 100}%` }}
                                    />
                                    <span className="text-xs text-slate-400 mt-2 absolute -bottom-6">{month.split(' ')[0]}</span>
                                </div>
                            ))}
                        </div>
                     ) : (
                        <p className="text-slate-400 text-center py-8">No booking data available to display revenue.</p>
                     )}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboardPage;