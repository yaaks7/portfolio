import type { ReactNode } from 'react'
import { AgentFace, type AgentFaceProps } from './agent-face'

/**
 * The agent tells the user one thing.
 * @use A fact with what the agent suggests. In a Cell with tone="alert" when it needs an answer.
 * @avoid A screen that already shows the face in large: a title, a text and two buttons in the Cell are enough there. A conversation: use Message. A message from the app itself: use Alert.
 * @example
 * <AgentNote name="Agent" state="attention" title="Two lessons are late" actions={<><Button variant="primary">Move them to Saturday</Button><Button>Leave them</Button></>}>You planned them for Tuesday and Wednesday. Saturday morning is free.</AgentNote>
 */
export function AgentNote({ name, state, values, size = 112, title, children, actions }: Pick<AgentFaceProps, 'name' | 'state' | 'values' | 'size'> & {
  /** The fact, in one short sentence. */
  title: string
  /** What the agent suggests or did about it. */
  children?: ReactNode
  /** At most two buttons. The first one is what the agent suggests. */
  actions?: ReactNode
}) {
  return (
    <div className="ds-note">
      <AgentFace name={name} state={state} values={values} size={size} />
      <div className="ds-note-body">
        <h2 className="ds-note-title">{title}</h2>
        {children && <p className="ds-note-text">{children}</p>}
      </div>
      {actions && <div className="ds-note-actions">{actions}</div>}
    </div>
  )
}
