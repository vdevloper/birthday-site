'use client'

import { useEffect, useRef } from 'react'

export default function BirthdayLetter() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number | null = null

    // Set canvas size
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    // Particle system
    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      radius: number
      opacity: number
      maxOpacity: number
      update: () => void
      draw: (ctx: CanvasRenderingContext2D) => void
    }> = []

    // Create particle factory
    const createParticle = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 1.5,
      maxOpacity: Math.random() * 0.15 + 0.05,
      opacity: 0,
      update() {
        this.x += this.vx
        this.y += this.vy

        if (this.x < 0) this.x = canvas.width
        if (this.x > canvas.width) this.x = 0
        if (this.y < 0) this.y = canvas.height
        if (this.y > canvas.height) this.y = 0

        this.opacity =
          this.maxOpacity +
          Math.sin(Date.now() * 0.001 + this.x) * this.maxOpacity * 0.3
      },
      draw(ctxRef: CanvasRenderingContext2D) {
        ctxRef.fillStyle = `rgba(232, 183, 196, ${this.opacity})`
        ctxRef.beginPath()
        ctxRef.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctxRef.fill()
      },
    })

    // Create particles (light points)
    for (let i = 0; i < 25; i++) {
      particles.push(createParticle())
    }

    // Floating hearts
    const hearts: Array<{
      x: number
      y: number
      vx: number
      vy: number
      rotation: number
      rotationSpeed: number
      opacity: number
      maxOpacity: number
      update: () => void
      draw: (ctx: CanvasRenderingContext2D) => void
    }> = []

    const createHeart = () => ({
      x: Math.random() * canvas.width,
      y: canvas.height + 50,
      vx: (Math.random() - 0.5) * 0.5,
      vy: -Math.random() * 0.8 - 0.3,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      maxOpacity: Math.random() * 0.08 + 0.02,
      opacity: 0,
      update() {
        this.x += this.vx
        this.y += this.vy
        this.rotation += this.rotationSpeed
        this.opacity =
          this.maxOpacity * (1 + Math.sin(Date.now() * 0.003) * 0.3)

        if (this.y < -50 || this.x < -50 || this.x > canvas.width + 50) {
          this.y = canvas.height + 50
          this.x = Math.random() * canvas.width
          this.rotation = Math.random() * Math.PI * 2
        }
      },
      draw(ctxRef: CanvasRenderingContext2D) {
        ctxRef.save()
        ctxRef.translate(this.x, this.y)
        ctxRef.rotate(this.rotation)
        ctxRef.fillStyle = `rgba(255, 105, 180, ${this.opacity})`
        ctxRef.scale(2, 2)

        // Proper heart shape
        const x = 0,
          y = 0
        ctxRef.beginPath()
        ctxRef.moveTo(x, y - 2)
        
        // Left lobe
        ctxRef.bezierCurveTo(
          x - 4,
          y - 6,
          x - 6,
          y - 6,
          x - 6,
          y - 2
        )
        ctxRef.bezierCurveTo(
          x - 6,
          y + 1,
          x - 4,
          y + 3,
          x,
          y + 6
        )
        
        // Right lobe
        ctxRef.bezierCurveTo(
          x + 4,
          y + 3,
          x + 6,
          y + 1,
          x + 6,
          y - 2
        )
        ctxRef.bezierCurveTo(
          x + 6,
          y - 6,
          x + 4,
          y - 6,
          x,
          y - 2
        )
        ctxRef.fill()

        ctxRef.restore()
      },
    })

    // Create floating hearts
    for (let i = 0; i < 15; i++) {
      hearts.push(createHeart())
    }


    const animate = () => {
      const currentCtx = canvasRef.current?.getContext('2d')
      if (!currentCtx) return

      // Clear canvas with gradient
      const gradient = currentCtx.createLinearGradient(0, 0, 0, canvas.height)
      gradient.addColorStop(0, '#342A40')
      gradient.addColorStop(1, '#1E1A2B')
      currentCtx.fillStyle = gradient
      currentCtx.fillRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles
      particles.forEach((p) => {
        p.update()
        p.draw(currentCtx)
      })

      // Update and draw floating hearts
      hearts.forEach((h) => {
        h.update()
        h.draw(currentCtx)
      })

      animationId = requestAnimationFrame(animate)
    }

    // Start animation immediately
    animate()

    // Handle resize
    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)

    return () => {
      if (animationId !== null) {
        cancelAnimationFrame(animationId)
      }
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#1E1A2B]">
      {/* Animated background canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-0"
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Section 1: Hero */}
        <section className="flex min-h-screen w-full flex-col items-center justify-center px-4 py-20 text-center">
          <h1 className="font-playfair fade-up mb-4 text-4xl font-bold tracking-tight text-[#F5EDE3] sm:text-5xl md:text-7xl lg:text-8xl">
            A Little Late
          </h1>
          <h2 className="font-playfair fade-up-delay-1 mb-8 text-3xl font-bold text-[#F5EDE3] sm:text-4xl md:text-6xl">
            But Meant Deeply
          </h2>
          <p className="fade-up-delay-2 mb-4 text-base font-light text-[#C9C3D5] sm:text-lg md:text-xl">
            Happy Belated Birthday, Shalu
          </p>
          <p className="fade-up-delay-3 max-w-lg text-xs text-[#C9C3D5] sm:text-sm md:text-base">
            Some wishes follow dates.
            <br />
            Some follow the heart.
          </p>
        </section>

        {/* Section 2: Statement */}
        <section className="flex min-h-screen w-full flex-col items-center justify-center px-4 py-20 text-center">
          <p className="fade-up max-w-2xl font-cormorant text-xl font-light text-[#F5EDE3] sm:text-2xl md:text-4xl">
            Some people become important without trying.
          </p>
        </section>

        {/* Section 3: Letter Card */}
        <section className="flex min-h-screen w-full flex-col items-center justify-center px-3 py-12 sm:px-4 md:py-16">
          <div className="fade-up w-full max-w-2xl rounded-2xl glow-border bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8 md:p-12">
            <p className="mb-6 font-cormorant text-base font-light text-[#F5EDE3] sm:text-lg md:text-xl">
              For Shalu,
            </p>

            <div className="space-y-5 font-cormorant text-xs leading-relaxed text-[#C9C3D5] sm:text-sm md:text-base md:space-y-6">
              <p>
                Some wishes arrive on time.
                <br />
                Some arrive with meaning.
              </p>

              <p>
                This one took the longer road
                <br />
                not because it mattered less,
                <br />
                but because some feelings don't rush.
              </p>

              <p>
                Out of all the random moments life throws at us,
                <br />
                some people quietly become permanent.
                <br />
                No big announcements.
                <br />
                No dramatic scenes.
                <br />
                Just presence that stays.
              </p>

              <p>You are that kind of presence.</p>

              <p>
                Comfort without trying.
                <br />
                Support without noise.
                <br />
                Understanding without explanation.
              </p>

              <p>
                There are people we talk to,
                <br />
                and then there are people
                <br />
                who feel like a place to rest.
              </p>

              <p>You became that place.</p>

              <p>
                It's strange how someone can become important
                <br />
                without a single important moment.
                <br />
                Just conversations.
                <br />
                Just time.
                <br />
                Just consistency.
              </p>

              <p>And somehow that becomes everything.</p>

              <p>
                If life were written like poetry,
                <br />
                you would not be the loud metaphor
                <br />
                you would be the line that holds the whole meaning
                together.
              </p>

              <p>
                Some people pass through life like weather.
                <br />
                You stayed like gravity.
              </p>

              <p>
                And maybe I don't say it enough,
                <br />
                but knowing you exist in my life
                <br />
                makes things lighter in ways I can't fully explain.
              </p>

              <p>
                So this isn't just a birthday wish.
                <br />
                It's a quiet thank you.
                <br />
                For being steady.
                <br />
                For being real.
                <br />
                For being someone I never have to pretend around.
              </p>

              <p>
                I hope this year treats you with the same gentleness
                <br />
                you give others without even noticing.
              </p>

              <p>
                And even if this wish arrived after the date,
                <br />
                the feeling behind it has been here all along.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Lines */}
        <section className="flex min-h-screen w-full flex-col items-center justify-center px-4 py-20 text-center">
          <div className="fade-up space-y-5 font-cormorant text-base text-[#F5EDE3] sm:text-lg md:text-2xl">
            <p>Not all important things make noise</p>
            <p>You are one of the calm parts of my world</p>
            <p>Some bonds don't need names to be real</p>
            <p>There's comfort in knowing you're there</p>
          </div>
        </section>

        {/* Section 5: Hindi Text */}
        <section className="flex min-h-screen w-full flex-col items-center justify-center px-4 py-20 text-center">
          <div className="fade-up max-w-2xl space-y-6 font-cormorant text-xs text-[#C9C3D5] sm:text-sm md:text-lg md:space-y-8">
            <div className="space-y-3 md:space-y-4">
              <p>कुछ लोग ज़िंदगी में शोर बनकर नहीं आते,</p>
              <p>वो सुकून बनकर ठहर जाते हैं।</p>
            </div>

            <div className="space-y-3 md:space-y-4">
              <p>ना वादे बड़े, ना बातें गहरी,</p>
              <p>बस मौजूदगी ही काफी हो जाती है।</p>
            </div>

            <div className="space-y-3 md:space-y-4">
              <p>आप उन लफ़्ज़ों जैसी हैं</p>
              <p>जो कविता में लिखे तो जाते हैं,</p>
              <p>पर उनका मतलब पढ़ने के बाद समझ आता है।</p>
            </div>

            <div className="space-y-3 md:space-y-4">
              <p>देर से आई ये दुआ,</p>
              <p>पर एहसास कभी देर से नहीं आया।</p>
            </div>
          </div>
        </section>

        {/* Section 6: Final */}
        <section className="flex min-h-screen w-full flex-col items-center justify-center px-4 py-20 text-center">
          <h3 className="font-playfair fade-up mb-4 text-3xl font-bold text-[#F5EDE3] sm:text-4xl md:text-6xl">
            Late words.
          </h3>
          <h4 className="font-playfair fade-up-delay-1 mb-8 text-2xl font-bold text-[#F5EDE3] sm:text-3xl md:text-5xl">
            On-time feelings.
          </h4>
          <p className="fade-up-delay-2 max-w-lg text-base text-[#C9C3D5] sm:text-lg md:text-xl">
            Some people stay. That's enough.
          </p>

          {/* Decorative heart outlines */}
          <div className="fade-up-delay-3 mt-10 flex gap-6 opacity-20 sm:gap-8 md:mt-12">
            <Heart />
            <Heart />
            <Heart />
          </div>
        </section>

        {/* Footer with subtle paw prints */}
        <footer className="flex flex-col items-center justify-center px-4 py-12 text-center opacity-10">
          <div className="flex gap-4">
            <Paw />
            <Paw />
            <Paw />
          </div>
        </footer>
      </div>
    </div>
  )
}

// Heart SVG component
function Heart() {
  return (
    <svg
      className="h-12 w-12 stroke-[#D9A5B3]"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 13.5 9 13.5s9-6.28 9-13.5z"
      />
    </svg>
  )
}

// Paw print SVG component
function Paw() {
  return (
    <svg
      className="h-8 w-8 fill-[#E8B7C4]"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="6" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="12" r="2.5" />
      <circle cx="5" cy="18" r="2.5" />
      <circle cx="19" cy="18" r="2.5" />
    </svg>
  )
}
