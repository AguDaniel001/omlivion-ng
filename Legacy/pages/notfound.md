content = """# Blueprint for an Elite 404 Experience
An exceptional 404 page treats an error not as a dead end, but as an opportunity to reinforce brand equity, retain traffic, and showcase exceptional engineering craftsmanship. In a modern Next.js + TypeScript + Tailwind ecosystem deployed to Vercel, a 404 error is a critical UX checkpoint.

---

## 1. Core Principles: What a 404 Page Should Be

### 💡 Context-Aware & Reassuring
* **Clear State Identification:** Immediately clarify that the page wasn't found without making the user feel like they made a mistake. Use descriptive, human language ("We can't find that page") instead of generic engineering jargon ("HTTP 404 Not Found").
* **Brand Alignment:** It must match the design system seamlessly. A default, unstyled 404 page signals an unfinished application or an unmaintained asset.
* **Lightweight & Performant:** Because 404 pages are frequently loaded during broken links or scanner traffic, they should minimize external script dependencies and heavy images. Static generation or serverless-optimized delivery ensures instantaneous response times.

### 🧩 Structural Anatomy: What It Must Have
1.  **Clear Semantic Hierarchy:** A structured layout containing an explicit `404` indicator, an engaging but clear headline, and a short paragraph explaining the context.
2.  **Smart Redirection Hub:** Intuitive navigational gateways that give the user immediately clear choices:
    * *Primary Action:* Return to the Home Dashboard.
    * *Secondary Action:* Go back to the previous historical step (`history.back()`).
3.  **Active Engagement Mechanisms:** A dynamic countdown timer that automatically handles safe degradation back to the home route if the user leaves the tab open, alongside an optional interactive override (pause/play) to let them read or explore.
4.  **Diagnostic Context (Optional):** In authenticated or production environments, a hidden or cleanly styled string detailing the attempted path can help users report bugs accurately.

### ⚙️ Behavioral UX: How It Must Act
* **Non-Intrusive Autopilot:** The fallback countdown must be perfectly transparent, ticking down clearly without seizing focus from screen readers or causing erratic layout shifts.
* **Preservation of State Safeties:** If the user minimizes the tab or switches windows, the timer should ideally respect standard browser intervals to prevent abrupt navigation upon tab reactivation.
* **Clean Route Cleaning:** When triggering standard routing actions, use Next.js's native `App Router` transitions to ensure smooth client-side rendering without triggering a complete browser hard reload.

---

## 2. Production-Grade Implementation: Next.js + TS + Tailwind

Create this component inside your Next.js project structure as `app/not-found.tsx` or `pages/404.tsx` depending on your architecture. The sample below is optimized for the **Next.js App Router (`app/not-found.tsx`)**.




File successfully created!

```tsx
'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(15);
  const [isPaused, setIsPaused] = useState(false);

  const handleNavigateBack = useCallback(() => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  }, [router]);

  useEffect(() => {
    if (isPaused) return;

    if (countdown <= 0) {
      router.push('/');
      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, isPaused, router]);

  return (
    // use darkmode and dark background just like in HeroSection in index.ts
    <main className="relative flex min-h-screen w-full flex-col  font-sans text-zinc-50 antialiased  overflow-hidden">
      
    
      <div className="absolute top-8 left-8 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800/60 bg-zinc-900/20">
        <span className="h-1.5 w-1.5 rounded-full bg-[#E24A24]" />
      </div>

      {/* Main Structural Split Layout */}
      <div className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-12 items-center px-8 md:px-16 max-w-7xl mx-auto gap-8">
        
        {/* Left Side Hierarchy: Hero Element */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-end justify-center select-none pt-24 lg:pt-0">
          {/* Use overline here */}
          <p className="text-xs font-bold tracking-[0.4em] text-[#E24A24] uppercase mb-2">
            WE'RE SORRY
          </p>
          {/* big Headline here */}
          <h1 className="text-[13rem] sm:text-[16rem] font-black leading-none tracking-tighter text-white">
            404
          </h1>
          
          {/* Functional Navigation Action Container */}
          {/* user circle button */}
          <div className="mt-4 flex flex-col items-center lg:items-end gap-3">
            <button
              onClick={handleNavigateBack}
              className="group relative flex items-center gap-4 rounded-full bg-zinc-900/40 border border-zinc-800/80 pl-6 pr-5 py-3 text-[11px] font-bold tracking-[0.2em] uppercase text-zinc-200 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900"
            >
              {/* Overlaid circle style indicator matching the reference layout */}
              <span className="absolute -left-1 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-zinc-800/50 mix-blend-screen transition-transform duration-300 group-hover:scale-105" />
              <span className="relative z-10">GO BACK</span>
              <span className="relative z-10 text-zinc-500 font-normal group-hover:text-zinc-300 transition-colors">+</span>
            </button>

            {/* Smart Micro-Copy Countdown Controller */}
            <button
              onClick={() => setIsPaused((prev) => !prev)}
              className="text-[10px] tracking-wider text-zinc-500 hover:text-zinc-400 transition-colors duration-200 flex items-center gap-2"
            >
              <span className={`h-1 w-1 rounded-full ${isPaused ? 'bg-amber-500' : 'bg-[#E24A24]'}`} />
              {isPaused ? (
                'Autopilot paused. Click to resume.'
              ) : (
                <>Auto-routing home in <span className="font-mono font-bold text-zinc-400">{countdown}s</span> (Hold)</>
              )}
            </button>
          </div>
        </div>

        {/* Right Side Hierarchy: Context Summary */}
        <div className="lg:col-span-6 flex items-center justify-center lg:justify-start pb-24 lg:pb-0">
          <p className="max-w-md text-center lg:text-left text-lg font-normal leading-relaxed text-zinc-500 tracking-wide">
            We couldn't find the page you're looking for.
          </p>
        </div>
      </div>

    
      {/* Use spark intead */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 lg:left-[45%] font-mono text-[10px] text-zinc-700 tracking-widest leading-none select-none opacity-40">
        <div className="grid grid-cols-4 gap-x-2 gap-y-1 font-light">
          <span>+</span><span>+</span><span></span><span></span>
          <span>+</span><span className="text-[#E24A24] font-bold">+</span><span>+</span><span></span>
          <span></span><span>+</span><span>+</span><span>+</span>
          <span>+</span><span></span><span>+</span><span></span>
          <span>+</span><span></span><span></span><span></span>
        </div>
      </div>

    </main>
  );
}