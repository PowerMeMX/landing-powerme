import React, { useState, useRef } from 'react';
import { Icon } from './Icon';

export const VideoSection: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const handlePlay = () => {
        if (videoRef.current) {
            videoRef.current.play();
            setIsPlaying(true);
        }
    };

    return (
        <section className="mt-16 mb-24 max-w-6xl mx-auto px-2 md:px-6">
            <div className="relative group rounded-3xl overflow-hidden border border-white/10 bg-white/5 shadow-2xl aspect-video">
                {!isPlaying ? (
                    <div
                        className="absolute inset-0 cursor-pointer group"
                        onClick={() => setIsPlaying(true)}
                    >
                        <img
                            src="https://ecoflow.powerme.mx/wp-content/uploads/2025/09/SERIE3_IMG02.webp"
                            alt="Video Preview"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                            <div className="w-20 h-20 flex items-center justify-center rounded-full bg-brand-cyan text-black shadow-[0_0_30px_rgba(0,188,212,0.5)] transform group-hover:scale-110 transition-transform duration-500">
                                <Icon name="bolt" className="w-10 h-10 ml-1" />
                            </div>
                        </div>
                    </div>
                ) : (
                    <iframe
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/QTTfLNSVWFE?autoplay=1"
                        title="EcoFlow DELTA Pro Ultra"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    ></iframe>
                )}
            </div>
        </section>
    );
};
