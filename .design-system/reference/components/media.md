<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Media

Sound, voices and films.

`import { AudioPlayer, PlayerProvider } from '@/ds/media'`

## AudioPlayer

Plays a sound that has a title: a podcast, a piece of music, a lesson to listen to.

- Use it when: Anything longer than a minute. Starting one stops the other sounds of the page.
- Not for: Something that must go on when people change page: use NowPlaying. A message someone recorded: use VoiceMessage. A film: use VideoPlayer.

```tsx
<AudioPlayer src="/voice.mp3" title="The harbour before dawn" text="Episode 12" cover="/harbour.jpg" />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `src` required | `string` |  |  |
| `title` required | `string` |  |  |
| `text` | `ReactNode` |  | Who speaks or plays, the episode, the date. |
| `cover` | `string` |  | A square picture. |
| `skip` | `number` | `15` | Seconds of the two skip buttons. 0 removes them, for music. |
| `onEnd` | `() => void` |  |  |

## PlayerProvider

Keeps one sound going while people change page. Put it once, around the app, outside the pages.

- Use it when: Podcasts, music, courses to listen to. Read and drive it from any page with `useNowPlaying`.
- Not for: One sound that belongs to one page: use AudioPlayer.

```tsx
const tide = { id: 'tide', src: '/voice.mp3', title: 'The harbour before dawn', text: 'Low Water', cover: '/harbour.jpg', chapters: [{ at: 0, title: 'The first boat' }, { at: 4, title: 'The pilot' }] }
<PlayerProvider start={{ track: tide, at: 2 }}>
  <Chapters track={tide} />
  <NowPlaying />
</PlayerProvider>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `start` | `{ track: Track; at: number }` |  | What was playing last time and where, in seconds. It waits in the player, silent. When it comes from a server, it is taken once, when it arrives. |
| `onProgress` | `(track: Track, seconds: number) => void` |  | Every five seconds, after a jump, at each pause, when another sound starts, at `close()` and when the page closes. Time listened is the step since the last call, when it is under ten seconds: a longer one is a jump. Save the place at once, inside this function: an effect of React would come too late when the page closes. |
| `onEnd` | `(track: Track, player: Pick<State, 'play' \| 'close'>) => void` |  | At the end. `play(next)` goes on by itself: for the songs of an album. For episodes, in this order: `close()`, which saves the place once more, mark it as finished, then offer the next one with `notify`. |
| `children` required | `ReactNode` |  |  |

## NowPlaying

The player that stays at the bottom of every page. On the page of what plays, it opens in full by itself.

- Use it when: In `dock` of AppShell, inside a PlayerProvider. It shows nothing while the player is empty.
- Not for: In a page: use AudioPlayer, or Chapters for the list.

```tsx
<PlayerProvider start={{ track: { id: 'tide', src: '/voice.mp3', title: 'The harbour before dawn', text: 'Low Water', cover: '/harbour.jpg', href: '/episodes/tide', seconds: 2520, sample: true }, at: 1260 }}>
  <NowPlaying current="/today" />
</PlayerProvider>
```

```tsx
<PlayerProvider start={{ track: { id: 'pilot', src: '/voice.mp3', title: 'The pilot', href: '/episodes/pilot', chapters: [{ at: 0, title: 'The ladder' }, { at: 5, title: 'The channel' }] }, at: 3 }}>
  <NowPlaying current="/episodes/pilot" />
</PlayerProvider>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `current` | `string` |  | The real address on screen, such as "/episodes/tide", also when `current` of AppShell is the one of a list. When it is the `href` of what plays, all the controls show: the line to move in the sound, the speed, the next chapter. |
| `resume` | `string` |  | Address of the page that has its own "Resume", such as the home. On that page only, the small player waits until something has played, so that the page does not say the same thing twice. |
| `skip` | `number` | `15` | Seconds of the two skip buttons. 0 removes them, for music. |

## Chapters

The parts of a sound. The one that plays is marked, and a press on another starts there.

- Use it when: On the page of an episode, inside a PlayerProvider.
- Not for: The lessons of a course: use CourseOutline.

```tsx
<PlayerProvider><Chapters track={{ id: 'tide', src: '/voice.mp3', title: 'The harbour before dawn', chapters: [{ at: 0, title: 'The first boat' }, { at: 4, title: 'The pilot' }, { at: 7, title: 'Home' }] }} /></PlayerProvider>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `track` required | `Track` |  |  |
| `title` | `string` |  |  |

