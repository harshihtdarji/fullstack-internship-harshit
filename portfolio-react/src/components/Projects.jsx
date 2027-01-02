function Projects({ projectsData }) {
    // const projectsData = [
    //     {
    //         title: "Sadguru Tailors",
    //         description: "A full-stack tailoring shop management website.",
    //         link: "https://sadguru-tailors.onrender.com"
    //     },
    //     {
    //         title: "PassVault",
    //         description: "A password manager built using React.",
    //         link: "https://passvaultweb.netlify.app"
    //     },
    //     {
    //         title: "Portfolio",
    //         description: "My personal portfolio website made for CodeSprint Labs as a part of the internship program.",
    //         link: "https://harshit-portfolio.netlify.app"
    //     }
    // ]

    return (
        <section id="projects" className="px-6 md:px-12 py-16">
            <h2 className="text-3xl font-bold text-center mb-10">
                My Projects
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projectsData.map((project) => (
                    <article
                        key={project.title}
                        className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 hover:-translate-y-2 transition-transform duration-300"
                    >
                        <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                            {project.title}
                        </h3>

                        <p className="text-gray-600 dark:text-gray-300 mb-5">
                            {project.description}
                        </p>

                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                        >
                            View Project →
                        </a>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Projects