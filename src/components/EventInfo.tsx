import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from "react-icons/fa"

const EventInfo = () => {
  return (
    <section className="bg-gradient-to-r from-pink-600 via-purple-600 to-yellow-500 text-white py-8 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

        {/* Date */}
        <div className="flex items-center gap-3 justify-center md:justify-start">
          <FaCalendarAlt className="text-2xl text-white opacity-80" />
          <div>
            <p className="text-xl uppercase tracking-wider opacity-70">Date</p>
            <p className="text-lg font-semibold">28 February 2026</p>
          </div>
        </div>

        {/* Time */}
        <div className="flex items-center gap-3 justify-center md:justify-start">
          <FaClock className="text-2xl text-white opacity-80" />
          <div>
            <p className="text-xl uppercase tracking-wider opacity-70">Time</p>
            <p className="text-lg font-semibold">02:00 PM onwards</p>
          </div>
        </div>

        {/* Venue */}
        <div className="flex items-center gap-3 justify-center md:justify-start">
          <FaMapMarkerAlt className="text-2xl text-white opacity-80" />
          <div>
            <p className="text-xl uppercase tracking-wider opacity-70">Venue</p>
            <p className="text-lg font-semibold">JMB Resort, Ballia</p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default EventInfo
