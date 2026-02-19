const highlights = [
  { icon: "🎧", title: "Live DJ" },
  { icon: "🍔", title: "Food Stalls" },
  { icon: "🌈", title: "Neon Bands" },
  { icon: "📸", title: "Selfie Zone" },
  { icon: "🥤", title: "Welcome Drink" },
  { icon: "🎟", title: "VIP & Public Zones" },
]

const Highlights = () => {
  return (
    <section className="bg-black text-white py-20 px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-14 bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-500 bg-clip-text text-transparent">
        Event Highlights
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {highlights.map((item, index) => (
          <div
            key={index}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 hover:scale-105 transition duration-300 hover:border-pink-500"
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-lg font-semibold">{item.title}</h3>
          </div>
        ))}
      </div>

      
    </section>
  )
}

export default Highlights
