import { Outlet } from 'react-router-dom'
import TargetCursor from '@/components/target_cursor'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden selection:bg-surface-container selection:text-primary">
      <TargetCursor targetSelector="a, button" spinDuration={2.5} />
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </div>
  )
}
