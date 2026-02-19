import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full h-20 bg-black text-white flex justify-between items-center px-6 z-50">
      <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-500 bg-clip-text text-transparent">
        Dizilight India Private Limited
      </h1>

      <Link
  to="/book"
  className="bg-pink-500 hover:bg-pink-600 px-4 py-2 rounded-lg font-semibold transition"
>
  Book Ticket
</Link>

    </nav>

    
  )
}

export default Navbar
