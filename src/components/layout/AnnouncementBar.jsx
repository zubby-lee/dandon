
import { Truck } from 'lucide-react'

function AnnouncementBar() {
  return (
    <div className="bg-primary-dark px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
      <div className="flex items-center justify-center gap-2">
        <Truck size={16} />
        <p>
          Quality gadgets. Great deals. Nationwide delivery available.
        </p>
      </div>
    </div>
  )
}

export default AnnouncementBar
