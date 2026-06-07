const Hero = () => {
    return (
        <div className="bg-gray-900 text-white min-h-screen flex items-center px-6 md:px-20 py-10">

            {/* Left Side - Text */}
            <div className="flex-1">

                {/* Badge */}
                <div className="bg-orange-500 text-white text-xs px-3 py-1 rounded-full w-fit mb-4">
                    India's #1 Coding Platform
                </div>

                {/* Heading */}
                <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
                    Learn to Code & <br />
                    <span className="text-orange-500">Get Hired</span>
                </h1>

                {/* Subheading */}
                <p className="text-gray-400 text-lg mb-6 max-w-lg">
                    Join 1.5 Lakh+ students learning from India's top coding platform.
                    Structured courses, real projects, and placement support.
                </p>

                {/* Stats */}
                <div className="flex gap-8 mb-8">
                    <div>
                        <p className="text-orange-500 text-2xl font-bold">1.5L+</p>
                        <p className="text-gray-400 text-sm">Students</p>
                    </div>
                    <div>
                        <p className="text-orange-500 text-2xl font-bold">500+</p>
                        <p className="text-gray-400 text-sm">Courses</p>
                    </div>
                    <div>
                        <p className="text-orange-500 text-2xl font-bold">103+</p>
                        <p className="text-gray-400 text-sm">Unicorns</p>
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold">
                        Explore Courses
                    </button>
                    <button className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-6 py-3 rounded-lg font-semibold">
                        Try for Free
                    </button>
                </div>

            </div>

            {/* Right Side - Image */}
            <div className="hidden md:flex flex-1 justify-center">
                <img
                    src="https://cdn.pixabay.com/photo/2016/11/19/14/00/code-1839406_1280.jpg"
                    alt="coding illustration"
                    className="w-96 h-80 object-cover rounded-2xl"
                />
            </div>

        </div>
    )
}

export default Hero