import { useState } from "react"

function Contact() {

    const [errors, setErrors] = useState({})
    const [success, setSuccess] = useState("")

    function handleSubmit(e) {
        e.preventDefault()

        const formData = new FormData(e.target)
        const name = formData.get("name").trim()
        const email = formData.get("email").trim()
        const message = formData.get("message").trim()
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        const newError = {}

        if (!name)
            newError.name = "Name must be required!"
        if (!email)
            newError.email = "Email must be required!"
        else if (!regex.test(email))
            newError.email = "Please enter valid email format"
        if (!message)
            newError.message = "Message must be required!"
        else if(message.length < 20)
            newError.message = "Message length must be atleast 20 characters"

        setErrors(newError)
        setSuccess("")

        if (Object.keys(newError).length === 0) {
            setSuccess("Your information has been sent successfully!")
            e.target.reset()
        }


    }
    return (
        <section id="contact" className="px-6 md:px-12 py-16">
            <h2 className="text-3xl font-bold text-center mb-10 text-gray-900 dark:text-white">
                Contact Me
            </h2>

            <form onSubmit={handleSubmit} noValidate className="max-w-2xl mx-auto bg-gray-100 dark:bg-gray-800 p-8 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 space-y-6">
                <div>
                    <label htmlFor="name" className="block font-semibold mb-2 text-gray-800 dark:text-gray-200">
                        Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Enter your name"
                        className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                    <label htmlFor="email" className="block font-semibold mb-2 text-gray-800 dark:text-gray-200">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Enter your email"
                        className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                    <label htmlFor="message" className="block font-semibold mb-2 text-gray-800 dark:text-gray-200">
                        Message
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        placeholder="Enter your message"
                        rows="5"
                        className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                    ></textarea>
                    {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors duration-300 cursor-pointer"
                >
                    Send Message
                </button>
                {success && <p className="text-green-500 text-center">{success}</p>}
            </form>
        </section>
    )
}

export default Contact