## VideoPlayer

Plays a film. The controls sit under the picture and stay visible. Keys: Space, the left and right arrows, M for the sound, C for the words, F for the whole screen.

- Use it when: A lesson, a demo, a clip.
- Not for: A film that moves alone as a background: it tires the eye and the battery. A film from another site: use its own frame.

```tsx
<VideoPlayer src="/harbour.webm" poster="/harbour.jpg" title="The harbour at dawn" captions={[{ src: '/harbour.vtt', lang: 'en', label: 'English' }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `src` required | `string` |  |  |
| `title` required | `string` |  | Read by screen readers. |
| `poster` | `string` |  | Shown before the first play. |
| `captions` | `{ src: string; lang: string; label: string }[]` | `[]` | WebVTT files. The first one shows from the start. Needed as soon as someone speaks. |
| `ratio` | `string` | `'16 / 9'` |  |
| `onEnd` | `() => void` |  |  |
| `onProgress` | `(seconds: number) => void` |  | Seconds seen, about four times per second. To start again at the same place later. |

## VoiceMessage

A recorded voice, to listen to. The bars are its loudness.

- Use it when: Inside a message, a comment, a note.
- Not for: A long sound with a title: use AudioPlayer. The agent speaking: use Voice.

```tsx
<VoiceMessage src="/voice.mp3" seconds={9} levels={[.1, .5, .8, .4, .7, .9, .3, .1, .4, .8, .6, .9, .5, .2, .1, .6, .9, .7, .4, .8, .3, .1, .5, .7, .9, .4, .6, .2]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `src` required | `string` |  |  |
| `seconds` | `number` |  | Length, shown before the file is loaded. VoiceRecorder gives it. |
| `levels` | `number[]` |  | Loudness over time, from 0 to 1. VoiceRecorder gives it. Without it, a plain line. |

## VoiceRecorder

Records a voice, lets the person listen, then send or throw away. The browser asks for the microphone at the first press. It needs a page in https.

- Use it when: A voice note, an answer to say aloud. MessageField already has one.
- Not for: Talking with the agent: use Voice. Turning speech into text: use Composer with `listening`.

```tsx
<VoiceRecorder onSend={(r) => console.log(r.seconds, r.blob.size)} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `onSend` required | `(recording: Recording) => void` |  | The sound, its length and its bars. Send `blob` to the server, keep the rest for VoiceMessage. |
| `onCancel` | `() => void` |  | Called when the person throws it away. |
| `now` | `boolean` |  | Starts at once, when a button of the page was the first press. |
| `max` | `number` | `300` | Seconds. It stops by itself. |

## Types

What goes in the props above. Import them with `import type`.

### Track

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `src` required | `string` |  |
| `title` required | `string` |  |
| `text` | `string` | The show, the artist, the course. |
| `cover` | `string` | A square picture. |
| `href` | `string` | Its page. NowPlaying opens it, and shows all the controls when people are on it. |
| `seconds` | `number` | Length in seconds, shown until the file says it. |
| `sample` | `boolean` | Before the real files are there: a short sound stands for this one. It repeats until `seconds`, and everything counts as if it were the real one. |
| `chapters` | `{ at: number; title: string }[]` | In order. `at` is in seconds. |

### Recording

| Field | Type | What it is |
|---|---|---|
| `blob` required | `Blob` |  |
| `seconds` required | `number` |  |
| `levels` required | `number[]` |  |
