// components/PastelScene.tsx

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Torus, Box, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const PastelShape = ({ shape, color, position, rotationSpeed }) => {
    const ref = useRef<THREE.Mesh>(null!);
    useFrame((_, delta) => {
        if (ref.current) {
            ref.current.rotation.x += delta * rotationSpeed.x;
            ref.current.rotation.y += delta * rotationSpeed.y;
        }
    });

    const commonProps = {
        position,
        ref,
    };

    return (
        <group {...commonProps}>
            {shape === 'torus' && <Torus args={[1, 0.3, 16, 100]}><meshStandardMaterial color={color} roughness={0.7} metalness={0.1} /></Torus>}
            {shape === 'box' && <Box args={[1.5, 1.5, 1.5]}><meshStandardMaterial color={color} roughness={0.7} metalness={0.1} /></Box>}
            {shape === 'sphere' && <Sphere args={[1, 32, 32]}><meshStandardMaterial color={color} roughness={0.7} metalness={0.1} /></Sphere>}
        </group>
    );
};


const PastelScene = () => {
    return (
        <group>
            <PastelShape 
                shape="torus" 
                color="#A67B5B" // Pastel Blue
                position={[-3, 1, -2]} 
                rotationSpeed={{ x: 0.25, y: 0.3 }}
            />
            <PastelShape 
                shape="box" 
                color="#A04747" // Pastel Pink/Mauve
                position={[3, -1, 0]} 
                rotationSpeed={{ x: 0.35, y: 0.2 }}
            />
            <PastelShape 
                shape="sphere" 
                color="#b2d8d8" // Pastel Green
                position={[0, 0, 2]} 
                rotationSpeed={{ x: 0.2, y: 0.1 }}
            />
        </group>
    );
};

export default PastelScene;