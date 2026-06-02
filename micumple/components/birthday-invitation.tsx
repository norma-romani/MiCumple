'use client'

import { useState, useEffect, useRef } from 'react'
import { Heart, MapPin, Clock, Users } from 'lucide-react'

interface Guest {
  id: string
  name: string
  email: string
  guests: number
  timestamp: Date
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
  rotation: number
  vRotation: number
  color: string
}

export default function BirthdayInvitation() {
  const [guests, setGuests] = useState<Guest[]>([])
  const [isRegistered, setIsRegistered] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', guests: '1' })
  const [isAnimating, setIsAnimating] = useState(true)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])

  const createParticles = () => {
    const particles: Particle[] = []
    const colors = ['#ff006e', '#8338ec', '#00d9ff', '#fb5607', '#ffbe0b']

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8 - 2,
        life: 1,
        maxLife: Math.random() * 3 + 2,
        size: Math.random() * 8 + 4,
        rotation: Math.random() * Math.PI * 2,
        vRotation: (Math.random() - 0.5) * 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }
    return particles
  }

  useEffect(() => {
    if (!isAnimating) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current = particlesRef.current.filter((p) => p.life > 0)

      particlesRef.current.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.1
        p.life -= 1 / (60 * p.maxLife)
        p.rotation += p.vRotation

        ctx.save()
        ctx.globalAlpha = p.life
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size)
        ctx.restore()
      })

      if (particlesRef.current.length > 0 || isAnimating) {
        requestAnimationFrame(animate)
      }
    }

    animate()
  }, [isAnimating])

  useEffect(() => {
    if (!isAnimating) return

    const interval = setInterval(() => {
      particlesRef.current.push(...createParticles())
    }, 500)

    return () => clearInterval(interval)
  }, [isAnimating])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Por favor completa todos los campos')
      return
    }

    const newGuest: Guest = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      guests: parseInt(formData.guests),
      timestamp: new Date(),
    }

    setGuests([...guests, newGuest])
    setIsRegistered(true)
    setFormData({ name: '', email: '', guests: '1' })

    particlesRef.current.push(...createParticles())
    particlesRef.current.push(...createParticles())

    setTimeout(() => {
      setIsRegistered(false)
    }, 3000)
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-10"
      />

      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: "url('/fireworks.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-20 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {!isRegistered ? (
            <div className="space-y-8 animate-in fade-in duration-1000">
              <div className="text-center space-y-4">
                <div className="inline-block animate-bounce">
                  <div className="text-6xl">🎂</div>
                </div>
                <h1 className="text-5xl font-bold text-white drop-shadow-lg">
                  ¡Estás Invitado!
                </h1>
                <p className="text-xl text-white/90 font-light drop-shadow">
                  A mi cumpleaños
                </p>
              </div>

              <div className="bg-gradient-to-br from-white/20 via-white/10 to-white/5 backdrop-blur-2xl rounded-3xl p-8 border border-white/30 shadow-2xl space-y-6 hover:shadow-3xl transition-all duration-300">
                <div className="flex justify-around text-3xl animate-pulse">
                  <span>✨</span>
                  <span>🎉</span>
                  <span>🎊</span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 bg-white/10 rounded-xl p-4 backdrop-blur">
                    <div className="bg-red-500 rounded-lg p-2">
                      <span className="text-2xl">📅</span>
                    </div>
                    <div>
                      <p className="text-white/70 text-sm">Fecha</p>
                      <p className="text-white font-bold text-lg">14 de junio, 2026</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-white/10 rounded-xl p-4 backdrop-blur">
                    <div className="bg-blue-500 rounded-lg p-2">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm">Hora</p>
                      <p className="text-white font-bold text-lg">5:00 PM</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-white/10 rounded-xl p-4 backdrop-blur">
                    <div className="bg-pink-500 rounded-lg p-2">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm">Ubicación</p>
                      <p className="text-white font-bold text-lg">
                        Carabayllo, Jr. Amapolas 183
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-pink-500/30 to-purple-500/30 rounded-xl p-4 border border-white/20">
                  <div className="flex items-center gap-2 text-white">
                    <Users className="w-5 h-5" />
                    <span className="font-semibold">
                      {guests.length} {guests.length === 1 ? 'asistente' : 'asistentes'} confirmados
                    </span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    placeholder="Tu correo"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
                  />
                </div>

                <div>
                  <select
                    value={formData.guests}
                    onChange={(e) =>
                      setFormData({ ...formData, guests: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 transition cursor-pointer"
                  >
                    <option value="1" className="bg-gray-900">
                      1 persona
                    </option>
                    <option value="2" className="bg-gray-900">
                      2 personas
                    </option>
                    <option value="3" className="bg-gray-900">
                      3 personas
                    </option>
                    <option value="4" className="bg-gray-900">
                      4 personas
                    </option>
                    <option value="5" className="bg-gray-900">
                      5 personas
                    </option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-2xl text-lg"
                >
                  🎉 ¡SÍ, CONFIRMO MI ASISTENCIA!
                </button>
              </form>

              <p className="text-center text-white/70 text-sm">
                ¡Gracias por ser parte de mi celebración especial!
              </p>
            </div>
          ) : (
            <div className="text-center space-y-6 animate-in zoom-in duration-500">
              <div className="text-8xl animate-bounce">🎊</div>
              <h2 className="text-4xl font-bold text-white drop-shadow-lg">
                ¡Gracias {formData.name}!
              </h2>
              <p className="text-xl text-white/90 drop-shadow">
                Tu asistencia ha sido confirmada
              </p>
              <div className="flex items-center justify-center gap-2 text-white/80 drop-shadow">
                <Heart className="w-5 h-5 text-red-400 fill-red-400 animate-pulse" />
                <span>Te vemos el 14 de junio a las 5 PM</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
