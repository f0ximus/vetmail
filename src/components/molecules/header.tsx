/* c8 ignore start */
import { Link } from '@tanstack/react-router'
import { HeadsetIcon, PawPrint } from 'lucide-react'
import { Button } from '../ui/button.tsx'

const routes = [
  { path: '/', label: 'Home' },
  { path: '/appointments', label: 'Appointments' },
  { path: '/export-appointment', label: 'Export' },
  { path: '/import-appointment', label: 'Import' },
  { path: '/keys', label: 'Keys' },
  // { path: '/about', label: 'About' },
]

export function Header() {
  return (
    <div className="flex gap-4 justify-between items-center">
      <Link to="/" className="flex text-primary items-center gap-2">
        <PawPrint />
        <h1 className="font-bold">Vet Mail</h1>
      </Link>
      <div className="flex gap-4">
        {routes.map(route => (
          <Link key={route.path} to={route.path} className="[&.active]:font-bold">
            {route.label}
          </Link>
        ))}
      </div>
      <Button testId="call-us" variant="outline">
        Call us <HeadsetIcon />
      </Button>
    </div>
  )
}
