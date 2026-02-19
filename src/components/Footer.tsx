import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaPhoneAlt, FaMusic } from "react-icons/fa"

const Footer = () => {
  return (
   <footer className="bg-[#0f172a] py-12 px-6">

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center md:text-left">
        
        {/* Event Info */}
        <div>
          <h3 className="text-4xl font-semibold mb-4 text-sky-400">
  Event Details
</h3>


          <div className="space-y-3 text-gray-300">
            <p className="flex items-center gap-2 justify-center md:justify-start">
              <FaCalendarAlt className="text-pink-400" />
              28 February 2026
            </p>

            <p className="flex items-center gap-2 justify-center md:justify-start">
              <FaClock className="text-yellow-400" />
              02:00 PM onwards
            </p>

            <p className="flex items-center gap-2 justify-center md:justify-start">
              <FaMapMarkerAlt className="text-red-400" />
              JMB Resort, Ballia
            </p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-4xl font-semibold mb-4 text-sky-400">
            Contact
          </h3>

          <div className="space-y-3 text-gray-300">
            <p className="flex items-center gap-2 justify-center md:justify-start">
              <FaPhoneAlt className="text-green-400" />
              +91 91110 01103
            </p>

            <p className="flex items-center gap-2 justify-center md:justify-start">
              <FaPhoneAlt className="text-green-400" />
              +91 81151 70451
            </p>

            <p className="flex items-center gap-2 justify-center md:justify-start">
              <FaPhoneAlt className="text-green-400" />
              +91 75250 18241
            </p>
          </div>
        </div>

        {/* About */}
        <div>
          <h3 className="text-4xl font-semibold mb-4 text-sky-400">
            Neon Holi 2026
          </h3>

          <p className="flex items-start gap-2 justify-center md:justify-start text-gray-300">
            <FaMusic className="text-purple-400 mt-1" />
            Don’t miss the most vibrant Neon Holi celebration in Ballia.
          </p>
        </div>

      </div>

      <div className="mt-10 text-center text-sm text-gray-500 border-t border-gray-700 pt-6">
        © 2026 Neon Holi Ballia. All Rights Reserved.
      </div>
    </footer>
  )
}

export default Footer
