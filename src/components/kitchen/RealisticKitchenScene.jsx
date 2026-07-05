import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Lightbulb } from 'lucide-react'

const ZONES = [
  {
    id: 'fridge',
    label: 'Fridge',
    view: 'fridge',
    rect: { left: '0%', top: '8%', width: '18%', height: '84%' },
    preview: '/kitchen-assets/fridge_open.png',
    glow: 'bg-emerald-300/40',
    shadow: 'shadow-[0_20px_45px_-10px_rgba(52,211,153,0.45)]',
    // preview slides in from the fridge's left edge, out to its right —
    // reads like the door swinging open toward the viewer.
    slide: 'right',
  },
  {
    id: 'pantry',
    label: 'Pantry',
    view: 'pantry',
    rect: { left: '18%', top: '11%', width: '18%', height: '80%' },
    preview: '/kitchen-assets/pantry_open.png',
    glow: 'bg-amber-300/40',
    shadow: 'shadow-[0_20px_45px_-10px_rgba(251,191,36,0.5)]',
    slide: 'up',
  },
  {
    id: 'stove',
    label: 'Stove',
    view: 'recipes',
    rect: { left: '37%', top: '3%', width: '25%', height: '90%' },
    preview: '/kitchen-assets/stove.png',
    glow: 'bg-orange-300/40',
    shadow: 'shadow-[0_20px_45px_-10px_rgba(251,146,60,0.45)]',
    slide: 'up',
  },
  {
    id: 'counter',
    label: 'Counter',
    view: 'recipes',
    rect: { left: '61%', top: '48%', width: '39%', height: '50%' },
    preview: '/kitchen-assets/counter.png',
    glow: 'bg-lime-300/40',
    shadow: 'shadow-[0_20px_45px_-10px_rgba(163,230,53,0.45)]',
    slide: 'up',
    previewAlign: 'right',
  },
]

const PREVIEW_MOTION = {
  right: {
    initial: { opacity: 0, scale: 0.88, x: -36, rotateY: -30 },
    animate: { opacity: 1, scale: 1, x: 0, rotateY: -14 },
    exit: { opacity: 0, scale: 0.88, x: -36, rotateY: -30 },
  },
  up: {
    initial: { opacity: 0, scale: 0.88, y: 24, rotateY: -18 },
    animate: { opacity: 1, scale: 1, y: 0, rotateY: -8 },
    exit: { opacity: 0, scale: 0.88, y: 24, rotateY: -18 },
  },
}

function zoneCount(zoneId, { fridgeCount, pantryCount, readyRecipeCount }) {
  if (zoneId === 'fridge') return fridgeCount
  if (zoneId === 'pantry') return pantryCount
  if (zoneId === 'stove') return readyRecipeCount
  return null
}

