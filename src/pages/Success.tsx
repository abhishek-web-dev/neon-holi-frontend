import { Link } from "react-router-dom"

const Success = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-black text-white text-center px-6">

      <h1 className="text-4xl md:text-5xl font-bold text-green-400 mb-6">
        🎉 Payment Successful!
      </h1>

      <p className="text-gray-400 mb-8">
        Your ticket has been booked successfully.
        <br />
        Event details will be shared on your email shortly.
      </p>

      <Link
        to="/"
        className="bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-500 text-black font-bold px-6 py-3 rounded-lg hover:scale-105 transition duration-300"
      >
        Back to Home
      </Link>

    </section>
  )
}

export default Success
