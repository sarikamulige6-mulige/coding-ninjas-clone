const stats = [
    { number: "1.5L+", label: "Students Enrolled", icon: "🎓" },
    { number: "500+", label: "Courses Available", icon: "📚" },
    { number: "103+", label: "Unicorns Hiring", icon: "🦄" },
    { number: "95%", label: "Placement Rate", icon: "💼" },
    { number: "4.8★", label: "Average Rating", icon: "⭐" },
    { number: "24/7", label: "Doubt Support", icon: "🤝" },
]

const StatsSection = () => {
    return (
        <div className="bg-orange-500 text-white px-6 md:px-20 py-16">

            {/* Heading */}
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-3">
                    Trusted by <span className="text-gray-900">1.5 Lakh+</span> Students
                </h2>
                <p className="text-orange-100 text-lg">
                    Numbers that speak for themselves
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="bg-orange-600 rounded-xl p-6 text-center hover:bg-orange-700 transition-colors duration-300"
                    >
                        <div className="text-4xl mb-2">{stat.icon}</div>
                        <p className="text-2xl font-bold mb-1">{stat.number}</p>
                        <p className="text-orange-100 text-xs">{stat.label}</p>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default StatsSection