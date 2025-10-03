import { Link } from '@tanstack/react-router'
import { Calendar, PawPrint } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

interface BookAppointmentTypeCardProps {
  title?: string
  description?: string
  content?: string
  buttonLink?: string
}

export function BookAppointmentTypeCard({title = "Book an Appointment", description = "Schedule a visit with our veterinary specialists", content = "Content here", buttonLink = "#"}:BookAppointmentTypeCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <div className="flex items-center text-xl text-primary">
            <Calendar className="mr-2 h-6 w-6" />
            {title}
          </div>
        </CardTitle>
        <CardDescription>Schedule a visit with our veterinary specialists</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-start">
            <PawPrint className="h-5 w-5 text-primary mr-3 mt-0.5" />
            <div>
              <h3 className="font-medium">{description}</h3>
              <p className="text-gray-600">{content}</p>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-center pb-6 pt-2">
        <Link to={buttonLink}>
          <Button variant="default" testId="book-now">
            Book Now
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
