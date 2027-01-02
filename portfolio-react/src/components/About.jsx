function About() {
    return (
        <section id="about" className="px-6 md:px-12 py-16">
            <h2 className="text-3xl font-bold text-center mb-10 text-gray-900 dark:text-white">
                About Me
            </h2>

            <div className="max-w-4xl mx-auto bg-gray-100 dark:bg-gray-800 p-8 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 space-y-5">

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    <strong className="text-gray-900 dark:text-white">Introduction:</strong> I am a BCA 3rd year student at LJ College of Computer Application.
                </p>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    <strong className="text-gray-900 dark:text-white">Interest:</strong> I am interested in Full Stack Web Development.
                </p>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    <strong className="text-gray-900 dark:text-white">Goal:</strong> My goal is to become a skilled Full Stack Developer and build useful web applications.
                </p>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    <strong className="text-gray-900 dark:text-white">Experience:</strong> I have developed projects like Sadguru Tailors and PassVault.
                </p>
            </div>
        </section>
    )
}

export default About