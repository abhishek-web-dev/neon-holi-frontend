import holiImage from "../assets/Holi_bg.png"
import { Link } from "react-router-dom"

const Hero = () => {
    return (
        <section
           className="min-h-screen mt-20 bg-cover bg-[center_30%] flex items-center justify-center text-center text-white px-6 relative"

            style={{
                backgroundImage: `url(${holiImage})`,
            }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/70"></div>

            {/* Content */}
            <div className="relative z-10 max-w-3xl">
                <h1 className="text-3xl md:text-5xl font-bold mb-6 mt-64 bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-500 bg-clip-text text-transparent">
                    NEON HOLI EVENT 2026 – BALLIA
                </h1>

                <p className="text-lg md:text-xl mb-6">
                    Get ready to experience Holi like never before with Ballia’s biggest Neon celebration.
                </p>

                <p className="text-2xl font-bold mb-8">
                    Entry Fee: ₹99 Only
                </p>

                <Link
  to="/book"
  className="bg-pink-500 hover:bg-pink-600 px-8 py-3 rounded-lg font-bold text-lg transition duration-300"
>
  Book Now
</Link>

            </div>
        </section>
    )
}

export default Hero
