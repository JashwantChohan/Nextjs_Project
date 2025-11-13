import Link from "next/link";
export default function Projects() {
    const projects = [
        {
            title: "Portfolio Website",
            description:
                "A personal portfolio built with React.js and Tailwind CSS to showcase my projects and skills.",
            link: "https://jashwant-portfolio.vercel.app/",
        },
        {
            title: "Youtube Clone",
            description:
                "A YouTube-inspired video streaming app built with React, featuring video playback, channel pages, and a responsive design.",
            link: "https://youtube-clone-six-omega-10.vercel.app",
        },
        {
            title: "PitchCraft",
            description:
                "A modern web app that helps users craft, refine, and share startup pitches with ease — built using React.js and Tailwind CSS.",
            link: "https://pitch-craft-beta.vercel.app",
        },
    ];

    return (
        <section className="min-h-screen flex flex-col justify-center items-center px-6 py-30">
            {/* Header */}
            <div className="max-w-2xl text-center mb-12">
                <h1 className="text-5xl font-extrabold text-900 mb-4">
                    My <span className="text-blue-600">Projects</span>
                </h1>
                <p className="text-lg text-gray-600">
                    Here are some of the projects I’ve built while learning React and Next.js.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl w-full">
                {projects.map((project, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6 flex flex-col justify-between"
                    >
                        <div>
                            <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                                {project.title}
                            </h3>
                            <p className="text-gray-600 mb-4">{project.description}</p>
                        </div>

                        {project.link.startsWith("http") ? (
                            <a href={project.link} target="_blank" rel="noopener noreferrer">View Project →</a>
                        ) : (
                            <Link href={project.link}>View Project →</Link>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
