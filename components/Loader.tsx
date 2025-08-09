// components/Loader.tsx

import React from 'react';
import SoftRotatingShape from './SoftRotatingShape';

const Loader: React.FC<{ message: string }> = ({ message }) => {
    return (
        <div className="flex flex-col items-center justify-center p-8 text-center text-[#918573]">
            <SoftRotatingShape className="mb-2" />
            <p className="text-lg font-medium text-[#564433]">{message}</p>
            <p className="text-sm">Please wait a moment...</p>
        </div>
    );
};

export default Loader;