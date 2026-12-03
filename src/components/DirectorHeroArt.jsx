import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function DirectorHeroArt() {
    const wrapperRef = useRef(null);
    const headRef = useRef(null);
    const eyesRef = useRef(null);
    const cameraRef = useRef(null);
    const lensRef = useRef(null);
    const flashRef = useRef(null);

    const [shotCount, setShotCount] = useState(1);
    const [isLocked, setIsLocked] = useState(false);

    useGSAP(
        () => {
            // 1. Subtle Idle Breathing Loop
            gsap.to('.director-float', {
                y: -8,
                duration: 2.6,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

            // 2. High-Performance Cursor Tracking (Head, Eyes, Camera & Lens)
            const headX = gsap.quickTo(headRef.current, 'x', { duration: 0.45, ease: 'power3.out' });
            const headY = gsap.quickTo(headRef.current, 'y', { duration: 0.45, ease: 'power3.out' });
            const headRot = gsap.quickTo(headRef.current, 'rotation', { duration: 0.5, ease: 'power3.out' });

            const eyeX = gsap.quickTo(eyesRef.current, 'x', { duration: 0.25, ease: 'power2.out' });
            const eyeY = gsap.quickTo(eyesRef.current, 'y', { duration: 0.25, ease: 'power2.out' });

            const camX = gsap.quickTo(cameraRef.current, 'x', { duration: 0.35, ease: 'power3.out' });
            const camY = gsap.quickTo(cameraRef.current, 'y', { duration: 0.35, ease: 'power3.out' });
            const camRot = gsap.quickTo(cameraRef.current, 'rotation', { duration: 0.4, ease: 'power3.out' });

            const lensX = gsap.quickTo(lensRef.current, 'x', { duration: 0.2, ease: 'power2.out' });
            const lensY = gsap.quickTo(lensRef.current, 'y', { duration: 0.2, ease: 'power2.out' });

            const handleMouseMove = (e) => {
                const { innerWidth, innerHeight } = window;
                // Normalized cursor coordinates (-1 to +1)
                const nx = (e.clientX / innerWidth) * 2 - 1;
                const ny = (e.clientY / innerHeight) * 2 - 1;

                headX(nx * 10);
                headY(ny * 8);
                headRot(nx * 5);

                eyeX(nx * 7);
                eyeY(ny * 5);

                camX(nx * 14);
                camY(ny * 10);
                camRot(nx * -6);

                lensX(nx * 5);
                lensY(ny * 5);
            };

            window.addEventListener('mousemove', handleMouseMove);
            return () => window.removeEventListener('mousemove', handleMouseMove);
        },
        { scope: wrapperRef }
    );

    // 3. Interactive Shutter Snap on Click
    const triggerShutter = () => {
        setShotCount((prev) => prev + 1);

        const tl = gsap.timeline();
        tl.to(flashRef.current, {
            opacity: 0.9,
            scale: 1.35,
            duration: 0.08,
            ease: 'power2.out',
        })
            .to(flashRef.current, {
                opacity: 0,
                scale: 1,
                duration: 0.45,
                ease: 'power3.out',
            })
            .fromTo(
                cameraRef.current,
                { scale: 0.94 },
                { scale: 1, duration: 0.35, ease: 'elastic.out(1, 0.5)' },
                0
            );
    };

    return (
        <div
            ref={wrapperRef}
            onClick={triggerShutter}
            onMouseEnter={() => setIsLocked(true)}
            onMouseLeave={() => setIsLocked(false)}
            className="relative w-full max-w-[420px] mx-auto select-none cursor-pointer group"
            title="Click to snap a frame"
        >
            {/* Ambient Warm Sunset-Lamp Halo Behind Character */}
            <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,77,45,0.22)_0%,transparent_70%)] blur-xl pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-75" />

            {/* Top Viewfinder Focus Bracket */}
            <div className="flex justify-between items-center font-tech text-[10px] tracking-[0.22em] text-neutral-400 mb-2 px-2">
                <span className={isLocked ? 'text-[#FF4D2D]' : ''}>
                    {isLocked ? '[ AF-C EYE TRACKING ]' : '[ STANDBY // CLICK TO SNAP ]'}
                </span>
                <span className="text-neutral-300">TAKE #{String(shotCount).padStart(2, '0')}</span>
            </div>

            {/* Interactive SVG Director Illustration */}
            <svg
                viewBox="0 0 400 420"
                className="w-full h-auto overflow-visible drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
            >
                <defs>
                    <radialGradient id="lensGlass" cx="35%" cy="35%" r="65%">
                        <stop offset="0%" stopColor="#FF4D2D" stopOpacity="0.85" />
                        <stop offset="45%" stopColor="#1E1E24" />
                        <stop offset="100%" stopColor="#070709" />
                    </radialGradient>
                </defs>

                {/* Subtle Viewfinder Framing Corners */}
                <g stroke="#F4F1EA" strokeOpacity="0.2" strokeWidth="1.5" fill="none">
                    <path d="M 25 45 L 25 25 L 45 25" />
                    <path d="M 355 25 L 375 25 L 375 45" />
                    <path d="M 25 375 L 25 395 L 45 395" />
                    <path d="M 355 395 L 375 395 L 375 375" />
                </g>

                <g className="director-float">
                    {/* Stylized Torso / Minimalist Jacket */}
                    <path
                        d="M 95 400 C 95 315, 135 285, 200 285 C 265 285, 305 315, 305 400 Z"
                        fill="#121214"
                        stroke="#F4F1EA"
                        strokeOpacity="0.22"
                        strokeWidth="1.5"
                    />
                    {/* Collar Detail */}
                    <path
                        d="M 168 287 L 200 330 L 232 287"
                        fill="none"
                        stroke="#FF4D2D"
                        strokeWidth="2"
                    />

                    {/* HEAD GROUP (Tracks Cursor) */}
                    <g ref={headRef} style={{ transformOrigin: '200px 180px' }}>
                        {/* Neck */}
                        <rect x="182" y="242" width="36" height="48" rx="14" fill="#1C1B1E" />

                        {/* Stylized Hair Silhouette */}
                        <path
                            d="M 132 165 C 126 105, 165 78, 212 82 C 258 86, 278 122, 268 168 C 256 142, 232 132, 198 134 C 165 136, 145 148, 132 165 Z"
                            fill="#F4F1EA"
                        />

                        {/* Face Contour */}
                        <rect
                            x="140"
                            y="115"
                            width="120"
                            height="136"
                            rx="56"
                            fill="#18171A"
                            stroke="#F4F1EA"
                            strokeOpacity="0.85"
                            strokeWidth="2"
                        />

                        {/* Minimalist Editorial Glasses Frame */}
                        <g stroke="#F4F1EA" strokeWidth="2.2" fill="#0B0B0D" fillOpacity="0.55">
                            <rect x="152" y="162" width="42" height="30" rx="8" />
                            <rect x="206" y="162" width="42" height="30" rx="8" />
                            <line x1="194" y1="175" x2="206" y2="175" />
                        </g>

                        {/* CURSOR-TRACKING EYES */}
                        <g ref={eyesRef}>
                            {/* Left Eye */}
                            <circle cx="173" cy="177" r="5" fill="#F4F1EA" />
                            <circle cx="174.5" cy="176" r="1.8" fill="#FF4D2D" />
                            {/* Right Eye */}
                            <circle cx="227" cy="177" r="5" fill="#F4F1EA" />
                            <circle cx="228.5" cy="176" r="1.8" fill="#FF4D2D" />
                        </g>

                        {/* Subtle Focused Expression Line */}
                        <path
                            d="M 190 218 Q 200 222 210 218"
                            fill="none"
                            stroke="#F4F1EA"
                            strokeOpacity="0.6"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </g>

                    {/* IPHONE 17 PRO CINEMA RIG IN HAND (Tracks Cursor Dynamically) */}
                    <g ref={cameraRef} style={{ transformOrigin: '240px 270px' }}>
                        {/* Phone / Rig Chassis */}
                        <rect
                            x="165"
                            y="228"
                            width="148"
                            height="86"
                            rx="14"
                            fill="#0D0D10"
                            stroke="#F4F1EA"
                            strokeWidth="2"
                        />

                        {/* Top Accessory / Cold-Shoe Bar */}
                        <rect x="188" y="220" width="44" height="8" rx="3" fill="#FF4D2D" />

                        {/* Live Tally Recording Light */}
                        <circle cx="185" cy="246" r="4" fill="#FF4D2D" />
                        <text
                            x="195"
                            y="249"
                            fill="#F4F1EA"
                            fontSize="8"
                            fontFamily="monospace"
                            letterSpacing="1.5"
                        >
                            REC 24FPS
                        </text>

                        {/* Pro Triple-Lens / Cinema Anamorphic Lens Barrel */}
                        <circle
                            cx="256"
                            cy="271"
                            r="30"
                            fill="#141418"
                            stroke="#F4F1EA"
                            strokeOpacity="0.4"
                            strokeWidth="2"
                        />
                        <circle cx="256" cy="271" r="22" fill="url(#lensGlass)" />

                        {/* Inner Moving Optical Glass Element */}
                        <g ref={lensRef}>
                            <circle cx="256" cy="271" r="11" fill="#09090C" stroke="#FF4D2D" strokeWidth="1.2" />
                            <circle cx="251" cy="266" r="3.5" fill="#FFFFFF" fillOpacity="0.75" />
                        </g>

                        {/* Stylized Hand Holding the Rig */}
                        <rect
                            x="148"
                            y="252"
                            width="24"
                            height="52"
                            rx="10"
                            fill="#1C1B1E"
                            stroke="#F4F1EA"
                            strokeWidth="1.8"
                        />
                    </g>

                    {/* Shutter Flash Burst (Triggers on Click) */}
                    <circle
                        ref={flashRef}
                        cx="256"
                        cy="271"
                        r="55"
                        fill="#FFFFFF"
                        opacity="0"
                        className="pointer-events-none"
                        style={{ transformOrigin: '256px 271px' }}
                    />
                </g>
            </svg>
        </div>
    );
}