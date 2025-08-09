// components/Header.tsx
import React from 'react';

interface HeaderProps {
    /**
     * Optional click handler for the logo. Useful for SPA navigation to reset the view or return home.
     */
    onLogoClick?: () => void;
}

/**
 * A responsive, sticky header component for the application.
 * It displays the company logo and is designed to sit cleanly above the main content area.
 * The semi-transparent, blurred background provides a modern look as content scrolls beneath it.
 */
const Header: React.FC<HeaderProps> = ({ onLogoClick }) => {
    return (
        <header className="w-full bg-white/90 backdrop-blur-lg sticky top-0 z-30 border-b border-gray-200/80 animate-fade-in-down">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-start h-20">
                    <button
                        onClick={onLogoClick}
                        className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#a7c7e7] rounded-md p-1"
                        aria-label="Return to homepage"
                    >
                        <img
                            className="h-10 w-auto" // Using h-10 for a prominent but not overpowering size
                            src="/logo.png" // Assumes the logo image is in the public folder
                            alt="DocurateAI Logo"
                        />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;