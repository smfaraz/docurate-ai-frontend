// components/SoftRotatingShape.tsx

import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Torus } from '@react-three/drei';
import * as THREE from 'three';

const Shape: React.FC<{ color: string }> = ({ color }) => {
    const meshRef = useRef<THREE.Mesh>(null!);
    useFrame((_, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.7;
            meshRef.current.rotation.y += delta * 0.8;
        }
    });
    return (
        <Torus ref={meshRef} args={[1, 0.4, 16, 100]}>
            {/* A soft, matte material for a gentle look */}
            <meshStandardMaterial color={color} roughness={0.8} metalness={0.1} />
        </Torus>
    );
}

const SoftRotatingShape: React.FC<{className?: string, color?: string}> = ({ className, color = '#a7c7e7' }) => {
    return (
        <div className={`w-24 h-24 ${className}`}>
            <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
                <ambientLight intensity={1.75} />
                <directionalLight position={[5, 5, 5]} intensity={1} />
                <Suspense fallback={null}>
                    <Shape color={color} />
                </Suspense>
            </Canvas>
        </div>
    );
};

export default SoftRotatingShape;