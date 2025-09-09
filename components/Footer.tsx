import React from 'react';

const Footer = () => (
    <footer className="bg-slate-900/80 border-t border-slate-800 py-6">
        <div className="container mx-auto text-center text-slate-500">
            <p>&copy; {new Date().getFullYear()} Turffdict. All Rights Reserved.</p>
        </div>
    </footer>
);

export default Footer;