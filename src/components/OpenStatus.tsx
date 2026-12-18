import { useTime } from '../lib/time'

export default function OpenStatus({ compact = false }: { compact?: boolean }) {
  const { status } = useTime()
  return (
    <p className={`status ${compact ? 'status-compact' : ''}`} data-open={status.open}>
      <span className="status-dot" aria-hidden="true" />
      <span className="status-head">{status.headline}</span>
      {!compact && <span className="status-detail">{status.detail}</span>}
    </p>
  )
}
