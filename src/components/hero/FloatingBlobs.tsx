"use client";

import { motion } from "framer-motion";

const blobs = [
    {
        size: 380,
        top: "5%",
        left: "-8%",
        color: "rgba(6,182,212,.14)",
        duration: 28,
        delay: 0,
    },
    {
        size: 280,
        top: "65%",
        left: "8%",
        color: "rgba(14,165,233,.10)",
        duration: 24,
        delay: 3,
    },
    {
        size: 500,
        top: "12%",
        right: "-10%",
        color: "rgba(59,130,246,.12)",
        duration: 34,
        delay: 5,
    },
    {
        size: 320,
        bottom: "8%",
        right: "12%",
        color: "rgba(34,211,238,.12)",
        duration: 26,
        delay: 1,
    },
];

export default function FloatingBlobs() {
    return (
        <>
            {blobs.map((blob, index) => (
                <motion.div
                    key={index}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        width: blob.size,
                        height: blob.size,
                        top: blob.top,
                        left: blob.left,
                        right: blob.right,
                        bottom: blob.bottom,
                        background: blob.color,
                        filter: "blur(140px)",
                    }}
                    animate={{
                        x: [0, 40, -30, 20, 0],
                        y: [0, -50, 30, -20, 0],
                        scale: [1, 1.08, 0.95, 1.05, 1],
                    }}
                    transition={{
                        duration: blob.duration,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                        delay: blob.delay,
                    }}
                />
            ))}
        </>
    );
}