import React, { useState } from "react";

export default function PaymentForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    amount: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handlePayment(e) {
    e.preventDefault();

    const options = {
      key: "RAZORPAY_KEY_ID", // 🔑 Replace with your Razorpay Key ID
      amount: Number(form.amount) * 100, // amount in paise
      currency: "INR",
      name: form.name || "Test User",
      description: "Simple Payment",
      prefill: {
        name: form.name,
        email: form.email,
        contact: form.phone,
      },
      handler: function (response) {
        alert("Payment Successful! ID: " + response.razorpay_payment_id);
      },
      theme: {
        color: "#4F46E5",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  }

  return (
    <div className="max-w-md mx-auto my-10 p-6 bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-semibold mb-4">Simple Payment Form</h2>
      <form onSubmit={handlePayment} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full Name"
          className="w-full border rounded p-2"
          required
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full border rounded p-2"
          required
        />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="w-full border rounded p-2"
          required
        />
        <input
          name="amount"
          type="number"
          value={form.amount}
          onChange={handleChange}
          placeholder="Amount (INR)"
          className="w-full border rounded p-2"
          required
        />

        <button
          type="submit"
          className="w-full py-2 rounded-lg text-white font-medium bg-indigo-600 hover:bg-indigo-700"
        >
          Pay Now
        </button>
      </form>
    </div>
  );
}
