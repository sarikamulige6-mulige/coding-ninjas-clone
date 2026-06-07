const Footer = () => {
    return (
        <footer className="bg-gray-950 text-white px-6 md:px-20 py-16">

            {/* Top Section */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

                {/* Logo & About */}
                <div>
                    <h2 className="text-orange-500 font-bold text-2xl mb-4">Coding Ninjas</h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        India's #1 coding platform helping students get placed in top tech companies.
                    </p>
                    {/* Social Icons */}
                    <div className="flex gap-4 mt-4 text-gray-400">
                        <a href="#" className="hover:text-orange-500">Facebook</a>
                        <a href="#" className="hover:text-orange-500">Twitter</a>
                        <a href="#" className="hover:text-orange-500">LinkedIn</a>
                    </div>
                </div>

                {/* Courses */}
                <div>
                    <h3 className="font-bold text-lg mb-4">Courses</h3>
                    <ul className="text-gray-400 text-sm space-y-2">
                        <li><a href="#" className="hover:text-orange-500">Web Development</a></li>
                        <li><a href="#" className="hover:text-orange-500">Data Structures</a></li>
                        <li><a href="#" className="hover:text-orange-500">Full Stack</a></li>
                        <li><a href="#" className="hover:text-orange-500">Machine Learning</a></li>
                        <li><a href="#" className="hover:text-orange-500">System Design</a></li>
                    </ul>
                </div>

                {/* Company */}
                <div>
                    <h3 className="font-bold text-lg mb-4">Company</h3>
                    <ul className="text-gray-400 text-sm space-y-2">
                        <li><a href="#" className="hover:text-orange-500">About Us</a></li>
                        <li><a href="#" className="hover:text-orange-500">Careers</a></li>
                        <li><a href="#" className="hover:text-orange-500">Blog</a></li>
                        <li><a href="#" className="hover:text-orange-500">Press</a></li>
                        <li><a href="#" className="hover:text-orange-500">Contact</a></li>
                    </ul>
                </div>

                {/* Support */}
                <div>
                    <h3 className="font-bold text-lg mb-4">Support</h3>
                    <ul className="text-gray-400 text-sm space-y-2">
                        <li><a href="#" className="hover:text-orange-500">Help Center</a></li>
                        <li><a href="#" className="hover:text-orange-500">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-orange-500">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-orange-500">Refund Policy</a></li>
                    </ul>
                    {/* Contact */}
                    <div className="mt-4 text-gray-400 text-sm">
                        <p>📞 1800-123-3598</p>
                        <p>✉️ contact@codingninjas.com</p>
                    </div>
                </div>

            </div>

            {/* Divider */}
            <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
                <p>© 2026 Coding Ninjas. All rights reserved.</p>
                <p className="mt-2 md:mt-0">Made with ❤️ in India</p>
            </div>

        </footer>
    )
}

export default Footer