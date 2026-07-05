import { Clock, AlertTriangle, CheckCircle2, HelpCircle } from 'lucide-react'
import { getExpiryStatus, getExpiryLabel } from '../../utils/expiry'

const STYLES = {
  none: { className: 'bg-cocoa-50 text-cocoa-400', Icon: HelpCircle },
  fresh: { className: 'bg-sage-100 text-sage-300', Icon: CheckCircle2 },
  soon: { className: 'bg-butter-100 text-butter-400', Icon: Clock },
  today: { className: 'bg-terracotta-100 text-terracotta-400', Icon: AlertTriangle },
  expired: { className: 'bg-tomato-100 text-tomato-400', Icon: AlertTriangle },
}

export default function ExpiryBadge({ expiryDate }) {
  const status = getExpiryStatus(expiryDate)
  const label = getExpiryLabel(expiryDate)
  const { className, Icon } = STYLES[status]

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold ${className}`}>
      <Icon size={12} strokeWidth={2.5} />
      {label}
    </span>
  )
}
