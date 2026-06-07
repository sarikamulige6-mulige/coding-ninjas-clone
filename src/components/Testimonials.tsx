const testimonials = [
    {
        name: "Rahul Sharma",
        role: "SDE at Amazon",
        review: "Coding Ninjas helped me crack Amazon. The DSA course is absolutely world class and the TAs are super helpful.",
        avatar: "RS"
    },
    {
        name: "Priya Patel",
        role: "Frontend Dev at Flipkart",
        review: "I had zero coding knowledge. After the Web Dev course I got placed at Flipkart in just 8 months. Best decision ever!",
        avatar: "PP"
    },
    {
        name: "Arjun Singh",
        role: "Backend Dev at Swiggy",
        review: "The structured curriculum and live doubt support made all the difference. Got my dream job at Swiggy!",
        avatar: "AS"
    },
    {
        name: "Sneha Reddy",
        role: "ML Engineer at Google",
        review: "The Machine Learning course is incredibly detailed. Projects were real world and helped me land Google.",
        avatar: "SR"
    },
]

const Testimonials = () => {
    return (
        <div className="bg-gray-900 text-white px-6 md:px-20 py-16">

            {/* Heading */}
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-3">
                    Student <span className="text-orange-500">Success Stories</span>
                </h2>
                <p className="text-gray-400 text-lg">
                    1.5 Lakh+ students placed in top companies
                </p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {testimonials.map((t, index) => (
                    <div
                        key={index}
                        className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-orange-500 transition-colors duration-300"
                    >
                        {/* Stars */}
                        <div className="text-orange-500 text-lg mb-3">★★★★★</div>

                        {/* Review */}
                        <p className="text-gray-300 text-sm mb-4">"{t.review}"</p>

                        {/* Person */}
                        <div className="flex items-center gap-3">
                            <div className="bg-orange-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm">
                                {t.avatar}
                            </div>
                            <div>
                                <p className="font-semibold">{t.name}</p>
                                <p className="text-gray-400 text-xs">{t.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default Testimonials