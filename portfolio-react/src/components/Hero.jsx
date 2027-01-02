function Hero() {
    return (
        <section id="hero" className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 py-16">
            <img
                src="./src/assets/harshit.jpeg"
                className="w-32 h-32 rounded-full object-cover border-4 border-gray-700 shadow-lg mb-6"
                alt="Image of Harshit Parmar"
            />

            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                Harshit Parmar
            </h1>

            <p className="max-w-2xl text-base md:text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                Hi, I'm Harshit, a BCA student and aspiring Full Stack Developer.
                I'm passionate about building web applications and learning new technologies.
            </p>
        </section>
    )
}

export default Hero
