<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Agent

The assistant: its face, its messages, its work.

`import { AgentFace, AgentNote } from '@/ds/agent'`

## AgentFace

The face of the assistant. It says what it is doing.

- Use it when: Next to its messages, in a notice, or large as the subject of a phone screen.
- Not for: A person: use Avatar. More than one large face per screen.

```tsx
<AgentFace name="Agent" />
<AgentFace name="Agent" state="listening" level={0.6} />
<AgentFace name="Agent" state="thinking" />
<AgentFace name="Agent" state="speaking" />
<AgentFace name="Agent" state="attention" />
<AgentFace name="Agent" state="error" />
<AgentFace name="Agent" state="off" />
```

```tsx
<AgentFace name="Agent" size={220} values={[7.4, 6.2, 6.4, 6.1, 6.6, 7.6, 7.8]} labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `name` required | `string` |  | Name of the agent in this product. Screen readers hear the name and the state. |
| `state` | `FaceState` | `'idle'` | attention: it needs the user. error: it failed. Nothing else changes its color. |
| `size` | `number` | `112` | Pixels. 32 next to a message, 96 to 132 in a notice, 200 to 320 as the subject of a phone screen. |
| `values` | `number[]` |  | 3 to 24 numbers drawn into the face, first one at the top, then clockwise. Say on screen what they are. |
| `labels` | `string[]` |  | One short label per value, written around the face: Mon, Tue. From 160 pixels, 12 at most. They need 28 pixels more on each side. |
| `level` | `number \| (() => number)` |  | Loudness from 0 to 1 while listening or speaking, or the function returned by `useLevel(stream)`. |

## AgentNote

The agent tells the user one thing.

- Use it when: A fact with what the agent suggests. In a Cell with tone="alert" when it needs an answer.
- Not for: A screen that already shows the face in large: a title, a text and two buttons in the Cell are enough there. A conversation: use Message. A message from the app itself: use Alert.

```tsx
<AgentNote name="Agent" state="attention" title="Two lessons are late" actions={<><Button variant="primary">Move them to Saturday</Button><Button>Leave them</Button></>}>You planned them for Tuesday and Wednesday. Saturday morning is free.</AgentNote>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `name` required | `string` |  | Name of the agent in this product. Screen readers hear the name and the state. |
| `size` | `number` | `112` | Pixels. 32 next to a message, 96 to 132 in a notice, 200 to 320 as the subject of a phone screen. |
| `state` | `FaceState` |  | attention: it needs the user. error: it failed. Nothing else changes its color. |
| `values` | `number[]` |  | 3 to 24 numbers drawn into the face, first one at the top, then clockwise. Say on screen what they are. |
| `title` required | `string` |  | The fact, in one short sentence. |
| `children` | `ReactNode` |  | What the agent suggests or did about it. |
| `actions` | `ReactNode` |  | At most two buttons. The first one is what the agent suggests. |

## Message

One message of a conversation with the agent.

- Use it when: Inside Conversation. For a text written in Markdown, put a RichText in it.
- Not for: A notice from the agent on a page: use AgentNote.

