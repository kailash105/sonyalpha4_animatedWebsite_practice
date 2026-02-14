"use client";

import { useState } from "react";
import ScrollCanvas from "@/components/ScrollCanvas";
import TextContainer from "@/components/TextContainer";
import LoadingScreen from "@/components/LoadingScreen";
import { Camera, Cpu, Aperture, Eye, Video, Zap } from "lucide-react";

const features = [
    {
        title: "33.0 MP Sensor",
        description: "The newly developed 33.0MP Exmor R™ CMOS image sensor features high-speed readout, high sensitivity, low noise, and highly accurate color reproduction.",
        icon: Camera,
    },
    {
        title: "BIONZ XR™ Engine",
        description: "The flagship-class BIONZ XR image processing engine delivers up to 8x more processing power than previous generations.",
        icon: Cpu,
    },
    {
        title: "4K 60p Recording",
        description: "Record in 4K 60p with 4:2:2 10-bit color depth. Enjoy full pixel readout without binning in standard 4K 30p mode.",
        icon: Video,
    },
    {
        title: "5-Axis Stabilization",
        description: "High-precision stabilization unit and gyro sensors work with optimized algorithms to achieve up to 5.5 steps of shutter speed compensation.",
        icon: Zap,
    },
    {
        title: "Real-time Eye AF",
        description: "Real-time Eye AF now supports birds, in addition to humans and animals, for both stills and movies.",
        icon: Eye,
    },
    {
        title: "S-Cinetone™",
        description: "Based on technology developed for CineAlta cameras like VENICE, S-Cinetone delivers natural mid-tones that are essential to healthy-looking skin colors.",
        icon: Aperture,
    },
];

export default function Home() {
    const [progress, setProgress] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <main className="bg-[#050505]">
            <LoadingScreen progress={progress} isLoading={!isLoaded} />

            {/* Scroll Space */}
            <div className="relative w-full" style={{ height: "400vh" }}>
                <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ position: "sticky", top: 0 }}>
                    <ScrollCanvas
                        onProgress={setProgress}
                        onLoaded={() => setIsLoaded(true)}
                    />
                    <div className={`transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
                        <TextContainer />
                    </div>
                </div>
            </div>


            {/* Sony a7 IV Features Section */}
            <div className="relative z-10 min-h-screen bg-[#050505] text-white py-24 px-6 md:px-20">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20 animate-fade-in-up">
                        <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                            Redefining the Standard
                        </h2>
                        <p className="text-xl text-white/60 max-w-2xl mx-auto">
                            The Alpha 7 IV brings a new level of imagery to professionals and enthusiasts alike.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="group p-8 rounded-3xl bg-zinc-900/50 backdrop-blur-sm border border-white/5 hover:border-white/10 transition-all duration-300 hover:bg-zinc-800/50 hover:-translate-y-1"
                            >
                                <div className="mb-6 inline-block p-3 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors">
                                    <feature.icon className="w-8 h-8 text-white/90" />
                                </div>
                                <h3 className="text-2xl font-semibold text-white/90 mb-3 group-hover:text-white transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-32 border-t border-white/10 pt-16 flex flex-col md:flex-row justify-between items-center gap-8">
                        <div>
                            <p className="text-xs text-white/40 uppercase tracking-widest mb-2">Model</p>
                            <p className="text-xl font-mono text-white/80">ILCE-7M4 / ILCE-7M4K</p>
                        </div>
                        <button className="px-10 py-4 bg-white text-black font-bold uppercase tracking-wide rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}
