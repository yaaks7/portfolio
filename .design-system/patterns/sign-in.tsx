'use client'
// Sign in. One narrow column. The answer to a wrong password never says which of the two is wrong.
import { useState } from 'react'
import { Button, CodeField, Divider, Form, Link, PasswordField, SiteShell, TextField } from '@/ds'

/** Both calls give back nothing when it worked, or the sentence to show. */
export function SignIn({ onPassword, onCode }: { onPassword: (email: string, password: string) => Promise<string | void>; onCode: (email: string, code: string) => Promise<string | void> }) {
  const [step, setStep] = useState<'password' | 'code'>('password'), [email, setEmail] = useState(''), [failed, setFailed] = useState(''), [wait, setWait] = useState(false)
  const run = async (call: Promise<string | void>) => { setWait(true); setFailed(''); const problem = await call.catch(() => 'The server did not answer. Try again in a minute.'); setWait(false); setFailed(problem ?? '') }
  const show = (s: typeof step) => { setFailed(''); setStep(s) }
  return (
    <SiteShell brand="Lumen" width="form" links={[{ href: '/help', label: 'Help' }, { href: '/privacy', label: 'Privacy' }]}>
      {step === 'password' ? <>
        <h1 className="ds-title-2 mb-8">Welcome back</h1>
        <Form failed={failed} onSubmit={(v) => run(onPassword(String(v.email), String(v.password)))} actions={<Button type="submit" variant="primary" full loading={wait}>Sign in</Button>}>
          <TextField label="Email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <PasswordField label="Password" name="password" autoComplete="current-password" required />
        </Form>
        <Divider>or</Divider>
        <Button full onClick={() => show('code')} disabled={!email.includes('@')}>Email me a code</Button>
        <p className="mt-8 text-muted"><Link href="/password">I forgot my password</Link></p>
        <p className="mt-2 text-muted">New here? <Link href="/join">Create an account</Link></p>
      </> : <>
        <h1 className="ds-title-2">Check your email</h1>
        <p className="mt-3 mb-8 text-muted">We sent six digits to {email}. They work for 10 minutes.</p>
        <CodeField label="Code" disabled={wait} error={failed || undefined} onComplete={(code) => run(onCode(email, code))} />
        <div className="mt-8 flex flex-wrap gap-3"><Button onClick={() => setFailed('')}>Send a new code</Button><Button variant="quiet" onClick={() => show('password')}>Use my password</Button></div>
      </>}
    </SiteShell>
  )
}
