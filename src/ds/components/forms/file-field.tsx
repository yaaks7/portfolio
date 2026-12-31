'use client'
import { File as FileIcon, Upload, X } from 'lucide-react'
import { useId, useRef, useState, type DragEvent } from 'react'
import { Field } from '@base-ui/react/field'
import { fileSize } from '../../lib/format'
import { useText } from '../../lib/text'
import { cx } from '../../lib/cx'
import { TOUCH, useMedia } from '../../lib/use-media'
import { Messages, type FieldProps } from './field'

export type FileItem = {
  id: string
  name: string
  /** Bytes. */
  size?: number
  /** 0 to 1 while it uploads. Leave it out when it is done. */
  progress?: number
  /** Why this file failed. */
  error?: string
  /** Small picture shown instead of the icon. */
  preview?: string
}

/**
 * Files to send, dropped or chosen, with the state of each one.
 * @use Documents, photos, an import.
 * @avoid A file inside a message to the agent: Composer has its own button.
 * @example
 * <FileField label="Photos of the room" accept="image/*" multiple hint="JPG or PNG, 10 MB each." onAdd={(files) => console.log(files)} files={[
 *   { id: '1', name: 'window.jpg', size: 2400000 },
 *   { id: '2', name: 'desk.jpg', size: 4100000, progress: 0.6 },
 *   { id: '3', name: 'door.tiff', size: 48000000, error: 'Too big. The limit is 10 MB.' },
 * ]} onRemove={() => {}} />
 */
export function FileField({ label, hint, error, optional, hideLabel, disabled, name, className, files = [], onAdd, onRemove, accept, multiple }: FieldProps & {
  /** The key of its message in `errors` of Form. The files themselves are not in the values: the app has them. */
  name?: string
  /** What to show under the zone. The first one is the cover, if the app says so in `hint`. The app owns the list and the upload. */
  files?: FileItem[]
  /** Called with what was dropped or chosen. The browser does not check dropped files against `accept`: do it here. */
  onAdd: (files: File[]) => void
  onRemove?: (id: string) => void
  /** Same as the HTML attribute: "image/*", ".pdf". */
  accept?: string
  multiple?: boolean
}) {
  const text = useText(), touch = useMedia(TOUCH), id = useId(), input = useRef<HTMLInputElement>(null), [over, setOver] = useState(false)
  const add = (list: FileList | null) => { if (list?.length) onAdd(multiple ? [...list] : [list[0]]) }
  const drag = (on: boolean) => (e: DragEvent) => { e.preventDefault(); if (!disabled) setOver(on) }
  return (
    <Field.Root className={cx('ds-field', className)} invalid={!!error || undefined} disabled={disabled} name={name} data-field={name}>
      <label htmlFor={id} className={hideLabel ? 'ds-sr' : 'ds-field-label'}>{label}{optional && <span className="ds-field-optional"> {text.optional}</span>}</label>
      <div className="ds-drop" data-over={over || undefined} onDragOver={drag(true)} onDragLeave={drag(false)} onDrop={(e) => { drag(false)(e); if (!disabled) add(e.dataTransfer.files) }}>
        <Upload aria-hidden="true" /><span>{touch ? (multiple ? text.chooseFiles : text.chooseFile) : multiple ? text.dropFiles : text.dropFile}</span>
        <input ref={input} id={id} type="file" accept={accept} multiple={multiple} disabled={disabled} aria-describedby={`${id}-m`} aria-invalid={!!error || undefined} onChange={(e) => { add(e.target.files); e.target.value = '' }} />
      </div>
      <div id={`${id}-m`} className="ds-contents"><Messages hint={hint} error={error} /></div>
      {files.length > 0 && (
        <ul className="ds-files ds-list-reset">
          {files.map((f) => (
            <li key={f.id} data-error={f.error ? '' : undefined}>
              {f.preview ? <img src={f.preview} alt="" /> : <FileIcon aria-hidden="true" />}
              <div>
                <span className="ds-truncate">{f.name}</span>
                <small>{f.error ?? (f.progress !== undefined ? `${text.uploading}, ${Math.round(f.progress * 100)}%` : f.size !== undefined && fileSize(f.size))}</small>
                {f.progress !== undefined && !f.error && <span className="ds-files-bar" style={{ '--v': f.progress } as never} />}
              </div>
              {onRemove && <button type="button" className="ds-field-btn" aria-label={`${text.remove} ${f.name}`} onClick={() => onRemove(f.id)}><X /></button>}
            </li>
          ))}
        </ul>
      )}
    </Field.Root>
  )
}
