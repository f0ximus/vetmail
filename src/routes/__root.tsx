import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

const RootLayout = () => (
    <>
        <nav className="p-2 flex gap-2 justify-center">
            <Link to="/" className="[&.active]:font-bold">
                Home
            </Link>{' '}
            {/*<Link to="/about" className="[&.active]:font-bold">*/}
            {/*    About*/}
            {/*</Link>*/}
        </nav>
        <hr />
        <Outlet />
        <TanStackRouterDevtools />
    </>
)

export const Route = createRootRoute({ component: RootLayout })