export default function RealisticKitchenScene({ onNavigate, fridgeCount, pantryCount, readyRecipeCount, alertText }) {
  const [hovered, setHovered] = useState(null)
  const [clicked, setClicked] = useState(null)
  const [lightsOn, setLightsOn] = useState(true)
  const [bulbHovered, setBulbHovered] = useState(false)

  function handleClick(zone) {
    if (clicked) return
    setClicked(zone.id)
    setTimeout(() => onNavigate(zone.view), 260)
  }

  return (
    <div
      className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-cozy-lg bg-cream-100 shadow-lifted ring-1 ring-white/[0.06]"
      style={{ aspectRatio: '1672 / 941', perspective: 1800 }}
    >
      <img
        src="/kitchen-assets/kitchen_scene_dark.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />
      <img
        src="/kitchen-assets/kitchen_scene_full.png"
        alt="Your kitchen"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
          lightsOn ? 'opacity-100' : 'opacity-0'
        }`}
        draggable={false}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/25" />
      {/* vignette */}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_140px_50px_rgba(0,0,0,0.55)]" />

      {/* light switch — invisible until hover, same language as the appliance hotspots */}
      <motion.button
        type="button"
        onClick={() => setLightsOn((on) => !on)}
        onHoverStart={() => setBulbHovered(true)}
        onHoverEnd={() => setBulbHovered(false)}
        onFocus={() => setBulbHovered(true)}
        onBlur={() => setBulbHovered(false)}
        animate={{ scale: bulbHovered ? 1.15 : 1 }}
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        aria-label={lightsOn ? 'Turn lights off' : 'Turn lights on'}
        aria-pressed={lightsOn}
        className="absolute right-3 top-3 z-40 flex h-9 w-9 items-center justify-center focus:outline-none sm:right-5 sm:top-5"
      >
        <div
          className={`pointer-events-none absolute -inset-2 rounded-full bg-butter-300/60 blur-lg transition-opacity duration-500 ${
            bulbHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <Lightbulb
          size={20}
          className={`relative drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] transition-colors duration-300 ${
            lightsOn ? 'text-butter-200' : 'text-white/50'
          }`}
          fill={lightsOn ? 'currentColor' : 'none'}
          strokeWidth={1.75}
        />
        <span
          className={`pointer-events-none absolute right-0 top-full z-20 mt-2 whitespace-nowrap rounded-full border border-white/10 bg-black/70 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur-md transition-all duration-200 ${
            bulbHovered ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
          }`}
        >
          {lightsOn ? 'Lights off' : 'Lights on'}
        </span>
      </motion.button>

      {/* welcome bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center p-3 sm:p-5">
        <div className="pointer-events-auto rounded-2xl bg-black/35 px-4 py-2 text-center text-white shadow-soft backdrop-blur-md sm:px-6 sm:py-3">
          <h1 className="font-display text-sm font-semibold sm:text-xl">Welcome back to your kitchen 👋</h1>
          <p className="hidden text-xs text-white/80 sm:block sm:text-sm">Hover an appliance to peek inside, tap to open it</p>
        </div>
      </div>

      {ZONES.map((zone) => {
        const isHovered = hovered === zone.id
        const isClicked = clicked === zone.id
        const count = zoneCount(zone.id, { fridgeCount, pantryCount, readyRecipeCount })
        const showAlert = zone.id === 'fridge' && !!alertText
        const previewSide = zone.previewAlign === 'right'

        return (
          <motion.button
            key={zone.id}
            type="button"
            style={{ ...zone.rect, perspective: 1000 }}
            className="absolute cursor-pointer focus:outline-none"
            onHoverStart={() => setHovered(zone.id)}
            onHoverEnd={() => setHovered((h) => (h === zone.id ? null : h))}
            onFocus={() => setHovered(zone.id)}
            onBlur={() => setHovered((h) => (h === zone.id ? null : h))}
            onClick={() => handleClick(zone)}
            animate={{ scale: isClicked ? 0.97 : isHovered ? 1.025 : 1 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            aria-label={`Open ${zone.label}`}
          >
            {/* soft ambient glow — no hard edges, no button chrome */}
            <div
              className={`pointer-events-none absolute -inset-3 rounded-[2rem] blur-2xl transition-opacity duration-500 ${zone.glow} ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* expiring-soon indicator */}
            {showAlert && (
              <span className="absolute right-1.5 top-1.5 z-20 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-butter-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-butter-500" />
              </span>
            )}

            {/* small label — only visible on hover */}
            <span
              className={`pointer-events-none absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-black/70 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur-md transition-all duration-200 ${
                isHovered ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
              }`}
            >
              {zone.label}
              {count != null && <span className="text-white/50"> · {count}</span>}
              {showAlert && <span className="text-butter-400"> · {alertText}</span>}
            </span>

            {/* floating "door open" preview */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  {...PREVIEW_MOTION[zone.slide]}
                  transition={{ type: 'spring', damping: 18, stiffness: 220 }}
                  className={`pointer-events-none absolute z-30 hidden w-32 overflow-hidden rounded-2xl border border-white/20 sm:block sm:w-40 lg:w-48 ${zone.shadow} ${
                    zone.slide === 'right'
                      ? 'left-full top-1/2 ml-3 -translate-y-1/2'
                      : `-top-3 -translate-y-full ${previewSide ? 'right-0' : 'left-1/2 -translate-x-1/2'}`
                  }`}
                >
                  <img
                    src={zone.preview}
                    alt={`${zone.label} open`}
                    className="aspect-[1122/1402] w-full object-cover"
                    draggable={false}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        )
      })}
    </div>
  )
}
