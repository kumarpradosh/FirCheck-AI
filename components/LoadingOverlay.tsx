import React, { useEffect, useState } from 'react';

const MESSAGES = [
    "Analyzing body pose...",
    "Scanning garment texture...",
    "Fitting the outfit...",
    "Adjusting lighting & shadows...",
    "Polishing the final look..."
];

export const LoadingOverlay: React.FC = () => {
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex(prev => (prev + 1) % MESSAGES.length);
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center p-8 text-center w-full h-full min-h-[300px]">
            <div className="relative mb-8">
                {/* Outer spinning ring */}
                <div className="w-24 h-24 rounded-full border-4 border-slate-700 border-t-indigo-500 animate-spin"></div>
                {/* Inner pulsing circle */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-indigo-500/20 rounded-full animate-pulse flex items-center justify-center">
                    <div className="w-8 h-8 bg-indigo-500 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.6)]"></div>
                </div>
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2 animate-pulse">Generating Look</h3>
            <p className="text-slate-400 text-sm min-h-[20px] transition-all duration-500 ease-in-out">
                {MESSAGES[messageIndex]}
            </p>
        </div>
    );
};
