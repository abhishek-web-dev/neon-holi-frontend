import { useState } from "react"

const Booking = () => {
  const pricePerTicket = 99

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    quantity: 1,
  })

  const [_errors, setErrors] = useState<any>({})

  const total = form.quantity * pricePerTicket

  const validate = () => {
    let newErrors: any = {}

    if (!form.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email format"
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      newErrors.phone = "Phone must be 10 digits"
    }

    if (form.quantity < 1) {
      newErrors.quantity = "Minimum 1 ticket required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handlePayment = async () => {
    const response = await fetch("http://localhost:5000/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount: total }),
    })

    const data = await response.json()

    const options = {
      key: "rzp_test_SHtt31KvYlPEIP", 
      amount: data.amount,
      currency: data.currency,
      name: "Neon Holi 2026",
      description: "Event Ticket Booking",
      order_id: data.id,
      handler: async function (response: any) {

  const verifyResponse = await fetch("http://localhost:5000/verify-payment", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
  razorpay_order_id: response.razorpay_order_id,
  razorpay_payment_id: response.razorpay_payment_id,
  razorpay_signature: response.razorpay_signature,
  name: form.name,
  email: form.email,
}),
  })

  const data = await verifyResponse.json()

  if (data.success) {
    window.location.href = "/success"
  } else {
    alert("Payment verification failed")
  }
},
      prefill: {
        name: form.name,
        email: form.email,
        contact: form.phone,
      },
      theme: {
        color: "#f472b6",
      },
    }

    const rzp = new (window as any).Razorpay(options)
    rzp.open()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validate()) {
      handlePayment()
    }
  }

  return (
    <section id="book" className="bg-black text-white py-20 px-6">
      <div className="max-w-4xl mx-auto bg-gray-900 p-10 rounded-xl shadow-lg">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-500 bg-clip-text text-transparent">
          Book Your Ticket
        </h2>

        <form className="grid gap-6" onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700"
          />

          <input
            type="number"
            min="1"
            value={form.quantity}
            onChange={(e) =>
              setForm({ ...form, quantity: Number(e.target.value) })
            }
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700"
          />

          <div className="text-lg font-semibold text-center">
            Total: ₹{total}
          </div>

          <button
            type="submit"
            className="bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-500 text-black font-bold py-3 rounded-lg hover:scale-105 transition duration-300"
          >
            Proceed to Payment
          </button>

        </form>
      </div>
    </section>
  )
}


export default Booking

