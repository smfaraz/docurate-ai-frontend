// components/HomePage.tsx

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, Box } from '@react-three/drei';
import PastelScene from './PastelScene'; // Our new 3D scene
import { SparklesIcon, CheckCircleIcon, ChatBubbleLeftRightIcon } from './Icons'; // Import necessary icons

interface HomePageProps {
  onLaunchApp: () => void;
}

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200/80 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
    <div className="h-24 w-24 mx-auto mb-4">
        <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
            <ambientLight intensity={1.5} />
            <directionalLight position={[5, 5, 5]} intensity={1} />
            <Suspense fallback={null}>{icon}</Suspense>
        </Canvas>
    </div>
    <h3 className="text-xl text-center font-bold text-[#564433] mb-2">{title}</h3>
    <p className="text-gray-500 leading-relaxed text-center">{children}</p>
  </div>
);

const HowItWorksStep: React.FC<{ number: string; title: string; children: React.ReactNode }> = ({ number, title, children }) => (
  <div className="flex">
    <div className="flex flex-col items-center mr-6">
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#a7c7e7] text-white font-bold text-xl pastel-shadow">
        {number}
      </div>
      <div className="w-px h-full bg-[#a7c7e7]/50"></div>
    </div>
    <div className="pb-10">
      <h3 className="text-xl font-bold text-[#564433] mb-2">{title}</h3>
      <p className="text-gray-500">{children}</p>
    </div>
  </div>
);

const HomePage: React.FC<HomePageProps> = ({ onLaunchApp }) => {
  return (
    <div className="min-h-screen font-sans text-[#564433] bg-[#fdf9f6] relative overflow-x-hidden">
        <main className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
          {/* Hero Section */}
          <section className="text-center h-screen flex flex-col justify-center items-center -mt-16">
            <div className="absolute inset-0 w-full h-full z-0 opacity-40">
              <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
                <ambientLight intensity={1} />
                <directionalLight position={[10, 10, 5]} intensity={1.5} />
                <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#e1b3d7" />
                <Suspense fallback={null}>
                  <PastelScene />
                </Suspense>
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
              </Canvas>
            </div>

            <div className="relative z-10 p-4 rounded-xl">
                 <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-[#564433] pb-4 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
                    From Dense Docs to Clear Decisions.
                 </h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-gray-500 leading-8 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                  Stop scanning, start knowing. Our AI reads the fine print, providing instant, evidence-backed answers to your toughest questions.
                </p>

                {/* --- NEW KEY BENEFITS SECTION --- */}
                <div className="mt-10 flex justify-center items-center gap-x-8 sm:gap-x-12 animate-fade-in-up" style={{ animationDelay: '450ms' }}>
                    <div className="flex items-center text-gray-600">
                        <SparklesIcon className="h-6 w-6 text-[#a7c7e7]" />
                        <span className="ml-2 font-medium">Instant Analysis</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                        <CheckCircleIcon className="h-6 w-6 text-[#a7c7e7]" />
                        <span className="ml-2 font-medium">Evidence-Backed</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                        <ChatBubbleLeftRightIcon className="h-6 w-6 text-[#a7c7e7]" />
                        <span className="ml-2 font-medium">Natural Language</span>
                    </div>
                </div>


                <div className="mt-12 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
                    <button
                        onClick={onLaunchApp}
                        className="bg-[#603F26] text-white font-bold py-3 px-8 rounded-lg text-lg transform transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#a7c7e7]/50 pastel-shadow"
                    >
                        Launch Analyzer
                    </button>
                </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="pb-20">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold tracking-tight text-[#564433]">Core Capabilities</h2>
              <p className="mt-3 text-lg text-gray-500">Unlock efficiency and clarity like never before.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              <FeatureCard title="AI-Powered Analysis" icon={
                <Box args={[1,1,1]}><meshStandardMaterial color="#a7c7e7" roughness={0.8} metalness={0.1} /></Box>
              }>
                Leverages advanced LLMs to comprehend complex language, rules, and clauses.
              </FeatureCard>
              <FeatureCard title="Natural Language Queries" icon={
                  <Sphere args={[0.8, 32, 32]}><meshStandardMaterial color="#b2d8d8" roughness={0.8} metalness={0.1} /></Sphere>
              }>
                No complex search terms. Ask questions as if you were talking to an expert.
              </FeatureCard>
              <FeatureCard title="Structured Responses" icon={
                 <Box args={[1.2, 0.8, 0.4]}><meshStandardMaterial color="#e1b3d7" roughness={0.8} metalness={0.1} /></Box>
              }>
                Receive clear decisions with summaries, backed by exact clause references.
              </FeatureCard>
              <FeatureCard title="Secure & Private" icon={
                 <Sphere args={[0.7, 8, 8]}><meshStandardMaterial color="#ffdac1" roughness={0.8} metalness={0.1} /></Sphere>
              }>
                Your documents are processed securely. All parsing happens directly in your browser.
              </FeatureCard>
            </div>
          </section>

          {/* How It Works Section */}
          <section className="py-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold tracking-tight text-[#564433]">Simple as 1-2-3</h2>
              <p className="mt-3 text-lg text-gray-500">Get started in under a minute.</p>
            </div>
            <div className="max-w-2xl mx-auto">
              <HowItWorksStep number="1" title="Upload Your Document">
                Drag and drop or select a PDF policy, contract, or any other document.
              </HowItWorksStep>
              <HowItWorksStep number="2" title="Ask Your Question">
                Type a query in plain English. For example, "Is knee surgery covered?"
              </HowItWorksStep>
              <HowItWorksStep number="3" title="Receive Instant Analysis">
                Get a structured response with a clear decision, summary, and justifications.
              </HowItWorksStep>
            </div>
          </section>
        </main>
        
        {/* --- UPDATED FOOTER --- */}
        <footer className="py-8 border-t border-gray-200/80">
          <div className="max-w-6xl mx-auto px-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
             <div className="flex items-center mb-4 sm:mb-0">
                <img src="/logo.png" alt="DocurateAI" className="h-8 w-auto mr-3 opacity-60" />
                <span>© {new Date().getFullYear()} DocurateAI. All Rights Reserved.</span>
             </div>
             <div>
                <span>Powered by <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer" className="font-medium hover:text-[#a7c7e7] transition-colors">Google Gemini</a></span>
             </div>
          </div>
        </footer>
      </div>
  );
};

export default HomePage;