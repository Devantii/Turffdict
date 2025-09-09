import React, { useState } from 'react';
import { Page, Turf } from '../types';
import { ArrowLeftIcon } from '../components/Icons';

interface AddOrEditTurfPageProps {
    onNavigate: (page: Page) => void;
    onSave: (turf: Omit<Turf, 'id'> & { id?: number }) => void;
    turfToEdit?: Turf | null;
}

const AddOrEditTurfPage = ({ onNavigate, onSave, turfToEdit }: AddOrEditTurfPageProps) => {
    const isEditing = !!turfToEdit;
    const [imagePreview, setImagePreview] = useState<string | null>(turfToEdit?.imageUrl || null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) { // 2MB limit
                alert("File is too large. Please upload an image smaller than 2MB.");
                e.target.value = '';
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => { setImagePreview(reader.result as string); };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const finalImageUrl = imagePreview || turfToEdit?.imageUrl;

        if (!finalImageUrl) {
            alert('An image is required.');
            return;
        }

        const savedTurf: Omit<Turf, 'id'> & { id?: number } = {
            id: isEditing ? turfToEdit.id : Date.now(),
            name: formData.get('name') as string,
            location: formData.get('location') as string,
            price: formData.get('price') as string,
            imageUrl: finalImageUrl,
            description: formData.get('description') as string,
        };
        
        onSave(savedTurf);
        onNavigate('adminDashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 animate-fade-in">
            <button
                onClick={() => onNavigate('adminDashboard')}
                className="absolute top-6 left-6 flex items-center text-slate-300 hover:text-white transition-colors z-20">
                <ArrowLeftIcon />
                Back to Dashboard
            </button>
            <div className="w-full max-w-lg bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-2xl shadow-slate-900/50">
                <h2 className="text-3xl font-bold mb-6 text-white text-center">{isEditing ? 'Edit Turf' : 'Add a New Turf'}</h2>
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Turf Name</label>
                        <input type="text" id="name" name="name" required defaultValue={turfToEdit?.name} className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                    </div>
                    <div>
                        <label htmlFor="location" className="block text-sm font-medium text-slate-300 mb-2">Location</label>
                        <input type="text" id="location" name="location" required defaultValue={turfToEdit?.location} className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                    </div>
                    <div>
                        <label htmlFor="price" className="block text-sm font-medium text-slate-300 mb-2">Price (per hour)</label>
                        <input type="number" id="price" name="price" required defaultValue={turfToEdit?.price} className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                    </div>
                     <div>
                        <label htmlFor="imageUrl" className="block text-sm font-medium text-slate-300 mb-2">Turf Image</label>
                        {imagePreview && <img src={imagePreview} alt="Turf preview" className="w-full h-48 object-cover rounded-lg mb-4 border border-slate-600" />}
                        <input 
                            type="file" 
                            id="imageUrl" 
                            name="imageUrl" 
                            accept="image/png, image/jpeg, image/webp"
                            onChange={handleImageChange}
                            className="w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-100 file:text-emerald-700 hover:file:bg-emerald-200 cursor-pointer"
                        />
                         <p className="text-xs text-slate-500 mt-1">Upload a PNG, JPG, or WEBP file (max 2MB).</p>
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                        <textarea id="description" name="description" rows={3} required defaultValue={turfToEdit?.description} className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-emerald-500/20 mt-6">
                        {isEditing ? 'Save Changes' : 'Add Turf'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddOrEditTurfPage;
