"use client";

import { useState } from "react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        setSubmitted(true);

        // reset form
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <section className="min-h-screen flex flex-col justify-center items-center px-6 py-30">
            <div className="max-w-2xl text-center mb-12">
                <h1 className="text-5xl font-extrabold text-blue-900 mb-4">
                    Contact <span className="text-blue-600">Me</span>
                </h1>
                <p className="text-lg text-gray-600">
                    Have a question, idea, or collaboration in mind?
                    Let’s connect — I’d love to hear from you!
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-lg bg-gray-100 shadow-md rounded-2xl p-8"
            >
                <div className="mb-6">
                    <label htmlFor="name" className="block text-left font-medium text-gray-700 mb-2">
                        Name
                    </label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        placeholder="Enter your name"
                    />
                </div>

                <div className="mb-6">
                    <label htmlFor="email" className="block text-left font-medium text-gray-700 mb-2">
                        Email
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        placeholder="Enter your email"
                    />
                </div>

                <div className="mb-6">
                    <label htmlFor="message" className="block text-left font-medium text-gray-700 mb-2">
                        Message
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        placeholder="Write your message..."
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                >
                    Send Message
                </button>
            </form>

            {submitted && (
                <p className="mt-6 text-green-600 font-medium">
                    ✅ Message sent successfully! (Check console for form data)
                </p>
            )}
        </section>
    );
}
