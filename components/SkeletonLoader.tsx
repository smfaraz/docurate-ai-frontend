import React from 'react';

const Shimmer: React.FC = () => (
    <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
);

const SkeletonBox: React.FC<{ className?: string }> = ({ className }) => (
    <div className={`relative overflow-hidden rounded-md bg-[#C5B7AC]/50 ${className}`}>
        <Shimmer />
    </div>
);


const SkeletonLoader: React.FC = () => {
    return (
        <div className="bg-white rounded-xl shadow-lg p-6 animate-fade-in w-full">
             <div className="pb-4 border-b border-[#f0e9e4] mb-5">
                <SkeletonBox className="h-8 w-1/2" />
             </div>
            <div className="space-y-5">
                <SkeletonBox className="h-16 w-full rounded-lg" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-[#fdf9f6] border border-[#f0e9e4] p-4 rounded-lg space-y-2">
                        <SkeletonBox className="h-4 w-1/3" />
                        <SkeletonBox className="h-8 w-1/2" />
                    </div>
                    <div className="bg-[#fdf9f6] border border-[#f0e9e4] p-4 rounded-lg md:col-span-2 space-y-2">
                        <SkeletonBox className="h-4 w-1/3" />
                        <SkeletonBox className="h-5 w-full" />
                         <SkeletonBox className="h-5 w-5/6" />
                    </div>
                </div>

                <div>
                     <div className="mt-6 mb-4">
                        <SkeletonBox className="h-7 w-1/3" />
                     </div>
                    <div className="space-y-4">
                        <div className="bg-white p-5 rounded-lg shadow-sm border border-[#f0e9e4] space-y-4">
                            <SkeletonBox className="h-4 w-1/4" />
                            <SkeletonBox className="h-12 w-full" />
                            <SkeletonBox className="h-4 w-1/4" />
                            <SkeletonBox className="h-5 w-full" />
                        </div>
                         <div className="bg-white p-5 rounded-lg shadow-sm border border-[#f0e9e4] space-y-4">
                            <SkeletonBox className="h-4 w-1/4" />
                            <SkeletonBox className="h-12 w-full" />
                            <SkeletonBox className="h-4 w-1/4" />
                            <SkeletonBox className="h-5 w-full" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SkeletonLoader;