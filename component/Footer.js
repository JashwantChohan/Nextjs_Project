export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-8 mt-10">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
                {/* Column 1 */}
                <div>
                    <h2 className="text-xl font-semibold text-white mb-3">Jashwant Chohan</h2>
                    <p className="text-sm leading-relaxed">
                        Building digital experiences with React, Next.js & Tailwind CSS.
                        Always learning, always improving.
                    </p>
                </div>

                {/* Column 2 */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="/" className="hover:text-white">Home</a></li>
                        <li><a href="/about" className="hover:text-white">About</a></li>
                        <li><a href="/projects" className="hover:text-white">Projects</a></li>
                        <li><a href="/contact" className="hover:text-white">Contact</a></li>
                    </ul>
                </div>

                {/* Column 3 */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Connect</h3>
                    <div className="flex space-x-4 text-xl">
                        <a
                            href="https://linkedin.com/in/your-link"
                            target="_blank"
                            className="hover:text-white transition"
                        >
                            <i className="ri-linkedin-fill"></i>
                        </a>
                        <a
                            href="https://github.com/your-github"
                            target="_blank"
                            className="hover:text-white transition"
                        >
                            <i className="ri-github-fill"></i>
                        </a>
                        <a
                            href="mailto:your-email@gmail.com"
                            className="hover:text-white transition"
                        >
                            <i className="ri-mail-fill"></i>
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom line */}
            <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400">
                © {new Date().getFullYear()} Jashwant Chohan — Built with using Next.js & Tailwind CSS
            </div>
        </footer>
    );
}
