

import React, { useState, useMemo, useEffect } from 'react';
import { Page, Turf, Booking } from './types';
import { getTurfsFromDB, saveTurfsToDB, getBookingsFromDB, saveBookingsToDB } from './database';
import { auth } from './firebaseConfig';
// FIX: Using Firebase v8 compat imports to resolve module errors.
import firebase from 'firebase/compat/app';


// Page Components
import HomePage from './pages/HomePage';
import UserLoginPage from './pages/UserLoginPage';
import UserSignUpPage from './pages/UserSignUpPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AddOrEditTurfPage from './pages/AddOrEditTurfPage';
import UserDashboardPage from './pages/UserDashboardPage';
import MyBookingsPage from './pages/MyBookingsPage';
import BookingPage from './pages/BookingPage';
import BookingConfirmationPage from './pages/BookingConfirmationPage';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('home');
    const [turfs, setTurfs] = useState<Turf[]>(() => getTurfsFromDB());
    const [selectedTurf, setSelectedTurf] = useState<Turf | null>(null);
    const [editingTurf, setEditingTurf] = useState<Turf | null>(null);
    const [bookings, setBookings] = useState<Booking[]>(() => getBookingsFromDB());
    // FIX: Updated User type to be compatible with Firebase v8/compat.
    const [currentUser, setCurrentUser] = useState<firebase.User | null>(null);
    const [authLoading, setAuthLoading] = useState(true);
    const [latestBooking, setLatestBooking] = useState<Booking | null>(null);

    // Effects to save data to DB whenever it changes
    useEffect(() => { saveTurfsToDB(turfs); }, [turfs]);
    useEffect(() => { saveBookingsToDB(bookings); }, [bookings]);

    // Firebase Auth State Listener
    useEffect(() => {
        // FIX: Switched to v8 compat `onAuthStateChanged` method.
        const unsubscribe = auth.onAuthStateChanged(user => {
            setCurrentUser(user);
            setAuthLoading(false);
        });
        // Cleanup subscription on unmount
        return () => unsubscribe();
    }, []);

    // Effect to reactively navigate user after login/signup
    useEffect(() => {
        // If we have a user and they are on a page meant for logged-out users, redirect them.
        if (currentUser && (currentPage === 'userLogin' || currentPage === 'userSignUp')) {
            setCurrentPage('userDashboard');
        }
    }, [currentUser, currentPage]);

    // --- Handlers ---
    const handleAddTurf = (newTurf: Turf) => {
        setTurfs(prevTurfs => [...prevTurfs, newTurf]);
    };

    const handleUpdateTurf = (updatedTurf: Turf) => {
        setTurfs(prevTurfs => prevTurfs.map(turf => turf.id === updatedTurf.id ? updatedTurf : turf));
        setEditingTurf(null);
    };

    const handleDeleteTurf = (turfId: number) => {
        if (window.confirm("Are you sure you want to delete this turf? This action cannot be undone.")) {
            setTurfs(prevTurfs => prevTurfs.filter(turf => turf.id !== turfId));
        }
    };
    
    const handleEditClick = (turf: Turf) => {
        setEditingTurf(turf);
        setCurrentPage('editTurf');
    };

    const handleUserSignUp = async (email: string, pass: string) => {
        try {
            // FIX: Switched to v8 compat `createUserWithEmailAndPassword` method.
            await auth.createUserWithEmailAndPassword(email, pass);
            // onAuthStateChanged will set the user, and a new useEffect will handle navigation.
        } catch (error: any) {
            alert(`Sign up failed: ${error.message}`);
        }
    };

    const handleUserLogin = async (email: string, pass: string) => {
        try {
            // FIX: Switched to v8 compat `signInWithEmailAndPassword` method.
            await auth.signInWithEmailAndPassword(email, pass);
            // onAuthStateChanged will set the user, and a new useEffect will handle navigation.
        } catch (error: any) {
            alert(`Login failed: ${error.message}`);
        }
    };

    const handleGoogleLogin = async () => {
        // FIX: Switched to v8 compat `GoogleAuthProvider`.
        const provider = new firebase.auth.GoogleAuthProvider();
        try {
            // FIX: Switched to v8 compat `signInWithPopup` method.
            await auth.signInWithPopup(provider);
            // onAuthStateChanged will handle the rest (setting user, navigation)
        } catch (error: any) {
            alert(`Google Sign-In failed: ${error.message}`);
        }
    };
    
    const handleAdminLogin = (email: string, pass: string) => {
        if (email === "adipawar634@gmail.com" && pass === "aditya1234") {
            setCurrentPage('adminDashboard');
        } else {
            alert("Invalid admin credentials.");
        }
    };

    const handleUserLogout = async () => {
        try {
            // FIX: Switched to v8 compat `signOut` method.
            await auth.signOut();
            setCurrentPage('home');
        } catch (error: any) {
            alert(`Logout failed: ${error.message}`);
        }
    }

    const handleSelectTurf = (turf: Turf) => {
        if (!currentUser) {
            alert("Please log in to book a turf.");
            setCurrentPage('userLogin');
            return;
        }
        setSelectedTurf(turf);
        setCurrentPage('booking');
    }

    const handleConfirmBooking = (bookingDetails: { turf: Turf; date: string; time: string; }) => {
        if (!currentUser) {
            alert("You must be logged in to book a turf.");
            setCurrentPage('userLogin');
            return;
        }
        const newBooking: Booking = {
            id: Date.now(),
            userId: currentUser.uid, // Use Firebase UID (string)
            ...bookingDetails,
        };
        setBookings(prevBookings => [...prevBookings, newBooking]);
        setLatestBooking(newBooking);
        setCurrentPage('bookingConfirmation');
    };
    
    const handleBackupData = () => {
        // Note: This backup will not include Firebase users.
        const backupData = { turfs, bookings };
        const jsonString = JSON.stringify(backupData, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const timestamp = new Date().toISOString().slice(0, 19).replace('T', '_').replace(/:/g, '-');
        a.download = `turffdict_backup_${timestamp}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        alert('Data backup has been downloaded!');
    };

    const handleRestoreData = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (window.confirm("Are you sure you want to restore data? This will overwrite current turfs and bookings.")) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const text = e.target?.result as string;
                    const restoredData = JSON.parse(text);
                    // Check for turfs and bookings properties. Users are not restored.
                    if (Array.isArray(restoredData.turfs) && Array.isArray(restoredData.bookings)) {
                        setTurfs(restoredData.turfs);
                        setBookings(restoredData.bookings);
                        alert("Data has been successfully restored!");
                    } else {
                        throw new Error("Invalid backup file format. It must contain 'turfs' and 'bookings' arrays.");
                    }
                } catch (error) {
                    alert(`Failed to restore data. Error: ${(error as Error).message}`);
                }
            };
            reader.readAsText(file);
        }
        event.target.value = '';
    };

    const userBookings = useMemo(() => {
        return currentUser ? bookings.filter(b => b.userId === currentUser.uid) : [];
    }, [bookings, currentUser]);

    if (authLoading) {
        return (
            <div className="bg-slate-900 min-h-screen flex items-center justify-center text-white">
                <p>Loading...</p>
            </div>
        );
    }

    // --- Page Renderer ---
    const renderPage = () => {
        switch (currentPage) {
            case 'userLogin':
                return <UserLoginPage onNavigate={setCurrentPage} onLogin={handleUserLogin} onGoogleLogin={handleGoogleLogin} />;
            case 'userSignUp':
                return <UserSignUpPage onNavigate={setCurrentPage} onSignUp={handleUserSignUp} onGoogleLogin={handleGoogleLogin} />;
            case 'adminLogin':
                return <AdminLoginPage onNavigate={setCurrentPage} onLogin={handleAdminLogin} />;
            case 'adminDashboard':
                return <AdminDashboardPage onNavigate={setCurrentPage} turfs={turfs} bookings={bookings} onEdit={handleEditClick} onDelete={handleDeleteTurf} />;
            case 'addTurf':
                return <AddOrEditTurfPage onNavigate={setCurrentPage} onSave={handleAddTurf} />;
            case 'editTurf':
                return <AddOrEditTurfPage onNavigate={setCurrentPage} onSave={handleUpdateTurf} turfToEdit={editingTurf} />;
            case 'userDashboard':
                 if (!currentUser) return <UserLoginPage onNavigate={setCurrentPage} onLogin={handleUserLogin} onGoogleLogin={handleGoogleLogin} />;
                return <UserDashboardPage turfs={turfs} currentUser={currentUser} onNavigate={setCurrentPage} onSelectTurf={handleSelectTurf} onLogout={handleUserLogout} />;
            case 'myBookings':
                 if (!currentUser) return <UserLoginPage onNavigate={setCurrentPage} onLogin={handleUserLogin} onGoogleLogin={handleGoogleLogin} />;
                return <MyBookingsPage bookings={userBookings} onNavigate={setCurrentPage} />;
            case 'booking':
                 if (!currentUser) return <UserLoginPage onNavigate={setCurrentPage} onLogin={handleUserLogin} onGoogleLogin={handleGoogleLogin} />;
                 if (selectedTurf) return <BookingPage turf={selectedTurf} bookings={bookings} onNavigate={setCurrentPage} onConfirmBooking={handleConfirmBooking} />;
                 // Fallback to dashboard if no turf is selected
                 return <UserDashboardPage turfs={turfs} currentUser={currentUser} onNavigate={setCurrentPage} onSelectTurf={handleSelectTurf} onLogout={handleUserLogout} />;
            case 'bookingConfirmation':
                return <BookingConfirmationPage booking={latestBooking} onNavigate={setCurrentPage} />;
            case 'home':
            default:
                return <HomePage onNavigate={setCurrentPage} turfs={turfs} onSelectTurf={handleSelectTurf} currentUser={currentUser} />;
        }
    };

    return <div className="bg-slate-900 min-h-screen text-slate-200">{renderPage()}</div>;
};

export default App;