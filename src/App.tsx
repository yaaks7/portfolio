import { Analytics } from '@vercel/analytics/react'
import { useEffect, useRef, type AnchorHTMLAttributes } from 'react'
import { createBrowserRouter, Link, Navigate, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { DesignSystem, toMain } from '@/ds'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { titleOf } from './site'

/** Pages of the site change without a reload. Files, mail and other sites are plain links. */
function SiteLink({ href = '', ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const page = href.startsWith('/') && !/\.\w+$/.test(href)
  // eslint-disable-next-line jsx-a11y/anchor-has-content
  return page ? <Link to={href} {...rest} /> : <a href={href} {...rest} />
}

function Root() {
  const { pathname } = useLocation(), path = pathname.replace(/\/+$/, '') || '/', shown = useRef(path)
  useEffect(() => {
    document.title = titleOf(path)
    if (shown.current !== path) { shown.current = path; toMain() }
  }, [path])
  return (
    <DesignSystem link={SiteLink} locale="en-US">
      <Outlet />
      <ScrollRestoration />
      <Analytics />
    </DesignSystem>
  )
}

const router = createBrowserRouter([{
  Component: Root,
  HydrateFallback: () => null,
  children: [
    { path: '/', Component: Home },
    { path: '/projects/deep-ofi', lazy: async () => ({ Component: (await import('./pages/projects/DeepOfi')).DeepOfi }) },
    // Addresses of the first version of the site.
    ...['/projects', '/about'].map((path) => ({ path, element: <Navigate to="/" replace /> })),
    ...['/academic', '/experience', '/certificates'].map((path) => ({ path, element: <Navigate to="/background" replace /> })),
    { path: '*', Component: NotFound },
  ],
}])

export const App = () => <RouterProvider router={router} />
