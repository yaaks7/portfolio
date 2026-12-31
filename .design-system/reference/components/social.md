<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Social

People who write to each other.

`import { Comments, ConversationList } from '@/ds/social'`

## Comments

What people say about one thing, with their answers.

- Use it when: Under an article, a lesson, a product, a task.
- Not for: A talk between people who know each other: use MessageThread. A note with stars: put Stars in the text.

```tsx
<Comments label="Comments" onAdd={() => {}} onReact={() => {}} comments={[
  { id: '1', who: { name: 'Noa Weiss' }, time: '2 h', text: 'The part about half stakes finally made it click.', reactions: [{ emoji: '👍', count: 4 }], replies: [{ id: '2', who: { name: 'Robin Hale' }, time: '1 h', badge: 'Author', text: 'Good. The next lesson starts from there.' }] },
  { id: '3', who: { name: 'Lee Tran' }, time: 'Monday', text: 'Is there a version without the maths?' },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Title above, with the number of comments, answers not counted. |
| `hideLabel` | `boolean` |  | When a Section around it already has the title: `<Section title="Reviews" action={<Stars value={4.6} count={38} />}>`. |
| `comments` required | `Comment[]` |  |  |
| `onAdd` | `(text: string, to?: string) => void` |  | Called with the text, and the id of the comment it answers. Without it, people only read. |
| `onReact` | `(id: string, emoji: string) => void` |  |  |
| `menu` | `(comment: Comment) => MenuEntry[]` |  | Edit, delete, report. |
| `count` | `number` |  | The total, when only some are loaded. |
| `empty` | `{ title: string; text?: string }` |  |  |

## ConversationList

The conversations of a person, the latest first.

- Use it when: The first screen of a messaging app, or the left side next to a MessageThread.
- Not for: Things the app tells: use NotificationList. Other lines with a picture: use List.

```tsx
<ConversationList label="Messages" current="robin" onOpen={() => {}} talks={[
  { id: 'robin', name: 'Robin Hale', preview: 'Is the lamp still for sale?', time: '9:41', unread: 2, online: true },
  { id: 'sam', name: 'Sam Okoro', time: '9:12', typing: true },
  { id: 'band', name: 'Thursday band', preview: 'Lee: I bring the small amp', time: 'Mon', muted: true },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. |
| `talks` required | `Talk[]` |  |  |
| `current` | `string` |  | Id of the open one. |
| `onOpen` | `(id: string) => void` |  | Called with the id. With `href` on each one, it is not needed. |
| `loading` | `boolean` |  |  |
| `error` | `string` |  |  |
| `onRetry` | `() => void` |  |  |
| `empty` | `{ title: string; text?: string; action?: ReactNode }` |  |  |

## MessageField

Where someone writes to someone else: a text, files, a voice.

- Use it when: In `footer` of MessageThread.
- Not for: Writing to the agent: use Composer. A remark under a post: Comments has its own field.

```tsx
<MessageField onSend={() => {}} onFiles={() => {}} onVoice={() => {}} placeholder="Message Robin" />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `onSend` required | `(text: string) => void` |  |  |
| `onFiles` | `(files: File[]) => void` |  | Shows a paper clip. Called with every file kept, each time the list changes. |
| `onVoice` | `(recording: Recording) => void` |  | Shows a microphone while the field is empty. |
| `tools` | `ReactNode` |  | One or two more buttons next to the paper clip: `<IconButton size="sm" label="Add a photo" icon={<Camera />} />`. When the icon alone would not be understood, one `Button size="sm" variant="quiet"` with a word. |
| `placeholder` | `string` |  |  |
| `disabled` | `boolean` |  | The other person left, or the sale is over. Say why in the placeholder. |
| `value` | `string` |  |  |
| `onChange` | `(value: string) => void` |  |  |
| `accept` | `string` |  | Files accepted, such as `image/*,.pdf`. |

## MessageThread

Messages between people, by day, the latest at the bottom.

- Use it when: A private conversation, a group, a talk between a buyer and a seller. With MessageField in `footer`.
- Not for: Talking with the agent: use Conversation. Remarks under a post: use Comments.

```tsx
<MessageThread height={460} label="Robin Hale" onRetry={() => {}} onReact={() => {}} typing={['Robin']} footer={<MessageField onSend={() => {}} onVoice={() => {}} onFiles={() => {}} />} messages={[
  { id: '1', from: { name: 'Robin Hale' }, at: '2027-03-13T18:02', text: 'Hello. Is the lamp still for sale?' },
  { id: '2', at: '2027-03-13T18:20', text: 'Yes. I can show it to you tomorrow.', state: 'read' },
  { id: '3', from: { name: 'Robin Hale' }, at: '2027-03-14T09:39', text: 'Perfect.', reactions: [{ emoji: '👍', count: 1, mine: true }] },
  { id: '4', from: { name: 'Robin Hale' }, at: '2027-03-14T09:40', content: <VoiceMessage src="/voice.mp3" seconds={9} levels={[.1, .5, .8, .4, .7, .9, .3, .1, .4, .8, .6, .9, .5, .2, .1, .6, .9, .7]} /> },
  { id: '6', at: '2027-03-14T09:40', event: 'Robin accepted 40 €' },
  { id: '5', at: '2027-03-14T09:41', text: 'At ten, in front of the station.', state: 'failed' },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Name of the person or of the group. |
| `messages` required | `ChatMessage[]` |  | The oldest first. |
| `footer` | `ReactNode` |  | A MessageField. What must stay in sight, such as an agreement and what to do next, is an Alert above it. |
| `height` | `number \| string` | `'100%'` |  |
| `typing` | `string[]` | `[]` | First names of the people who are writing. |
| `onRetry` | `(id: string) => void` |  | Sends again a message that failed. |
| `onReact` | `(id: string, emoji: string) => void` |  | Lets people answer with an emoji. |
| `menu` | `(message: ChatMessage) => MenuEntry[]` |  | What can be done with a message: copy, delete, report. |
| `onMore` | `() => void` |  | Loads older messages. Leave it out when the first one is there. |
| `loadingMore` | `boolean` |  |  |
| `loading` | `boolean` |  |  |
| `error` | `string` |  |  |
| `onReload` | `() => void` |  |  |
| `empty` | `{ title: string; text?: string }` |  |  |

## NotificationList

What happened while the person was away, the latest first.

- Use it when: A page or a Popover behind a bell.
- Not for: The result of what the person just did: use notify. Something to settle before going on: use Alert.

```tsx
<NotificationList label="Notifications" onRead={() => {}} onReadAll={() => {}} items={[
  { id: '1', group: 'Today', who: { name: 'Robin Hale' }, text: <><strong>Robin Hale</strong> made an offer of 40 € for your lamp.</>, time: '3 min', unread: true, href: '/offers/1', action: <Button size="sm">Answer</Button> },
  { id: '2', group: 'Today', icon: <Truck />, text: 'Your parcel arrives tomorrow before noon.', time: '2 h', unread: true, href: '/orders/88' },
  { id: '3', group: 'This week', who: { name: 'Noa Weiss' }, text: <><strong>Noa Weiss</strong> answered your comment.</>, time: 'Mon', href: '/lessons/kelly' },
]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Title above. |
| `items` required | `Notice[]` |  |  |
| `onRead` | `(id: string) => void` |  | Called with the id when one is opened. |
| `onReadAll` | `() => void` |  |  |
| `loading` | `boolean` |  |  |
| `error` | `string` |  |  |
| `onRetry` | `() => void` |  |  |
| `empty` | `{ title: string; text?: string }` |  |  |

## ProfileHeader

Who someone is: picture, name, a few words, figures, and what can be done.

- Use it when: At the top of the page of a person, a seller, a group.
- Not for: The account of the user in a menu: use AccountMenu. A person inside a text or a list: use Avatar.

```tsx
<ProfileHeader name="Robin Hale" handle="@robin" cover="/harbour.jpg" about="Old lamps, repaired at home. Sends on Mondays." badge={<Stars value={4.8} count={126} />}
  facts={[{ label: 'Sales', value: '212' }, { label: 'Followers', value: '1,904', href: '/robin/followers' }, { label: 'Answers in', value: '1 hour' }]}
  actions={<><Button variant="primary">Write to Robin</Button><Button>Follow</Button></>} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `name` required | `string` |  |  |
| `src` | `string` |  | Picture of the person. |
| `handle` | `ReactNode` |  | The short name, the city, the job. |
| `about` | `ReactNode` |  |  |
| `cover` | `string` |  | Wide picture above. It only decorates. |
| `badge` | `ReactNode` |  | Under the name: Stars, a Badge. |
| `facts` | `{ label: string; value: ReactNode; href?: string }[]` | `[]` | Two to four. |
| `actions` | `ReactNode` |  | One primary button, one or two others. |

## Reactions

Small answers under a message or a post, with how many people gave each one.

- Use it when: Messages, comments, posts.
- Not for: A note from one to five: use Rating. Keeping something for later: use ToggleButton.

```tsx
const [r, setR] = useState<Reaction[]>([{ emoji: '👍', count: 3, mine: true }, { emoji: '🙏', count: 1 }])
<Reactions items={r} onToggle={(emoji) => setR((l) => {
  const it = l.find((x) => x.emoji === emoji)
  if (!it) return [...l, { emoji, count: 1, mine: true }]
  return l.map((x) => (x === it ? { ...x, mine: !x.mine, count: x.count + (x.mine ? -1 : 1) } : x)).filter((x) => x.count > 0)
})} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `items` required | `Reaction[]` |  |  |
| `onToggle` | `(emoji: string) => void` |  | Adds the answer of the user, or takes it back. Without it, people only read. |
| `choices` | `string[]` | `CHOICES` | What the button offers. About six. |
| `addButton` | `boolean` | `true` | false when the button is somewhere else. |

## Types

What goes in the props above. Import them with `import type`.

### Comment

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `who` required | `Person` |  |
| `time` required | `string` | As shown: "2 h", "Monday". `timeAgo` helps. |
| `text` required | `ReactNode` |  |
| `badge` | `string` | Next to the name: Author, Seller. |
| `reactions` | `Reaction[]` |  |
| `replies` | `Comment[]` | One level only. |

### Person

| Field | Type | What it is |
|---|---|---|
| `name` required | `string` |  |
| `src` | `string` |  |

### Reaction

| Field | Type | What it is |
|---|---|---|
| `emoji` required | `string` |  |
| `count` required | `number` |  |
| `mine` | `boolean` |  |

### Talk

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `name` required | `string` | A person, a group, or the subject. |
| `src` | `string` | Picture of the person. |
| `preview` | `ReactNode` | Last message, as one line. |
| `time` | `string` | As shown: "9:41", "Mon". `formatWhen` helps. |
| `unread` | `number` | Messages not read yet. |
| `online` | `boolean` |  |
| `typing` | `boolean` | Someone is writing. Replaces the preview. |
| `muted` | `boolean` |  |
| `href` | `string` |  |

### ChatMessage

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `from` | `Person` | Who wrote it. Leave it out for the user. |
| `at` required | `Moment` | Local time, such as 2027-03-14T09:30. |
| `text` | `string` |  |
| `content` | `ReactNode` | A Picture, a VoiceMessage, a file, a product. Under the text when there is one. The bubble is its box: do not draw another one. |
| `event` | `string` | Something that happened, on a line of its own in the middle: "Robin accepted 40 €". Leave out the text and the content. In the locale of the app: write it with `useFormat`. |
| `state` | `'sending' \| 'sent' \| 'read' \| 'failed'` | Of a message from the user. |
| `reactions` | `Reaction[]` |  |

### Notice

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `who` | `Person` | The person it comes from. Otherwise `icon`. |
| `icon` | `ReactNode` | A lucide icon element, when it comes from the app. |
| `text` required | `ReactNode` | One sentence, with the name in <strong>. |
| `time` required | `string` | As shown: "3 min". `timeAgo` helps. |
| `unread` | `boolean` |  |
| `href` | `string` |  |
| `action` | `ReactNode` | A small button: Accept, Answer. |
| `group` | `string` | Title above this one and the next ones with the same: Today, This week. |
