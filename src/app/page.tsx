import { Button } from '@/components/ui/button'
import TerminalOverlay from '@/components/ui/TerminalOverlay'
import UserPrograms from '@/components/UserPrograms'
import { ArrowRightIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import MaskEffect from '@/components/ui/maskeffect'

const HomePage = () => {
  return (
    <div className='flex flex-col min-h-screen text-foreground overflow-hidden'>
      <section className='relative z-10 py-24 flex-grow'>
        <div className='container mx-auto px-4'>
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative'>

            {/*CORNER DECLARATION */}
            <div className='absolute -top-10 left-0 w-40 h-40 border-l-2 border-t-2'></div>

            {/* left side content */}
            <div className='lg:col-span-7 space-y-8 relative'>
              <MaskEffect
                revealText={
                  <div className='space-y-8'>
                    <span className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-primary">
                      Experience<br />
                      Limitless Energy<br />
                      With AI-Powered<br />
                      Wellness Coaching
                    </span>
                    <div className="h-px w-full bg-gradient-to-r from-primary via-secondary to-primary opacity-50"></div>
                    <p className="text-xl text-primary">
                      Unlock tailored routines, real-time motivation, and next-gen nutrition.<br />
                      Your transformation starts with a single hover.
                    </p>
                    <div className="flex items-center gap-10 py-6 font-mono">
                      <div className="flex flex-col">
                        <div className="text-2xl text-primary">99.2%</div>
                        <div className="text-xs uppercase tracking-wider text-primary">GOAL ACHIEVEMENT</div>
                      </div>
                      <div className="h-12 w-px bg-gradient-to-b from-transparent via-border to-transparent"></div>
                      <div className="flex flex-col">
                        <div className="text-2xl text-primary">365</div>
                        <div className="text-xs uppercase tracking-wider text-primary">DAYS OF SUPPORT</div>
                      </div>
                      <div className="h-12 w-px bg-gradient-to-b from-transparent via-border to-transparent"></div>
                      <div className="flex flex-col">
                        <div className="text-2xl text-primary">2M+</div>
                        <div className="text-xs uppercase tracking-wider text-primary">HEALTH CHECKS</div>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 pt-6">
                      <Button
                        size="lg"
                        asChild
                        className="overflow-hidden bg-primary text-primary-foreground px-8 py-6 text-lg font-medium"
                      >
                        <Link href={"/generate-program"} className="flex items-center font-mono">
                          Start Your AI Journey
                          <ArrowRightIcon className="ml-2 size-5" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                }
              >
                <div className='space-y-8'>
                  <span className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
                    Unlock Your<br />
                    Best Self<br />
                    With Smart<br />
                    Health Insights
                  </span>
                  <div className="h-px w-full bg-gradient-to-r from-primary via-secondary to-primary opacity-50"></div>
                  <p className="text-xl text-white">
                    Hover to reveal how AI can transform your wellness journey.<br />
                    Personalized plans, real results.
                  </p>
                  <div className="flex items-center gap-10 py-6 font-mono">
                    <div className="flex flex-col">
                      <div className="text-2xl text-white">98%</div>
                      <div className="text-xs uppercase tracking-wider text-white">SUCCESS RATE</div>
                    </div>
                    <div className="h-12 w-px bg-gradient-to-b from-transparent via-border to-transparent"></div>
                    <div className="flex flex-col">
                      <div className="text-2xl text-white">24/7</div>
                      <div className="text-xs uppercase tracking-wider text-white">AI SUPPORT</div>
                    </div>
                    <div className="h-12 w-px bg-gradient-to-b from-transparent via-border to-transparent"></div>
                    <div className="flex flex-col">
                      <div className="text-2xl text-white">1M+</div>
                      <div className="text-xs uppercase tracking-wider text-white">MEALS TRACKED</div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 pt-6">
                    <Button
                      size="lg"
                      asChild
                      className="overflow-hidden bg-primary text-primary-foreground px-8 py-6 text-lg font-medium"
                    >
                      <Link href={"/generate-program"} className="flex items-center font-mono">
                        Start Your Transformation
                        <ArrowRightIcon className="ml-2 size-5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </MaskEffect>
            </div>

            {/* RIGHT SIDE CONTENT */}
            <div className='lg:col-span-5 relative'>
              {/* CORNER PIECES */}
              <div className="absolute -inset-4 pointer-events-none">
                <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-border" />
                <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-border" />
                <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-border" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-border" />
              </div>
              {/* IMAGE CONTAINER */}
              <div className='relative aspect-square max-w-lg mx-auto'>
                <div className='relative overlow-hidden rounded-lg bg-cyber-black'>
                  <img src="/new-ai.png" alt="AI Fitness Coach" className='size-full object-cover object-center' />
                  {/* SCAN LINE */}
                  <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,transparent_calc(50%-1px),var(--cyber-glow-primary)_50%,transparent_calc(50%+1px),transparent_100%)] bg-[length:100%_8px] animate-scanline pointer-events-none" />

                  {/* DECORATIONS ON TOP THE IMAGE */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/3 left-1/3 w-1/3 h-1/3 border border-primary/40 rounded-full" />

                    {/* Targeting lines */}
                    <div className="absolute top-1/2 left-0 w-1/4 h-px bg-primary/50" />
                    <div className="absolute top-1/2 right-0 w-1/4 h-px bg-primary/50" />
                    <div className="absolute top-0 left-1/2 h-1/4 w-px bg-primary/50" />
                    <div className="absolute bottom-0 left-1/2 h-1/4 w-px bg-primary/50" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                </div>

                {/*TERMINAL OVERLAY*/}
                <TerminalOverlay />

              </div>
            </div>

          </div>
        </div>
      </section>

      <UserPrograms />
    </div>
  )
}

export default HomePage