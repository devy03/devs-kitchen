import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, SendHorizontal } from 'lucide-react'
import { useInventory } from '../../context/InventoryContext'
import { useToast } from '../../context/ToastContext'

const SUGGESTIONS = [
  'Add paneer, bell peppers, and onion',
  'I used half the paneer and one onion',
  'Remove milk',
]

export default function AICommandBar() {
  const { processCommand } = useInventory()
  const { showToast } = useToast()
  const [text, setText] = useState('')

  function runCommand(command) {
    const value = command.trim()
    if (!value) return
    const message = processCommand(value)
    showToast(message)
    setText('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    runCommand(text)
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 bg-gradient-to-t from-cream-100 via-cream-100/95 to-transparent pb-4 pt-8">
      <div className="mx-auto max-w-2xl px-4">
        <div className="mb-2 flex gap-1.5 overflow-x-auto scrollbar-none">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => runCommand(s)}
              className="shrink-0 rounded-full border border-white/[0.08] bg-cream-50/80 px-3 py-1 text-xs font-medium text-cocoa-500 backdrop-blur-sm transition hover:border-white/[0.14] hover:text-cocoa-700 active:scale-95"
            >
              {s}
            </button>
          ))}
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 rounded-full border border-terracotta-500/30 bg-cream-50/90 p-1.5 pl-4 shadow-[0_0_0_1px_rgba(249,115,22,0.12),0_16px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-shadow focus-within:border-terracotta-500/60 focus-within:shadow-glow"
        >
          <Sparkles size={18} className="shrink-0 text-terracotta-400" />
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Tell your kitchen what changed…"
            className="flex-1 bg-transparent text-sm text-cocoa-800 placeholder:text-cocoa-400 focus:outline-none sm:text-base"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-terracotta-500 to-terracotta-600 text-white transition hover:brightness-110 active:scale-90 disabled:opacity-30"
            aria-label="Send"
          >
            <SendHorizontal size={16} />
          </button>
        </motion.form>

        <p className="mt-2 text-center text-[10px] text-cocoa-400/60">
          © {new Date().getFullYear()} Dev's Kitchen. All rights reserved.
        </p>
      </div>
    </div>
  )
}
