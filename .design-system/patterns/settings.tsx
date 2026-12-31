'use client'
// Settings. Read line by line: no frame, no light, each control saves by itself and says so.
import { BookOpen, CalendarDays, CreditCard, ListTodo, Mail, MonitorSmartphone, Settings2, Sun } from 'lucide-react'
import { useRef, useState } from 'react'
import { Alert, AppShell, Avatar, Badge, Button, ConfirmDialog, FieldGroup, Form, List, ListItem, PageHeader, SaveState, Section, Segments, Select, Setting, SettingList, Switch, TextField, notify } from '@/ds'
import { TimeField } from '@/ds/dates'

const PAGES = [{ href: '/', label: 'Today', icon: <Sun /> }, { href: '/tasks', label: 'Tasks', icon: <ListTodo /> }, { href: '/courses', label: 'Learning', icon: <BookOpen /> }, { href: '/settings', label: 'Settings', icon: <Settings2 /> }]

export function Settings() {
  const [saving, setSaving] = useState<'saving' | 'saved'>('saved'), timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [theme, setTheme] = useState('auto'), [taken, setTaken] = useState<Record<string, string>>({})
  // Stands for the call that saves one setting.
  const save = () => { setSaving('saving'); clearTimeout(timer.current); timer.current = setTimeout(() => setSaving('saved'), 700) }
  return (
    <AppShell brand="Lumen" items={PAGES} current="/settings" width="reading">
      <PageHeader title="Settings" meta={<SaveState state={saving} />} />
      <Alert title="Confirm your new address" action={<Button size="sm" onClick={() => notify({ title: 'Email sent again' })}>Send again</Button>}>A link is waiting at robin@example.com. It works until tomorrow.</Alert>
      <Section title="Profile" text="What other people see.">
        <Form
          wide errors={taken} actions={<Button type="submit" variant="primary">Save the profile</Button>}
          onSubmit={(v) => { const used = v.username === 'admin'; setTaken(used ? { username: 'This name is taken. Try another one.' } : {}); if (!used) notify({ title: 'Profile saved' }) }}
        >
          <div className="flex items-center gap-5"><Avatar name="Robin Hale" size="lg" decorative /><Button>Change the picture</Button></div>
          <FieldGroup cols={2}>
            <TextField label="Name" name="name" defaultValue="Robin Hale" autoComplete="name" required />
            <TextField label="Username" name="username" defaultValue="robinh" autoComplete="username" hint="Letters, numbers and dashes." required />
          </FieldGroup>
        </Form>
      </Section>
      <Section title="Display">
        <SettingList>
          <Setting title="Theme" text="Auto follows your device."><Segments label="Theme" value={theme} onChange={(v) => { setTheme(v); save() }} options={[{ value: 'auto', label: 'Auto' }, { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} /></Setting>
          <Setting title="Language" text="Used in menus and emails."><Select label="Language" hideLabel defaultValue="en" onChange={save} options={[{ value: 'en', label: 'English' }, { value: 'fr', label: 'French' }, { value: 'es', label: 'Spanish' }, { value: 'it', label: 'Italian' }, { value: 'pt', label: 'Portuguese' }]} /></Setting>
          <Setting title="Less motion" text="Stops the movement of charts and of the agent."><Switch label="Less motion" hideLabel onChange={save} /></Setting>
        </SettingList>
      </Section>
      <Section title="Notifications">
        <SettingList>
          <Setting title="Daily summary" text="One email with what is planned."><Switch label="Daily summary" hideLabel defaultChecked onChange={save} /></Setting>
          <Setting title="Time of the summary"><TimeField label="Time of the summary" hideLabel defaultValue="07:15" onChange={save} /></Setting>
          <Setting title="Messages from the agent" text="Only when it needs your answer."><Switch label="Messages from the agent" hideLabel defaultChecked onChange={save} /></Setting>
        </SettingList>
      </Section>
      <Section title="Connections" text="The agent reads them. It asks before it writes.">
        <List label="Connections">
          <ListItem icon={<CalendarDays />} title="Calendar" text="Read 4 minutes ago" aside={<Badge>Connected</Badge>} action={<Button size="sm" variant="quiet">Disconnect</Button>} />
          <ListItem icon={<Mail />} title="Mail" text="Access ended on Monday" aside={<Badge tone="alert">Sign in again</Badge>} action={<Button size="sm">Reconnect</Button>} />
          <ListItem icon={<CreditCard />} title="Bank" text="Balance and spending" action={<Button size="sm">Connect</Button>} />
        </List>
      </Section>
      <Section title="Devices">
        <List label="Devices">
          <ListItem icon={<MonitorSmartphone />} title="This computer" text="Lyon, now" aside={<Badge tone="accent">Now</Badge>} />
          <ListItem icon={<MonitorSmartphone />} title="Phone" text="Lyon, yesterday at 22:40" action={<Button size="sm" variant="quiet">Sign out</Button>} />
        </List>
      </Section>
      <Section title="Delete the account">
        <SettingList>
          <Setting title="Delete everything" text="Your notes, courses and history. You have 14 days to change your mind.">
            <ConfirmDialog trigger={<Button variant="danger">Delete the account</Button>} title="Delete your account?" confirm="Delete the account" danger onConfirm={() => new Promise((ok) => setTimeout(ok, 900))}>Everything is removed after 14 days. Until then, signing in brings it back.</ConfirmDialog>
          </Setting>
        </SettingList>
      </Section>
    </AppShell>
  )
}
