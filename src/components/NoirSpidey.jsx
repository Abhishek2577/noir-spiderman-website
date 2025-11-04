/*
NoirSpidey.jsx

A single-file React component (default export) for a black & white/noir Spider-Man themed interactive website.

How to use:
1. Save this file as `NoirSpidey.jsx` in your React project (create-react-app / Vite).
2. Install dependencies: `npm install framer-motion`
3. Make sure Tailwind CSS is configured in your project (this component uses Tailwind classes).
4. Replace the placeholder media in the `MEDIA` array and the `BACKGROUND_VIDEO` string with your own local or hosted files.

Credits: This is a stylistic demo — replace assets, tweak timings, and add more sections as needed.
*/

import React, { useEffect, useRef, useState } from 'react';
import { motion, useViewportScroll, useTransform } from 'framer-motion';

const BACKGROUND_VIDEO = '/media/noir-bg.mp4'; // replace with your video path or URL

const MEDIA = [
  { src: '/media/spidey1.jpg', caption: 'Web-slinger' },
  { src: '/media/spidey2.jpg', caption: 'City Shadows' },
  { src: '/media/spidey3.jpg', caption: 'Rooftop Stare' },
];

export default function NoirSpidey() {
  const [index, setIndex] = useState(0);
  const { scrollY } = useViewportScroll();
  const y1 = useTransform(scrollY, [0, 900], [0, -120]);
  const sliderRef = useRef(null);

  // background audio mute state
  const [isMuted, setIsMuted] = useState(true);

  // Auto-play slider
  useEffect(() => {
    const t = setInterval(() => setIndex(i => (i + 1) % MEDIA.length), 5000);
    return () => clearInterval(t);
  }, []);

  // keyboard nav for accessibility
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'ArrowRight') setIndex(i => (i + 1) % MEDIA.length);
      if (e.key === 'ArrowLeft') setIndex(i => (i - 1 + MEDIA.length) % MEDIA.length);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // control audio mute/unmute
 // control audio mute/unmute + handle autoplay restrictions
