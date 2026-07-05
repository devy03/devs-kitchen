import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, X } from 'lucide-react'
import { useToast } from '../../context/ToastContext'

const ICONS = {
  success: CheckCircle2,
  info: Info,
}

export default function ToastContainer() {
  const { toasts, dismissToast } = useToast()

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex flex-col items-center gap-2 px-4 sm:bottom-28">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = ICONS[toast.type] || CheckCircle2
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="pointer-events-auto flex max-w-md items-center gap-2 rounded-full border border-white/[0.08] bg-cream-50/95 px-4 py-2.5 text-sm font-semibold text-cocoa-800 shadow-lifted backdrop-blur-xl"
            >
              <Icon size={16} className="shrink-0 text-sage-300" />
              <span>{toast.message}</span>
              <button
                onClick={() => dismissToast(toast.id)}
                className="ml-1 shrink-0 rounded-full p-0.5 text-cocoa-400 hover:text-cocoa-800"
                aria-label="Dismiss"
              >
                <X size={14} />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
