import { useEffect, useRef, useState } from 'react'
import './App.css'

interface Asteroid {
  x: number
  y: number
  size: number
  velocity: { x: number; y: number }
}

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [asteroids, setAsteroids] = useState<Asteroid[]>([])
  const [gameLoop, setGameLoop] = useState<number>(0)

  useEffect(() => {
    // Initialize asteroids
    const initialAsteroids: Asteroid[] = Array.from({ length: 5 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 20 + Math.random() * 20,
      velocity: {
        x: (Math.random() - 0.5) * 4,
        y: (Math.random() - 0.5) * 4
      }
    }))
    setAsteroids(initialAsteroids)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const animate = () => {
      ctx.fillStyle = '#000'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Update and draw asteroids
      setAsteroids(prevAsteroids =>
        prevAsteroids.map(asteroid => {
          // Move asteroid
          const newX = asteroid.x + asteroid.velocity.x
          const newY = asteroid.y + asteroid.velocity.y

          // Wrap around screen
          const wrappedX = newX < 0 ? canvas.width : newX > canvas.width ? 0 : newX
          const wrappedY = newY < 0 ? canvas.height : newY > canvas.height ? 0 : newY

          // Draw asteroid
          ctx.beginPath()
          ctx.strokeStyle = '#fff'
          ctx.lineWidth = 2
          ctx.arc(asteroid.x, asteroid.y, asteroid.size, 0, Math.PI * 2)
          ctx.stroke()

          return {
            ...asteroid,
            x: wrappedX,
            y: wrappedY
          }
        })
      )

      const id = requestAnimationFrame(animate)
      setGameLoop(id)
    }

    animate()

    return () => {
      if (gameLoop) cancelAnimationFrame(gameLoop)
    }
  }, [gameLoop])

  return (
    <div className="game-container">
      <canvas ref={canvasRef} />
    </div>
  )
}

export default App