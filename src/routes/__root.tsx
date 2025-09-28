import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import {Header} from "@/components/molecules/header.tsx";

const RootLayout = () => (
    <div className="flex flex-col gap-4 h-full">
        <Header />
        <div className="border-stone-600 border-t mt-4 mb-2 w-1/3 mx-auto h-1"/>
        <Outlet/>
        <TanStackRouterDevtools/>
    </div>
)

export const Route = createRootRoute({component: RootLayout})
