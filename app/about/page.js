export default function About() {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center px-6 py-30 text-center">
            {/* Header */}
            <div className="max-w-3xl">
                <h1 className="text-5xl font-extrabold text-900 mb-6">
                    About <span className="text-blue-600">Me</span>
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed">
                    Hi  I’m <strong>Jashwant Chohan</strong>, a passionate web developer learning and building projects with
                    <strong> React.js</strong>, <strong>Next.js</strong>, and <strong>Tailwind CSS</strong>.
                    I love turning ideas into clean, interactive, and functional web experiences.
                </p>
            </div>

            {/* Section: What I Do */}
            <div className="mt-16 max-w-5xl grid gap-10 md:grid-cols-3 text-left">
                <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">
                        💻 Frontend Development
                    </h3>
                    <p className="text-gray-600">
                        Building modern, responsive interfaces using React, Next.js, and Tailwind CSS.
                    </p>
                </div>

                <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">
                        ⚙️ Learning Backend
                    </h3>
                    <p className="text-gray-600">
                        Exploring Node.js and Express to understand full-stack development and APIs.
                    </p>
                </div>

                <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">
                        Continuous Growth
                    </h3>
                    <p className="text-gray-600">
                        I’m constantly learning new technologies and improving my problem-solving skills through real projects.
                    </p>
                </div>
            </div>

            {/* Personal Message */}
            <div className="mt-20 max-w-2xl">
                <h2 className="text-3xl font-semibold text-gray-900 mb-4">
                    My Goal
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                    My mission is to grow as a developer who not only writes code but creates value —
                    by designing user-friendly and efficient solutions that help people and businesses.
                </p>
            </div>
        </section>
    );
}
