"use client";

import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
    progress: number;
    isLoading: boolean;
}

export default function LoadingScreen({ progress, isLoading }: LoadingScreenProps) {
    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white"
                >
                    <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mb-4">
                        <motion.div
                            className="h-full bg-white"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ ease: "linear" }}
                        />
                    </div>
                    <p className="text-sm font-light tracking-widest text-white/50">
                        LOADING EXPERIENCE {progress}%
                    </p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