```tsx
<Message from="user">How much should I stake tomorrow?</Message>
<Message from="agent" name="Agent" actions={<CopyButton value="Two shares" iconOnly />}>Two shares. A third one would put you over your 5% limit.</Message>
<Message from="agent" name="Agent" state="error">I lost the connection to your calendar. Nothing was changed.</Message>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `from` required | `'user' \| 'agent'` |  |  |
| `name` | `string` |  | Name of the agent. Needed when it speaks. |
| `state` | `FaceState` |  | Face of the agent on this message. Leave it out once the message is finished. |
| `writing` | `boolean` |  | The text is still coming: a cursor blinks at the end. |
| `time` | `string` |  |  |
| `actions` | `ReactNode` |  | Under the message: copy, try again. |
| `children` required | `ReactNode` |  |  |

## Composer

Where the user writes to the agent. Enter sends, Shift and Enter goes to the next line.

- Use it when: At the bottom of a Conversation, or alone as the way into a phone screen.
- Not for: A message to a person: use MessageField. A comment: use Comments. A search: use SearchField.

```tsx
<Composer onSend={(m) => console.log(m)} onSpeak={() => {}} onFiles={() => {}} placeholder="Ask about your week" />
```

```tsx
<Composer onSend={() => {}} busy onStop={() => {}} />
```

```tsx
const [listening, setListening] = useState(false)
<Composer onSend={() => {}} onSpeak={() => setListening(!listening)} listening={listening} level={() => 0.4 + 0.35 * Math.sin(performance.now() / 210) * Math.sin(performance.now() / 530)} placeholder="Press the microphone" />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `onSend` required | `(message: string) => void` |  |  |
| `onSpeak` | `() => void` |  | Shows a microphone while the field is empty. Called again to stop, while `listening`. |
| `onFiles` | `(files: File[]) => void` |  | Shows a paper clip. Called with every file kept, each time the list changes. |
| `onStop` | `() => void` |  | Called by the square button while the agent works. |
| `busy` | `boolean` |  | The agent is answering. The user can still write. |
| `listening` | `boolean` |  | The microphone is on. The light rises with `level`, and the microphone button becomes a stop button. |
| `level` | `number \| (() => number)` |  | Loudness from 0 to 1, or the function returned by `useLevel(stream)`. |
| `light` | `boolean` | `true` | Light runs along the border when `busy` lasts more than three seconds. false when another effect is already on screen. |
| `placeholder` | `string` |  |  |
| `disabled` | `boolean` |  |  |
| `value` | `string` |  | To fill it from outside, with a suggestion for instance. |
| `onChange` | `(value: string) => void` |  |  |
| `tools` | `ReactNode` |  | Small controls on the left: model, mode. |
| `accept` | `string` |  | Files accepted, such as `image/*,.pdf`. |

## Suggestions

Things to ask, ready to press.

- Use it when: An empty conversation, or after an answer when the next step is clear. Three or four at most.
- Not for: Choices the agent needs an answer to: use Approval or RadioGroup.

```tsx
<Suggestions items={['Plan my week', 'What did I miss yesterday?', 'Quiz me on Kelly']} onPick={() => {}} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` required | `string[]` |  | Written as the user would say them. |
| `center` | `boolean` |  | Under a large face, whose text is in the middle. |
| `onPick` required | `(item: string) => void` |  |  |

## Conversation

The messages, the latest at the bottom. It follows the new ones, and stops when the user scrolls up.

- Use it when: Around Message, with Composer in `footer`.
- Not for: Messages between people: use MessageThread.

```tsx
<Conversation height={420} footer={<Composer onSend={() => {}} />}>
  <Message from="user">Move my lesson to tomorrow.</Message>
  <Message from="agent" name="Agent">Done. It is on Friday at 18:00, right after your run.</Message>
</Conversation>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `children` required | `ReactNode` |  | Message elements, and what goes between them: Thinking, ToolCall, Approval. |
| `footer` | `ReactNode` |  | Usually the Composer. It stays in place while the messages scroll. |
| `height` | `number \| string` | `'100%'` |  |
| `label` | `string` |  | Read aloud. "Conversation" without it. |
| `onMore` | `() => void` |  | Loads older messages. Leave it out when the first one is there. |
| `loadingMore` | `boolean` |  |  |

## Voice

Talking with the agent, the face as the subject.

- Use it when: A whole phone screen, or a Drawer, while the microphone is on.
- Not for: A short dictation: put the text in Composer.

```tsx
<Voice name="Agent" state="listening" level={0.5} heard="Move my lesson to" onMute={() => {}} onEnd={() => {}} />
```

```tsx
<Voice name="Agent" look="ring" state="speaking" level={0.5} said="Done. Your lesson is on Thursday at six." onMute={() => {}} onEnd={() => {}} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `name` required | `string` |  |  |
| `state` required | `FaceState` |  |  |
| `level` | `number \| (() => number)` |  | Loudness from 0 to 1. The face or the ring moves with it. It can be the function returned by `useLevel(stream)`. |
| `heard` | `ReactNode` |  | What the user says, as it is understood. |
| `said` | `ReactNode` |  | What the agent says. Always written too, for people who cannot hear it. |
| `muted` | `boolean` | `false` |  |
| `onMute` required | `(muted: boolean) => void` |  |  |
| `onEnd` required | `() => void` |  |  |
| `size` | `number` | `220` |  |
| `values` | `number[]` |  | Numbers drawn into the face. |
| `look` | `'face' \| 'ring'` | `'face'` | face: the agent has a character. ring: only a voice. Choose one for the whole product. |

