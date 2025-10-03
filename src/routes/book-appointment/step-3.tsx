import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { ArrowLeftIcon, Calendar1Icon } from 'lucide-react'
import { useEffect } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { useBookAppointmentStore } from '@/routes/book-appointment/-steps.store'
import { hasAccess } from './-steps.utils.ts'
import {exportXml} from "@/utils/xml.utils.ts";

function SummaryPage() {
  const navigate = useNavigate()
  const { data, setCurrentStep } = useBookAppointmentStore()
  const variant = data.baseData.breed

  useEffect(() => {
    const step = 2
    const check = hasAccess(step, variant, data)
    if (!check.ok) navigate({ to: `/book-appointment/${variant}/step-2` })
    setCurrentStep(step)
  }, [variant, data, navigate, setCurrentStep])

  async function onBook() {
    toast.success('Appointment booked successfully!')
    await navigate({ params: { status: 'success', type: 'appointment' }, to: '/status/$status/$type' })
  }

  return (
    <div className="flex flex-col gap-2">
      <h3 className="col-span-2 font-bold text-xl">Base data</h3>
      {Object.entries(data.baseData).map(([key, value]) => (
        <div className="grid grid-cols-2" key={key}>
          <div className="text-gray-500">{key}</div>
          <div>{typeof value === 'string' ? value : `${value.Code} (version ${value.Version})`}</div>
        </div>
      ))}

      <h3 className="col-span-2 font-bold text-xl">Complementary data</h3>
      {Object.entries(data.complementaryData).map(([key, value]) => (
        <div className="grid grid-cols-2" key={key}>
          <div className="text-gray-500">{key}</div>
          <div>{value instanceof File ? value.name : value}</div>
        </div>
      ))}

      <div className="flex gap-18 mt-6">
        <Link to={`/book-appointment/${data.baseData.breed}/step-2`}>
          <Button testId="back" type="button" variant="link">
            <ArrowLeftIcon /> Back
          </Button>
        </Link>
        <Button testId="book" type="button" onClick={onBook}>
          Book that appointment <Calendar1Icon />
        </Button>
        <Button testId="button-export-xml" className="" onClick={() => exportXml(data)}>
          Export data as XML
        </Button>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/book-appointment/step-3')({
  component: SummaryPage,
})