useEffect(() => {
  const audio = document.getElementById('bg-audio');
  if (!audio) return;

  // function to start playing when user interacts
  const tryPlay = () => {
    audio.muted = isMuted;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // wait for interaction if blocked
        document.body.addEventListener('click', () => {
          audio.play().catch(() => {});
        }, { once: true });
      });
    }
  };

  tryPlay();
}, [isMuted]);


  return (
    <div className="min-h-screen text-white bg-black font-sans antialiased">
      {/* Video background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
       <video
  key={BACKGROUND_VIDEO} // forces re-render on change
  className="w-full h-full object-cover grayscale contrast-125 opacity-90"
  autoPlay
  muted
  loop
  playsInline
  preload="auto"
  src={BACKGROUND_VIDEO}
/>

        {/* Background Audio */}
        <audio id="bg-audio" src="/media/noir-bg.mp3" autoPlay loop muted />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/90" />
      </div>

      {/* Top nav */}
      <header className="sticky top-0 z-30 backdrop-blur-sm bg-black/30 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl font-bold tracking-tight">
              SP
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-wide">Noir Spidey</h1>
              <p className="text-xs text-white/60">black & white themed — interactive demo</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#hero" className="hover:underline">Home</a>
            <a href="#gallery" className="hover:underline">Gallery</a>
            <a href="#story" className="hover:underline">Story</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
          <button
            onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
            className="px-3 py-1.5 text-sm rounded-md border border-white/10 hover:bg-white/5"
          >
            Down
          </button>
        </div>
      </header>

      {/* Hero */}
      <section id="hero" className="min-h-[70vh] flex items-center">
        <div className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div style={{ y: y1 }} className="space-y-6">
            <h2 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tighter">THE NOIR<br/>WEB-SLINGER</h2>
            <p className="text-white/70 max-w-xl">A black & white, cinematic micro-site celebrating a spider-masked guardian. Scroll to reveal parallax scenes, an image slider, and animated panels.</p>
            <div className="flex gap-4 mt-4">
              <a href="#gallery" className="px-4 py-2 rounded-md border border-white/20 text-sm hover:bg-white/5">View Gallery</a>
              <a href="#story" className="px-4 py-2 rounded-md text-sm bg-white/5">Read Story</a>
            </div>
          </motion.div>

          {/* Slider */}
          <div className="relative" aria-roledescription="carousel">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/5" ref={sliderRef}>
              <div className="w-full h-80 md:h-96 relative">
                {MEDIA.map((m, i) => (
                  <motion.img
                    key={m.src}
                    src={m.src}
                    alt={m.caption}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: i === index ? 1 : 0, scale: i === index ? 1 : 1.08 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 w-full h-full object-cover grayscale mix-blend-screen"
                    style={{ display: i === index ? 'block' : 'block' }}
                  />
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
              {MEDIA.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-8 h-2 rounded-full ${i === index ? 'bg-white' : 'bg-white/20'}`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Story panels with scroll animations */}
      <main className="max-w-6xl mx-auto px-6 space-y-20 py-12">
        <section id="gallery" className="grid md:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="space-y-4"
          >
            <h3 className="text-3xl font-bold">Gallery — Monochrome Moments</h3>
            <p className="text-white/70">A selection of stark, high-contrast stills capturing dramatic silhouettes and rain-slick rooftops.</p>
            <div className="grid grid-cols-2 gap-3">
              {MEDIA.map(m => (
                <div key={m.src} className="overflow-hidden rounded-lg border border-white/5">
                  <img src={m.src} alt={m.caption} className="w-full h-48 object-cover grayscale" />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="space-y-4"
          >
            <h3 className="text-3xl font-bold">Interactive Panels</h3>
            <p className="text-white/70">Hover over the panels to reveal notes from the night watch — audio cues and subtle motion enhance immersion.</p>
            <div className="mt-4 grid grid-cols-1 gap-4">
              <HoverPanel title="Rooftop" text="Wind, a distant siren, and a shadow leaping between chimneys." />
              <HoverPanel title="Alley" text="Rain hisses; footsteps echo; a web line glistens." />
            </div>
          </motion.div>
        </section>

        <section id="story" className="bg-black/30 rounded-2xl p-8 border border-white/5">
          <motion.h4 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-2xl font-semibold mb-4">A Short Noir Scene</motion.h4>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white/70 leading-relaxed"
          >
            The city is a photograph stripped of color. Neon sings in contrasts; rain stitches the skyline with silver thread. Somewhere up high, a figure tethers himself between frame and frame, watching the city write its own headlines.
          </motion.p>
        </section>

        <section id="contact" className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h5 className="text-xl font-bold">Contact the Night Watch</h5>
            <p className="text-white/70">Leave a message — fictional tips only. This demo is for learning and creative expression.</p>
          </div>

          <form className="space-y-3">
            <input className="w-full p-3 rounded-md bg-white/5 border border-white/5" placeholder="Your handle" />
            <textarea className="w-full p-3 rounded-md bg-white/5 border border-white/5" rows={4} placeholder="Your tip..." />
            <div className="flex justify-end">
              <button type="button" className="px-4 py-2 rounded-md border border-white/10">Send</button>
            </div>
          </form>
        </section>

      </main>

      <footer className="py-8 text-center text-sm text-white/60">© Noir Spidey — demo site</footer>

      {/* Audio toggle button */}
      <button
        onClick={() => setIsMuted(m => !m)}
        className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-black/50 border border-white/10 hover:bg-white/10 text-white text-sm transition"
      >
        {isMuted ? '🔇' : '🔊'}
      </button>
    </div>
  );
}

function HoverPanel({ title, text }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="p-4 rounded-lg border border-white/5 bg-black/20 backdrop-blur-sm cursor-pointer"
    >
      <h6 className="font-semibold">{title}</h6>
      <p className="text-white/70 text-sm">{text}</p>
      <div className="mt-2 flex gap-2">
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs">SFX</div>
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs">VIS</div>
      </div>
    </motion.div>
  );
}