## Thinking

What the agent is doing before it answers.

- Use it when: While it works for more than two seconds. Once finished it stays, closed, for people who want to check.
- Not for: One call to a tool that matters by itself: use ToolCall.

```tsx
<Thinking active steps={['Read your calendar', 'Compare with last week']} />
<Thinking seconds={8} steps={['Read your calendar', 'Compared with last week', 'Found a free slot']} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `active` | `boolean` |  | It is still working. |
| `seconds` | `number` |  | How long it took. |
| `steps` | `string[]` | `[]` | What it did, in the words of the user, the latest at the end. |
| `defaultOpen` | `boolean` |  |  |

## ToolCall

One tool used by the agent, with what it sent and what it received.

- Use it when: A call that changes something or that people may want to check: a search, an email, a file.
- Not for: Every small call: group them in Thinking.

```tsx
<ToolCall name="Search the calendar" state="running" />
<ToolCall name="Create an event" state="done" input="Lesson, Friday 18:00, 45 minutes" output="Created. No conflict." />
<ToolCall name="Send an email" state="failed" output="The address does not exist." />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `name` required | `string` |  | The action in plain words, not the name of the function. |
| `state` required | `'running' \| 'done' \| 'failed' \| 'stopped'` |  |  |
| `input` | `ReactNode` |  |  |
| `output` | `ReactNode` |  |  |
| `defaultOpen` | `boolean` |  |  |

## Approval

The agent asks before it acts.

- Use it when: Anything that spends money, sends something to someone, or cannot be undone. And anything at all when the user wants to say yes first.
- Not for: A question of the app itself: use ConfirmDialog. A choice without consequence: let the agent decide and say it.

```tsx
<Approval title="Send this email to the landlord?" onAllow={() => {}} onDeny={() => {}} allow="Send it">
  Hello, the heating stopped again this morning. Could someone come before Friday?
</Approval>
<Approval title="Book the 18:00 class for €14?" answer="allowed" />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` required | `string` |  | The action as a question, with the amount or the person in it. |
| `children` | `ReactNode` |  | Exactly what will be sent or changed. |
| `allow` | `string` |  | Names the action: "Send it", "Pay €14". |
| `deny` | `string` |  |  |
| `onAllow` | `() => void` |  |  |
| `onDeny` | `() => void` |  |  |
| `busy` | `boolean` |  |  |
| `answer` | `'allowed' \| 'denied'` |  | The user has answered. The buttons go, the answer stays. |
| `said` | `string` |  | In place of "Allowed" and "Not allowed", when the question was not a permission: "Moved", "Left as it was", "No longer needed". |

## Sources

Where an answer comes from.

- Use it when: Under every answer that states facts found somewhere.
- Not for: Links the agent only suggests: put them in the text.

```tsx
<Sources items={[{ title: 'Kelly criterion', from: 'Course, lesson 4', href: '/kelly' }, { title: 'Your trades in March', from: 'Journal', href: '/journal' }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` required | `{ title: string /** The site, the file, the date. */ from?: string href: string }[]` |  |  |

## Types

What goes in the props above. Import them with `import type`.

### FaceState

`'idle' | 'listening' | 'thinking' | 'speaking' | 'attention' | 'error' | 'off'`
