const courses = [
    { title: "Web Development", desc: "Learn HTML, CSS, React and build real projects", level: "Beginner", duration: "6 months", color: "bg-blue-500" },
    { title: "Data Structures & Algorithms", desc: "Master DSA for top product companies", level: "Intermediate", duration: "4 months", color: "bg-green-500" },
    { title: "Full Stack Development", desc: "Frontend + Backend + Database complete course", level: "Intermediate", duration: "8 months", color: "bg-purple-500" },
    { title: "Machine Learning", desc: "Python, ML algorithms and real world projects", level: "Advanced", duration: "5 months", color: "bg-red-500" },
    { title: "System Design", desc: "Design scalable systems like top engineers", level: "Advanced", duration: "3 months", color: "bg-yellow-500" },
    { title: "DevOps & Cloud", desc: "AWS, Docker, Kubernetes and CI/CD pipelines", level: "Intermediate", duration: "4 months", color: "bg-pink-500" },
]

const CoursesSection = () => {
    return (
        <div className="bg-gray-950 text-white px-6 md:px-20 py-16">

            {/* Heading */}
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-3">
                    Our <span className="text-orange-500">Top Courses</span>
                </h2>
                <p className="text-gray-400 text-lg">
                    Structured, practice-based learning that gets you hired
                </p>
            </div>

            {/* Course Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course, index) => (
                    <div
                        key={index}
                        className="bg-gray-800 rounded-xl p-6 hover:scale-105 transition-transform duration-300 cursor-pointer"
                    >
                        {/* Color Bar */}
                        <div className={`${course.color} h-2 rounded-full mb-4`}></div>

                        {/* Title */}
                        <h3 className="text-xl font-bold mb-2">{course.title}</h3>

                        {/* Description */}
                        <p className="text-gray-400 text-sm mb-4">{course.desc}</p>

                        {/* Tags */}
                        <div className="flex gap-2 mb-4">
                            <span className="bg-gray-700 text-gray-300 text-xs px-3 py-1 rounded-full">
                                {course.level}
                            </span>
                            <span className="bg-gray-700 text-gray-300 text-xs px-3 py-1 rounded-full">
                                {course.duration}
                            </span>
                        </div>

                        {/* Button */}
                        <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-semibold">
                            Explore Course
                        </button>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default CoursesSection