'use client'
import { Progress as Base } from '@base-ui/react/progress'
import { useLocale, useText } from '../../lib/text'
import { Button } from '../actions/button'
import { Loader } from './loader'

/**
 * How much is done.
 * @use A course, an upload, an import. Leave `value` out when the length is unknown.
 * @avoid A level that goes up and down: use Gauge. A wait of less than two seconds: use `loading` on the component.
 * @example
 * <Progress label="Probability" value={0.4} detail="5 of 12 lessons" />
 * <Progress label="Import" />
 */
export function Progress({ label, value, detail, hideLabel, ring, size = 56 }: {
  label: string
  /** From 0 to 1. Without it, the bar moves on its own. */
  value?: number
  /** Replaces the percentage. */
  detail?: string
  hideLabel?: boolean
  /** A circle, for a small place. */
  ring?: boolean
  /** Pixels, for the circle. */
  size?: number
}) {
  const locale = useLocale(), shown = value === undefined ? undefined : (detail ?? new Intl.NumberFormat(locale, { style: 'percent' }).format(value))
  const r = size / 2 - 2, turn = 2 * Math.PI * r
  return (
    <Base.Root className="ds-progress" data-ring={ring || undefined} value={value === undefined ? null : Math.round(value * 100)} getAriaValueText={() => shown ?? ''} aria-label={hideLabel || ring ? label : undefined}>
      {ring
        ? <Base.Track className="ds-progress-ring" style={{ width: size, height: size }} data-wait={value === undefined || undefined}>
            <svg width={size} height={size} aria-hidden="true"><circle cx={size / 2} cy={size / 2} r={r} /><circle cx={size / 2} cy={size / 2} r={r} strokeDasharray={turn} strokeDashoffset={turn * (1 - (value ?? 0.25))} /></svg>
            {value !== undefined && size >= 40 && <span>{Math.round(value * 100)}</span>}
          </Base.Track>
        : <>
            {!hideLabel && <div className="ds-progress-top"><Base.Label>{label}</Base.Label>{shown && <span>{shown}</span>}</div>}
            <Base.Track className="ds-progress-track"><Base.Indicator className="ds-progress-fill" /></Base.Track>
          </>}
    </Base.Root>
  )
}

/**
 * Grey shapes in the place of what is coming.
 * @use The first load of a block whose shape is known. Most components do it themselves with `loading`. It can sit where the text will be, such as the `text` of PageHeader. A Stat without `value` draws its own.
 * @avoid A refresh: keep the old content on screen. An action: use `loading` on the button.
 * @example
 * <Skeleton lines={3} />
 * <Skeleton height={160} />
 */
export function Skeleton({ lines = 1, height }: { /** Lines of text. */ lines?: number; /** One block of this many pixels, instead of lines. */ height?: number }) {
  const text = useText()
  return (
    <span className="ds-skeletons" role="status">
      {height ? <span className="ds-skeleton" style={{ height, width: '100%' }} /> : Array.from({ length: lines }, (_, i) => <span key={i} className="ds-skeleton" style={{ width: `${i === lines - 1 && lines > 1 ? 56 : 100 - ((i * 13) % 22)}%` }} />)}
      <span className="ds-sr">{text.loading}</span>
    </span>
  )
}

/**
 * Says if the work is saved.
 * @use Editors and settings that save by themselves. Next to the title.
 * @avoid A form with a button: the button shows it.
 * @example
 * <SaveState state="saved" detail="2 minutes ago" />
 * <SaveState state="failed" onRetry={() => {}} />
 */
export function SaveState({ state, detail, onRetry }: { state: 'unsaved' | 'saving' | 'saved' | 'failed'; /** A time, or the reason of the failure. */ detail?: string; onRetry?: () => void }) {
  const text = useText()
  return (
    <span className="ds-save" data-state={state} role="status">
      {state === 'saving' && <Loader size={14} />}
      <span>{{ unsaved: text.unsaved, saving: text.saving, saved: text.saved, failed: text.saveFailed }[state]}{detail && `, ${detail}`}</span>
      {state === 'failed' && onRetry && <Button size="sm" onClick={onRetry}>{text.retry}</Button>}
    </span>
  )
}
