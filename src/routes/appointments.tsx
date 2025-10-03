import { createFileRoute } from '@tanstack/react-router'
import {BookAppointmentTypeCard} from "@/components/molecules/appointment-type-card.tsx";

function RouteComponent() {
    return (
        <div className="container mx-auto px-4 py-16">
            <div className="flex flex-col items-center justify-center mb-12">
                <h1 className="text-4xl font-bold text-center text-primary">Appointment types</h1>
                <p className="mt-4 text-xl text-gray-600 text-center max-w-2xl">Select the right appointment for your furry</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <BookAppointmentTypeCard title="CARE II - BEHAVIOUR" description="For cats and dogs" content="For all your behavioral questions" buttonLink="/book-appointment/step-1"/>
                <BookAppointmentTypeCard title="CARE III - CONSULTATION" description="For cats and dogs" content="Can be a first consultation" buttonLink="/book-appointment/step-1"/>
                <BookAppointmentTypeCard title="CARE IV - FOLLOW-UP" description="For cats and dogs" content="Follow-up after a first consultation" buttonLink="/book-appointment/step-1"/>
                <BookAppointmentTypeCard title="CARE V - LIGHT CARES" description="For cats and dogs" content="Ideal if you need a specific care" buttonLink="/book-appointment/step-1"/>
            </div>

            <div className="mt-16 text-center text-gray-500">
                <p>Need assistance? Contact our clinic at (555) 123-4567</p>
            </div>
        </div>
    )
}

export const Route = createFileRoute('/appointments')({
    component: RouteComponent,
})
