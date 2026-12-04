import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { Draggable } from 'gsap/Draggable';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import {
  Play,
  Volume2,
  VolumeX,
  ArrowUpRight,
  Sliders,
  Move,
  Camera,
  Disc,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import {
  PROFILE,
  SOUNDSCAPES,
  REELS,
  FRAME_BREAKDOWN,
  LIGHT_TABLE_PRINTS,
  VISUAL_DNA,
  DIRECTOR_BIO,
  DAILY_INSPIRATIONS,
} from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger, Flip, Draggable, useGSAP);

const MOODS = ['ALL', 'STORYTELLING', 'CINEMATOGRAPHY'];

export default function App() {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);
  const heroLightRef = useRef(null);
  const gridRef = useRef(null);
  const lightTableRef = useRef(null);
  const audioRef = useRef(null);
  const dnaSectionRef = useRef(null);
  const stripTrackRef = useRef(null);

  const scrollFilmStrip = (direction) => {
    if (!stripTrackRef.current) return;
    const cardWidth = stripTrackRef.current.firstElementChild?.offsetWidth || 480;
    stripTrackRef.current.scrollBy({
      left: direction * (cardWidth + 32),
      behavior: 'smooth',
    });
  };

  const [activeDnaIndex, setActiveDnaIndex] = useState(0);
  const [cursorText, setCursorText] = useState('SCROLL');
  const [timecode, setTimecode] = useState('01:00:00:00');
  const [selectedMood, setSelectedMood] = useState('ALL');
  const [showAllArchive, setShowAllArchive] = useState(false);
  const [gradeSlider, setGradeSlider] = useState(50);
  const [activeSound, setActiveSound] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [hoveredDna, setHoveredDna] = useState(VISUAL_DNA[0]);
  const [activeReelId, setActiveReelId] = useState(REELS[0]?.id || '01');

  const filteredReels =
    selectedMood === 'ALL'
      ? REELS
      : REELS.filter((item) => item.mood === selectedMood);

  // 1. Sync Lenis Smooth Scroll + Live 24fps Cinema Timecode
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      const totalFrames = Math.floor(e.scroll * 0.45);
      const frames = String(totalFrames % 24).padStart(2, '0');
      const seconds = String(Math.floor(totalFrames / 24) % 60).padStart(2, '0');
      const minutes = String(Math.floor(totalFrames / 1440) % 60).padStart(2, '0');
      setTimecode(`01:${minutes}:${seconds}:${frames}`);
    });

    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  // 2. GSAP Animations, Studio Key-Light & Draggable Light Table
  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.to('.shutter-top', { yPercent: -100, duration: 1.0, delay: 0.25 })
        .to('.shutter-bottom', { yPercent: 100, duration: 1.0 }, '<')
        .from(
          '.hero-stagger',
          {
            yPercent: 115,
            duration: 1.05,
            stagger: 0.1,
          },
          '-=0.55'
        )
        .from('.hud-fade', { opacity: 0, duration: 0.8 }, '-=0.6');

      // Draggable Prints on the Light Table
      Draggable.create('.light-table-item', {
        bounds: lightTableRef.current,
        inertia: true,
        edgeResistance: 0.65,
        onPress() {
          gsap.to(this.target, { scale: 1.05, zIndex: 30, duration: 0.2 });
        },
        onRelease() {
          gsap.to(this.target, { scale: 1, duration: 0.2 });
        },
      });

      // Manifesto Reveal
      gsap.from('.manifesto-reveal', {
        opacity: 0.25,
        y: 24,
        duration: 1,
        scrollTrigger: {
          trigger: '.manifesto-section',
          start: 'top 82%',
          end: 'bottom 68%',
          scrub: true,
        },


      });

      // Pinned Stop-Scroll Sequence for "What Shapes My Eye"
      // Desktop-only Pinned Stop-Scroll Sequence for "What Shapes My Eye"
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        if (!dnaSectionRef.current) return;

        ScrollTrigger.create({
          trigger: dnaSectionRef.current,
          start: 'top top',
          end: `+=${VISUAL_DNA.length * 85}%`,
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            const idx = Math.min(
              VISUAL_DNA.length - 1,
              Math.floor(self.progress * VISUAL_DNA.length)
            );
            setActiveDnaIndex(idx);
          },
        });
      });



      // Custom Reticle Cursor + Hero Studio Key Light
      const xTo = gsap.quickTo(cursorRef.current, 'x', { duration: 0.2, ease: 'power3' });
      const yTo = gsap.quickTo(cursorRef.current, 'y', { duration: 0.2, ease: 'power3' });

      const lightX = gsap.quickTo(heroLightRef.current, 'x', { duration: 0.65, ease: 'power3.out' });
      const lightY = gsap.quickTo(heroLightRef.current, 'y', { duration: 0.65, ease: 'power3.out' });

      const onMouseMove = (e) => {
        xTo(e.clientX);
        yTo(e.clientY);
        lightX(e.clientX - window.innerWidth / 2);
        lightY(e.clientY - window.innerHeight / 2);
      };

      window.addEventListener('mousemove', onMouseMove);
      return () => { window.removeEventListener('mousemove', onMouseMove); mm.revert(); };
    },
    { scope: containerRef }
  );

  // 3. GSAP Flip Mood Filter
  const handleMoodChange = (newMood) => {
    if (newMood === selectedMood) return;
    const state = Flip.getState('.reel-card');
    setSelectedMood(newMood);

    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.65,
        scale: true,
        ease: 'power3.inOut',
        stagger: 0.05,
        onEnter: (elements) =>
          gsap.fromTo(elements, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.5 }),
        onLeave: (elements) =>
          gsap.to(elements, { opacity: 0, scale: 0.92, duration: 0.35 }),
      });
    });
  };

  // 4. Ambient Soundscape Toggle
  const toggleSoundscape = (sound) => {
    if (activeSound?.id === sound.id) {
      setActiveSound(null);
      if (audioRef.current) audioRef.current.pause();
      return;
    }
    setActiveSound(sound);
    if (audioRef.current && sound.audioSrc) {
      audioRef.current.src = sound.audioSrc;
      audioRef.current.play().catch(() => { });
    }
  };

  const currentReel =
    filteredReels.find((r) => r.id === activeReelId) || filteredReels[0] || REELS[0];



  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-[#0B0B0C] text-[#EAE6DF] selection:bg-[#C89D66] selection:text-[#0B0B0C]"
    >

      <audio ref={audioRef} loop />
      <div className="film-grain" />

      {/* Custom Viewfinder Reticle Cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-24 h-24 -ml-12 -mt-12 rounded-full border border-[#C89D66]/80 bg-black/40 backdrop-blur-xs pointer-events-none z-50 hidden md:flex items-center justify-center"
      >
        <span className="font-tech text-[9px] tracking-[0.2em] text-[#EAE6DF]">{cursorText}</span>
      </div>

      {/* Opening Cinema Shutter */}
      <div className="shutter-top fixed top-0 left-0 w-full h-1/2 bg-[#070708] z-50 flex items-end justify-center pb-4 border-b border-white/10">
        <span className="font-tech text-[11px] tracking-[0.4em] text-neutral-400">
          LOADING DIRECTOR’S ARCHIVE
        </span>
      </div>
      <div className="shutter-bottom fixed bottom-0 left-0 w-full h-1/2 bg-[#070708] z-50 flex items-start justify-center pt-4">
        <span className="font-tech text-[10px] tracking-[0.3em] text-[#C89D66]">
          ● REC // IPHONE 17 PRO APPLE LOG
        </span>
      </div>

      {/* Persistent Viewfinder HUD (Adaptive Contrast Across Dark & Light Pages) */}
      <div className="hud-fade fixed inset-4 sm:inset-6 pointer-events-none z-40 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="pointer-events-auto flex items-center gap-3 bg-[#0B0B0C]/80 text-[#EAE6DF] backdrop-blur-md border border-white/15 px-3.5 py-2 rounded-xs shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#C89D66] animate-pulse" />
            <span className="font-tech text-[11px] tracking-[0.2em]">{PROFILE.moniker}</span>
          </div>

          <div className="hidden lg:flex items-center gap-5 bg-[#0B0B0C]/80 text-[#EAE6DF] backdrop-blur-md border border-white/15 px-4 py-2 rounded-xs font-tech text-[10px] tracking-[0.2em] shadow-sm">
            <span>TC {timecode}</span>
            <span className="text-neutral-500">|</span>
            <span>24FPS · 180° SHUTTER</span>
          </div>

          <a
            href="#collab"
            onMouseEnter={() => setCursorText('COLLAB')}
            onMouseLeave={() => setCursorText('SCROLL')}
            className="pointer-events-auto bg-[#0B0B0C] text-[#EAE6DF] border border-white/20 font-tech text-[10px] font-medium tracking-[0.2em] px-4 py-2.5 rounded-xs hover:bg-[#C89D66] hover:text-[#0B0B0C] hover:border-[#C89D66] transition-colors shadow-sm"
          >
            COLLAB <span className="hidden sm:inline">TOGETHER</span>↗
          </a>
        </div>

        <div className="flex justify-between items-end font-tech text-[10px] tracking-[0.22em]">
          <span className="bg-[#0B0B0C]/75 text-[#EAE6DF] backdrop-blur-xs px-2.5 py-1 border border-white/10">
            {PROFILE.location}
          </span>
          <span className="hidden md:inline bg-[#0B0B0C]/75 text-[#EAE6DF] backdrop-blur-xs px-2.5 py-1 border border-white/10">
            [ + ] CENTER WEIGHTED · WB 5600K
          </span>
        </div>
      </div>

      {/* =====================================================================
          PAGE 01 [DARK]: PURE TYPOGRAPHIC & STUDIO LIGHT-BEAM HERO
         ===================================================================== */}
      <section className="relative h-screen bg-[#0B0B0C] text-[#EAE6DF] flex flex-col justify-center px-6 sm:px-14 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {PROFILE.heroVideo ? (
            <video
              src={PROFILE.heroVideo}
              poster={PROFILE.heroFallbackImage}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover opacity-70 scale-105"
            />
          ) : (
            <img
              src={PROFILE.heroFallbackImage}
              alt="Ambient Cinema Frame"
              className="w-full h-full object-cover opacity-25 scale-105 filter contrast-125"
            />
          )}

          {/* Cursor-Following Warm Tungsten Key Light */}
          <div
            ref={heroLightRef}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle,rgba(200,157,102,0.16)_0%,rgba(200,157,102,0.05)_35%,transparent_70%)] blur-2xl will-change-transform"
          />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0B0B0C_92%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-[#0B0B0C]/80" />
        </div>

        {/* Center Viewfinder Hairline */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-15">
          <div className="w-[78vw] max-w-5xl h-[62vh] border border-white/25 relative">
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-tech text-xs">
              +
            </span>
          </div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <div className="overflow-hidden mb-5">
            <p className="hero-stagger font-tech text-[11px] tracking-[0.35em] text-[#C89D66] uppercase">
              {PROFILE.role}
            </p>
          </div>

          <div className="overflow-hidden pb-4">
            <h1 className="hero-stagger text-5xl sm:text-7xl md:text-[6.5rem] font-normal tracking-[-0.02em] leading-[0.94] text-[#EAE6DF] ">
              {PROFILE.heroHeadlineTop}
            </h1>
          </div>
          <div className="overflow-hidden pb-4 -mt-2 sm:-mt-4">
            <h1 className="hero-stagger font-editorial italic text-6xl sm:text-8xl md:text-[7.5rem] font-normal tracking-[-0.015em] leading-[0.96] text-[#C89D66]">
              {PROFILE.heroHeadlineBottom}
            </h1>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="overflow-hidden max-w-lg">
              <p className="hero-stagger text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
                {PROFILE.heroSubtext}
              </p>
            </div>

            <div className="overflow-hidden shrink-0">
              <a
                href="#reels"
                onMouseEnter={() => setCursorText('WATCH')}
                onMouseLeave={() => setCursorText('SCROLL')}
                className="hero-stagger inline-block bg-[#EAE6DF] text-[#0B0B0C] font-tech text-[11px] font-medium tracking-[0.2em] px-5 py-3 rounded-xs hover:bg-[#C89D66] transition-colors"
              >
                SELECTED FRAMES ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ATMOSPHERE FOLEY STRIP [DARK ELEVATED]
         ===================================================================== */}
      <section className="border-y border-white/10 bg-[#121214] text-[#EAE6DF] px-6 sm:px-14 py-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Disc className={`w-5 h-5 text-[#C89D66] ${activeSound ? 'animate-spin' : ''}`} />
            <div>
              <span className="font-tech text-[10px] tracking-[0.25em] text-neutral-400 block">
                ATMOSPHERE // FOLEY DECK
              </span>
              <span className="text-xs text-neutral-200">
                {activeSound
                  ? `Playing: ${activeSound.description}`
                  : 'Select an ambient room tone while browsing'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {SOUNDSCAPES.map((sound) => {
              const isPlaying = activeSound?.id === sound.id;
              return (
                <button
                  key={sound.id}
                  onClick={() => toggleSoundscape(sound)}
                  onMouseEnter={() => setCursorText(isPlaying ? 'MUTE' : 'LISTEN')}
                  onMouseLeave={() => setCursorText('SCROLL')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xs font-tech text-[10px] tracking-[0.18em] border transition-colors cursor-pointer ${isPlaying
                    ? 'bg-[#C89D66] text-[#0B0B0C] border-[#C89D66] font-medium'
                    : 'bg-black/40 text-neutral-300 border-white/15 hover:border-white/40'
                    }`}
                >
                  {isPlaying ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  {sound.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          PAGE 02 [DARK]: CURATED 4 REELS (HOVER-TO-PLAY SHORT LOOPS)
         ===================================================================== */}
      <section id="reels" className="py-28 px-6 sm:px-14 bg-[#0B0B0C] text-[#EAE6DF]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="font-tech text-[11px] tracking-[0.22em] text-[#C89D66] block mb-2">
                01 // MOTION ARCHIVE
              </span>
              <h2 className="text-4xl sm:text-6xl font-normal tracking-[-0.02em]">
                Selected{' '}
                <span className="font-editorial italic font-normal text-neutral-300">Frames</span>
              </h2>
            </div>

            {/* Mood Filter Pills */}
            {/* <div className="flex flex-wrap gap-2">
              {MOODS.map((mood) => (
                <button
                  key={mood}
                  onClick={() => handleMoodChange(mood)}
                  onMouseEnter={() => setCursorText('FILTER')}
                  onMouseLeave={() => setCursorText('SCROLL')}
                  className={`px-3.5 py-1.5 font-tech text-[10px] tracking-[0.2em] border transition-colors cursor-pointer ${selectedMood === mood
                    ? 'bg-[#EAE6DF] text-[#0B0B0C] border-[#EAE6DF] font-medium'
                    : 'bg-transparent text-neutral-400 border-white/15 hover:border-white/40'
                    }`}
                >
                  {mood}
                </button>
              ))}
            </div> */}
          </div>

          {/* Curated Top 4 Grid (Hover to Play 4s Loop) */}
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {filteredReels.slice(0, 4).map((reel) => (
              <article
                key={reel.id}
                onMouseEnter={() => setCursorText('PREVIEW')}
                onMouseLeave={() => setCursorText('SCROLL')}
                className="reel-card group"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#121214] border border-white/10">
                  {reel.video ? (
                    <video
                      src={reel.video}
                      poster={reel.favoriteFrame}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onMouseEnter={(e) => e.currentTarget.play().catch(() => { })}
                      onMouseLeave={(e) => {
                        e.currentTarget.pause();
                        e.currentTarget.currentTime = 0;
                      }}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <img
                      src={reel.favoriteFrame}
                      alt={reel.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="pt-4 space-y-1.5">
                  <h3 className="text-2xl font-normal tracking-tight text-[#EAE6DF] group-hover:text-[#C89D66] transition-colors">
                    {reel.title}
                  </h3>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed">
                    {reel.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Expandable Full Archive Trigger Bar */}
          {filteredReels.length > 4 && (
            <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="font-tech text-[11px] tracking-[0.22em] text-neutral-400">
                SHOWING 04 OF {String(filteredReels.length).padStart(2, '0')} ARCHIVED REELS
              </span>
              <button
                onClick={() => setShowAllArchive(true)}
                onMouseEnter={() => setCursorText('ARCHIVE')}
                onMouseLeave={() => setCursorText('SCROLL')}
                className="bg-transparent text-[#EAE6DF] border border-white/20 font-tech text-[11px] tracking-[0.22em] px-6 py-3 rounded-xs hover:bg-[#C89D66] hover:text-[#0B0B0C] hover:border-[#C89D66] transition-colors cursor-pointer"
              >
                OPEN FULL MOTION ARCHIVE ({filteredReels.length}) ↗
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          PAGE 03 [LIGHT - WARM ARCHIVAL PAPER #F2EFE9]: ANATOMY OF A FRAME
         ===================================================================== */}
      <section className="py-28 px-6 sm:px-14 bg-[#F2EFE9] text-[#161514] border-y border-black/10">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="max-w-2xl">
            <span className="font-tech text-[11px] tracking-[0.3em] text-[#9A6B32] block mb-2">
              02 // ANATOMY OF A FRAME
            </span>
            <h2 className="text-4xl sm:text-6xl font-medium tracking-[-0.03em] mb-4 text-[#161514]">
              {FRAME_BREAKDOWN.title}
            </h2>
            <p className="text-sm sm:text-base text-[#5C5852] leading-relaxed">
              {FRAME_BREAKDOWN.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Behind-the-Scenes DIY Setup */}
            <div className="lg:col-span-4 bg-[#E7E2D8] border border-black/10 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-tech text-[10px] tracking-[0.2em] text-[#9A6B32] mb-3">
                  <Camera className="w-3.5 h-3.5" />
                  <span>STEP 01 // BEHIND THE SCENES</span>
                </div>

                <div className="aspect-[4/3] overflow-hidden border border-black/10 mb-4 bg-[#DCD6CA] relative">
                  <img
                    src={FRAME_BREAKDOWN.btsImage}
                    alt="iPhone 17 Pro, Digitek Tripod, and Fig.Living Lamps setup"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextSibling.style.display = 'flex';
                    }}
                    className="w-full h-full object-cover"
                  />
                  <div className="hidden absolute inset-0 flex-col items-center justify-center p-4 text-center border border-dashed border-black/20 m-2">
                    <span className="font-tech text-[9px] tracking-[0.2em] text-[#9A6B32] mb-1">
                      ADD GEAR PHOTO
                    </span>
                    <span className="font-tech text-[10px] text-[#5C5852]">
                      Save setup photo as <strong className="text-[#161514]">public/media/bts-setup.jpg</strong>
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#2A2826] leading-relaxed mb-4">
                  {FRAME_BREAKDOWN.btsCaption}
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-black/10 font-tech text-[10px]">
                {FRAME_BREAKDOWN.btsGearList.map((gear) => (
                  <div key={gear.item} className="flex justify-between gap-3">
                    <span className="text-[#9A6B32] font-medium shrink-0">{gear.item}</span>
                    <span className="text-[#4A4742] text-right">{gear.spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Interactive Raw Apple Log vs. Final Grade Wipe */}
            <div className="lg:col-span-8 bg-[#E7E2D8] border border-black/10 p-5 flex flex-col justify-between">
              <div className="flex justify-between items-center font-tech text-[10px] tracking-[0.2em] text-[#9A6B32] mb-3">
                <span>STEP 02 // DRAG TO COMPARE RAW LOG VS. FINAL GRADE</span>
                <span>{gradeSlider}%</span>
              </div>

              <div
                onMouseEnter={() => setCursorText('DRAG')}
                onMouseLeave={() => setCursorText('SCROLL')}
                className="relative w-full aspect-[16/9] overflow-hidden border border-black/15 select-none bg-[#161514]"
              >
                <img
                  src={FRAME_BREAKDOWN.finalGradeImage}
                  alt="Final Color Grade"
                  className="absolute inset-0 w-full h-full object-cover "
                />
                <span className="absolute bottom-3 right-3 bg-[#0B0B0C]/80 backdrop-blur-md border border-white/15 px-2.5 py-1 font-tech text-[9px] tracking-widest text-[#C89D66]">
                  FINAL GRADE
                </span>

                <div
                  style={{ clipPath: `inset(0 ${100 - gradeSlider}% 0 0)` }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img
                    src={FRAME_BREAKDOWN.rawLogImage}
                    alt="Flat Apple Log"
                    className="w-full h-full object-cover contrast-75 saturate-25 brightness-110 sepia-[0.15]"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#0B0B0C]/80 backdrop-blur-md border border-white/15 px-2.5 py-1 font-tech text-[9px] tracking-widest text-[#EAE6DF]">
                    APPLE LOG (RAW)
                  </span>
                </div>

                <div
                  style={{ left: `${gradeSlider}%` }}
                  className="absolute top-0 bottom-0 w-0.5 bg-[#C89D66] pointer-events-none"
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#C89D66] text-[#0B0B0C] flex items-center justify-center shadow-lg">
                    <Sliders className="w-4 h-4" />
                  </div>
                </div>

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={gradeSlider}
                  onChange={(e) => setGradeSlider(Number(e.target.value))}
                  aria-label="Compare raw log footage with final grade"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                />
              </div>

              <p className="font-tech text-[11px] text-[#5C5852] mt-4">
                {FRAME_BREAKDOWN.gradeNotes}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PAGE 04 [DARK]: THE LIGHT TABLE (INTERACTIVE VISUAL DIARY)
         ===================================================================== */}
      <section className="py-20 sm:py-28 px-5 sm:px-14 bg-[#0B0B0C] text-[#EAE6DF]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-3">
            <div>
              <span className="font-tech text-[10px] sm:text-[11px] tracking-[0.3em] text-[#C89D66] block mb-2">
                03 // VISUAL DIARY & B-SIDES
              </span>
              <h2 className="text-3xl sm:text-6xl font-medium tracking-[-0.03em]">
                The{' '}
                <span className="font-editorial italic font-normal text-neutral-300">
                  Light Table
                </span>
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 font-tech text-[10px] sm:text-xs text-neutral-400">
              <Move className="w-3.5 h-3.5 text-[#C89D66]" /> GRAB & DRAG PRINTS AROUND
            </span>
          </div>

          <div
            ref={lightTableRef}
            onMouseEnter={() => setCursorText('DRAG PRINT')}
            onMouseLeave={() => setCursorText('SCROLL')}
            className="relative min-h-[380px] sm:min-h-[480px] bg-[#121214] border border-white/10 rounded-xs p-4 sm:p-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 items-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none" />

            {LIGHT_TABLE_PRINTS.map((print) => (
              <div
                key={print.id}
                style={{ transform: `rotate(${print.rotation}deg)` }}
                className="light-table-item relative bg-[#F2EFE9] text-[#161514] border border-black/15 p-2 sm:p-3 pb-3 sm:pb-5 shadow-2xl cursor-grab active:cursor-grabbing select-none"
              >
                <div className="aspect-square sm:aspect-[4/5] overflow-hidden bg-black mb-2 sm:mb-3">
                  <img
                    src={print.image}
                    alt={print.title}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                </div>
                <p className="font-tech text-[8px] sm:text-[10px] tracking-wider sm:tracking-widest text-[#9A6B32] font-medium truncate">
                  {print.title}
                </p>
                <p className="font-editorial italic text-xs sm:text-base text-[#2A2826] mt-0.5 sm:mt-1 leading-snug line-clamp-2 sm:line-clamp-none">
                  “{print.note}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          PAGE 05 [LIGHT - WARM STONE #EAE5DC]: RESPONSIVE "WHAT SHAPES MY EYE"
         ===================================================================== */}
      <section
        ref={dnaSectionRef}
        className="lg:min-h-screen flex items-center py-20 sm:py-24 px-5 sm:px-14 border-y border-black/10 bg-[#EAE5DC] text-[#161514] overflow-hidden"
      >
        <div className="max-w-6xl mx-auto w-full">
          {/* ===============================================================
              MOBILE & TABLET VIEW (< 1024px): Editorial Stacked Cards
             =============================================================== */}
          <div className="lg:hidden space-y-10">
            <div>
              <span className="font-tech text-[10px] tracking-[0.28em] text-[#9A6B32] block mb-2">
                04 // VISUAL DNA
              </span>
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] ">
                What Shapes{' '}
                <span className="font-editorial italic font-normal text-[#4A4742]">My Eye</span>
              </h2>
            </div>

            <div className="space-y-8">
              {VISUAL_DNA.map((item, idx) => (
                <article
                  key={item.title}
                  className="bg-[#F2EFE9] border border-black/10 overflow-hidden shadow-sm"
                >
                  {/* Visible Reference Frame on Mobile */}
                  <div className="relative aspect-[16/10] bg-[#161514] overflow-hidden">
                    <img
                      src={item.previewImage}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-[#0B0B0C]/80 backdrop-blur-xs border border-white/15 px-2.5 py-1 font-tech text-[9px] tracking-[0.2em] text-[#C89D66]">
                      0{idx + 1} / 0{VISUAL_DNA.length}
                    </span>
                  </div>

                  {/* Idol Name & Story */}
                  <div className="p-5 space-y-2">
                    <span className="font-tech text-[9px] tracking-[0.22em] text-[#9A6B32] block">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-medium text-[#161514]">{item.title}</h3>
                    <p className="text-sm text-[#4A4742] leading-relaxed">{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Daily Rotation Strip on Mobile */}
            {DAILY_INSPIRATIONS?.length > 0 && (
              <div className="pt-2">
                <span className="font-tech text-[9px] tracking-[0.22em] text-[#5C5852] uppercase block mb-2.5">
                  + ALSO IN DAILY ROTATION
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {DAILY_INSPIRATIONS.map((name) => (
                    <span
                      key={name}
                      className="font-tech text-[10px] text-[#4A4742] bg-black/[0.04] border border-black/10 px-2.5 py-1 rounded-xs"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ===============================================================
              DESKTOP VIEW (>= 1024px): Pinned Stop-Scroll Showcase
             =============================================================== */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-end justify-between">
                <div>
                  <span className="font-tech text-[11px] tracking-[0.3em] text-[#9A6B32] block mb-2">
                    04 // VISUAL DNA
                  </span>
                  <h2 className="text-5xl font-medium tracking-[-0.03em]">
                    What Shapes{' '}
                    <span className="font-editorial italic font-normal text-[#4A4742]">My Eye</span>
                  </h2>
                </div>

                <span className="font-tech text-xs tracking-widest text-[#9A6B32] font-medium">
                  0{activeDnaIndex + 1} / 0{VISUAL_DNA.length}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {VISUAL_DNA.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-0.5 transition-all duration-500 ${idx <= activeDnaIndex ? 'bg-[#9A6B32]' : 'bg-black/15'
                      }`}
                  />
                ))}
              </div>

              <div className="divide-y divide-black/10 border-y border-black/10">
                {VISUAL_DNA.map((item, idx) => {
                  const isActive = idx === activeDnaIndex;
                  return (
                    <div
                      key={item.title}
                      onClick={() => setActiveDnaIndex(idx)}
                      onMouseEnter={() => setCursorText('INSPIRE')}
                      onMouseLeave={() => setCursorText('SCROLL')}
                      className={`py-4 transition-all duration-500 cursor-pointer ${isActive ? 'opacity-100 translate-x-2' : 'opacity-35 hover:opacity-70'
                        }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-tech text-[10px] tracking-[0.25em] text-[#9A6B32]">
                          {item.category}
                        </span>
                        {isActive && (
                          <span className="font-tech text-[9px] tracking-widest text-[#9A6B32]">
                            ● STUDYING
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl font-medium mt-0.5">{item.title}</h3>

                      <div
                        className={`grid transition-all duration-500 ease-out ${isActive ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0'
                          }`}
                      >
                        <p className="overflow-hidden text-sm text-[#4A4742] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {DAILY_INSPIRATIONS?.length > 0 && (
                <div className="pt-1">
                  <span className="font-tech text-[9px] tracking-[0.22em] text-[#5C5852] uppercase block mb-2.5">
                    + ALSO IN DAILY ROTATION
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {DAILY_INSPIRATIONS.map((name) => (
                      <span
                        key={name}
                        className="font-tech text-[10px] text-[#4A4742] bg-black/[0.04] border border-black/10 px-2.5 py-1 rounded-xs"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-black/15 bg-[#161514] shadow-2xl">
                {VISUAL_DNA.map((item, idx) => {
                  const isActive = idx === activeDnaIndex;
                  return (
                    <div
                      key={item.title}
                      className={`absolute inset-0 transition-all duration-700 ease-out ${isActive
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-105 z-0 pointer-events-none'
                        }`}
                    >
                      <img
                        src={item.previewImage}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                      <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end gap-4">
                        <div>
                          <span className="font-tech text-[10px] tracking-[0.22em] text-[#C89D66] block mb-1">
                            INSPIRATION 0{idx + 1} // {item.category}
                          </span>
                          <p className="font-editorial italic text-2xl text-[#EAE6DF]">
                            {item.title}
                          </p>
                        </div>
                        <span className="font-tech text-[10px] text-neutral-300 border border-white/20 px-2.5 py-1 backdrop-blur-xs shrink-0">
                          KEEP SCROLLING ↓
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PAGE 06 [DARK]: BEHIND THE LENS (YOUR PORTRAIT & PERSONAL INTRO)
         ===================================================================== */}
      <section className="py-28 px-6 sm:px-14 bg-[#0B0B0C] text-[#EAE6DF]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="bg-[#121214] border border-white/15 p-3.5 shadow-2xl">
              <div className="aspect-[4/5] overflow-hidden bg-[#080809] relative border border-white/10">
                <img
                  src={DIRECTOR_BIO.portraitImage}
                  alt={DIRECTOR_BIO.heading}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextSibling.style.display = 'flex';
                  }}
                  className="w-full h-full object-cover contrast-110"
                />
                <div className="hidden absolute inset-0 flex-col items-center justify-center p-6 text-center border border-dashed border-white/15 m-3">
                  <span className="font-tech text-[10px] tracking-[0.25em] text-[#C89D66] mb-2">
                    DIRECTOR PORTRAIT
                  </span>
                  <p className="font-editorial italic text-xl text-neutral-200 mb-2">
                    Your photo goes here.
                  </p>
                  <span className="font-tech text-[10px] text-neutral-400">
                    Save your portrait as <strong className="text-white">public/media/me.jpg</strong>
                  </span>
                </div>
              </div>

              <div className="pt-3 flex justify-between items-center font-tech text-[10px] tracking-[0.18em] text-neutral-400">
                <span>{DIRECTOR_BIO.portraitCaption}</span>
                <span className="text-[#C89D66]">● REC</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-tech text-[11px] tracking-[0.3em] text-[#C89D66] block mb-2">
                {DIRECTOR_BIO.eyebrow}
              </span>
              <h2 className="text-4xl sm:text-6xl font-editorial italic tracking-[-0.03em] text-[#EAE6DF]">
                {DIRECTOR_BIO.heading}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
              {DIRECTOR_BIO.storyParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DIRECTOR_BIO.quickFacts.map((fact) => (
                <div key={fact.label} className="bg-[#121214] border border-white/10 px-4 py-3">
                  <span className="font-tech text-[9px] tracking-[0.22em] text-[#C89D66] block mb-1">
                    {fact.label}
                  </span>
                  <span className="text-xs sm:text-sm text-neutral-200 font-medium">
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FULL SCREENING ARCHIVE OVERLAY (ALL REELS)
         ===================================================================== */}
      {showAllArchive && (
        <div
          data-lenis-prevent
          onClick={() => setShowAllArchive(false)}
          className="fixed inset-0 z-50 bg-[#0B0B0C]/95 backdrop-blur-md overflow-y-auto p-6 sm:p-14"
        >
          <div onClick={(e) => e.stopPropagation()} className="max-w-6xl mx-auto space-y-10">
            <div className="flex justify-between items-center border-b border-white/10 pb-6">
              <div>
                <span className="font-tech text-[10px] tracking-[0.3em] text-[#C89D66] block mb-1">
                  COMPLETE CATALOG // {String(filteredReels.length).padStart(2, '0')} FILMS
                </span>
                <h3 className="text-3xl sm:text-4xl font-medium text-[#EAE6DF]">Motion Archive</h3>
              </div>
              <button
                onClick={() => setShowAllArchive(false)}
                className="font-tech text-xs text-neutral-400 hover:text-[#C89D66] tracking-widest uppercase cursor-pointer"
              >
                [ CLOSE ARCHIVE ]
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredReels.map((reel) => (
                <article key={reel.id} className="group space-y-3">
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#121214] border border-white/10">
                    {reel.video ? (
                      <video
                        src={reel.video}
                        poster={reel.favoriteFrame}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        onMouseEnter={(e) => e.currentTarget.play().catch(() => { })}
                        onMouseLeave={(e) => {
                          e.currentTarget.pause();
                          e.currentTarget.currentTime = 0;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <img
                        src={reel.favoriteFrame}
                        alt={reel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                  </div>
                  <div>
                    <h4 className="text-lg font-normal text-[#EAE6DF] group-hover:text-[#C89D66] transition-colors">
                      {reel.title}
                    </h4>
                    <p className="text-xs text-neutral-400 line-clamp-2 mt-1">{reel.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          PAGE 07 [LIGHT - WARM ARCHIVAL PAPER #F2EFE9]: OPEN COLLABORATION
         ===================================================================== */}
      <footer
        id="collab"
        className="manifesto-section py-32 px-6 sm:px-14 border-t border-black/10 bg-[#F2EFE9] text-[#161514]"
      >
        <div className="max-w-5xl mx-auto space-y-12">
          <span className="font-tech text-[11px] tracking-[0.3em] text-[#9A6B32] block">
            06 // OPEN COLLABORATION
          </span>

          <h2 className="manifesto-reveal text-3xl sm:text-5xl md:text-6xl font-medium leading-[1.12] tracking-[-0.03em] text-[#161514]">
            “{PROFILE.manifesto}”
          </h2>

          <div className="pt-8 border-t border-black/15 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8">
            <div>
              <p className="font-tech text-xs text-[#5C5852] uppercase tracking-widest mb-2">
                GOT A STORY OR IDEA? REACH OUT DIRECTLY
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                onMouseEnter={() => setCursorText('EMAIL')}
                onMouseLeave={() => setCursorText('SCROLL')}
                className="text-2xl sm:text-4xl font-editorial italic text-[#161514] hover:text-[#9A6B32] transition-colors inline-flex items-center gap-2"
              >
                {PROFILE.email} <ArrowUpRight className="w-6 h-6" />
              </a>
            </div>

            <div className="flex gap-6 font-tech text-xs tracking-widest uppercase text-[#161514]">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#9A6B32] transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>


    </div>
  );
}