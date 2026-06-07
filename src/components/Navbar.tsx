import { useState } from 'react'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">

            {/* Logo */}
            <div className="text-orange-500 font-bold text-2xl">
                Coding Ninjas
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex gap-6 text-sm">
                <a href="#" className="hover:text-orange-400">Courses</a>
                <a href="#" className="hover:text-orange-400">Practice</a>
                <a href="#" className="hover:text-orange-400">Compete</a>
                <a href="#" className="hover:text-orange-400">Jobs</a>
            </div>

            {/* Buttons */}
            <div className="hidden md:flex gap-3">
                <button className="border border-orange-500 text-orange-500 px-4 py-1 rounded hover:bg-orange-500 hover:text-white">
                    Login
                </button>
                <button className="bg-orange-500 text-white px-4 py-1 rounded hover:bg-orange-600">
                    Sign Up
                </button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                ☰
            </button>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="absolute top-16 left-0 w-full bg-gray-900 flex flex-col items-center gap-4 py-4 md:hidden">
                    <a href="#" className="hover:text-orange-400">Courses</a>
                    <a href="#" className="hover:text-orange-400">Practice</a>
                    <a href="#" className="hover:text-orange-400">Compete</a>
                    <a href="#" className="hover:text-orange-400">Jobs</a>
                    <button className="border border-orange-500 text-orange-500 px-4 py-1 rounded">Login</button>
                    <button className="bg-orange-500 text-white px-4 py-1 rounded">Sign Up</button>
                </div>
            )}
        </nav>
    )
}

export default Navbar
