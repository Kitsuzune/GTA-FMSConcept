import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Homepage = () => {
  const navigate = useNavigate()
  const [isScrolled, setIsScrolled] = useState(false)    // Handle scroll effect for navbar
    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Smooth scroll to section
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Navbar */}
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
                }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <div className="flex-shrink-0">
                            <div className="flex items-center">
                                <div className="bg-blue-400 px-3 py-1 transform -skew-x-12">
                                    <span className="text-white font-bold text-2xl skew-x-12 inline-block">Global Teknologi Asia</span>
                                </div>
                            </div>
                        </div>

                        {/* Center Navigation */}
                        <div className="hidden md:flex items-center space-x-8">
                            <button
                                onClick={() => scrollToSection('home')}
                                className={`text-sm font-medium uppercase tracking-wide hover:text-blue-500 transition-colors ${isScrolled ? 'text-gray-800' : 'text-white'
                                    }`}
                            >
                                Home
                            </button>
                            <button
                                onClick={() => scrollToSection('features')}
                                className={`text-sm font-medium uppercase tracking-wide hover:text-blue-500 transition-colors ${isScrolled ? 'text-gray-800' : 'text-white'
                                    }`}
                            >
                                Features
                            </button>
                            <button
                                onClick={() => scrollToSection('benefits')}
                                className={`text-sm font-medium uppercase tracking-wide hover:text-blue-500 transition-colors ${isScrolled ? 'text-gray-800' : 'text-white'
                                    }`}
                            >
                                Benefits
                            </button>
                            <button
                                onClick={() => scrollToSection('showcase')}
                                className={`text-sm font-medium uppercase tracking-wide hover:text-blue-500 transition-colors ${isScrolled ? 'text-gray-800' : 'text-white'
                                    }`}
                            >
                                Showcase
                            </button>
                            <button
                                onClick={() => scrollToSection('contact')}
                                className={`text-sm font-medium uppercase tracking-wide hover:text-blue-500 transition-colors ${isScrolled ? 'text-gray-800' : 'text-white'
                                    }`}
                            >
                                Contact
                            </button>
                        </div>

                        {/* Right Side - See Demo Button */}
                        <div className="flex items-center space-x-4">
                            <button
                                className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-6 rounded transition-colors cursor-pointer"
                                onClick={() => navigate('/demo/login')}
                            >
                                See Demo
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section id="home" className="relative h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                        backgroundSize: '40px 40px'
                    }}></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="mb-8">
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-4 tracking-tight">
                            FUEL MONITORING FOR VESSELS
                        </h1>
                        <p className="text-xl md:text-2xl text-blue-200 max-w-3xl mx-auto">
                            Real-time fuel tracking and analytics for marine vessels | Advanced Monitoring & Control System
                        </p>
                    </div>

                    {/* Hero Image/Illustration */}
                    <div className="mt-12 relative">
                        <div className="relative mx-auto max-w-4xl">
                            <div className="bg-gradient-to-r from-blue-400 to-blue-500 rounded-lg shadow-2xl p-1">
                                <div className="bg-gray-900 rounded-lg p-8 flex items-center justify-center h-96">
                                    <div className="text-center">
                                        <svg className="w-32 h-32 mx-auto text-blue-400 mb-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M3 6a3 3 0 013-3h10a1 1 0 01.8 1.6L14.25 8l2.55 3.4A1 1 0 0116 13H6a1 1 0 00-1 1v3a1 1 0 11-2 0V6z" />
                                        </svg>
                                        <h3 className="text-white text-2xl font-bold">Smart Ship Monitoring</h3>
                                        <p className="text-gray-400 mt-2">Track fuel consumption in real-time</p>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                                <button className="bg-blue-400 hover:bg-blue-500 text-black font-bold py-4 px-12 rounded-lg shadow-xl text-xl transition-all transform hover:scale-105">
                                    Book Now <span className="ml-2">For Early Access</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Scale Fun Section - Tagline */}
            <section className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
                        EFFICIENCY FOR EVERY VESSEL
                    </h2>
                    <p className="text-xl text-gray-600">
                        Top Fuel Monitoring System | Quality Hardware & Real-time Analytics
                    </p>
                </div>
            </section>

            {/* Features Grid Section */}
            <section id="features" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Real-time Monitoring */}
                        <div className="relative group overflow-hidden rounded-2xl shadow-xl cursor-pointer transform transition-all duration-300 hover:scale-105">
                            <div className="h-96 bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center relative">
                                <div className="absolute inset-0 bg-black opacity-20"></div>
                                <img
                                    src="https://images.unsplash.com/photo-1578342976795-062a1b744f37?w=800&h=600&fit=crop"
                                    alt="Real-time Monitoring"
                                    className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                                />
                                <div className="relative z-10 text-white p-8">
                                    <h3 className="text-4xl font-bold mb-4 uppercase">REAL-TIME MONITORING</h3>
                                    <p className="text-lg text-green-100">
                                        Track fuel consumption, tank levels, and engine performance with live data updates every second.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Fleet Management */}
                        <div className="relative group overflow-hidden rounded-2xl shadow-xl cursor-pointer transform transition-all duration-300 hover:scale-105">
                            <div className="h-96 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center relative">
                                <div className="absolute inset-0 bg-black opacity-20"></div>
                                <img
                                    src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop"
                                    alt="Fleet Management"
                                    className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                                />
                                <div className="relative z-10 text-white p-8">
                                    <h3 className="text-4xl font-bold mb-4 uppercase">FLEET MANAGEMENT</h3>
                                    <p className="text-lg text-blue-100">
                                        Whether you're managing cargo ships or fishing vessels, we have the perfect monitoring solution.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Advanced Analytics */}
                        <div className="relative group overflow-hidden rounded-2xl shadow-xl cursor-pointer transform transition-all duration-300 hover:scale-105">
                            <div className="h-96 bg-gradient-to-br from-blue-700 to-blue-900 flex items-center justify-center relative">
                                <div className="absolute inset-0 bg-black opacity-20"></div>
                                <img
                                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
                                    alt="Advanced Analytics"
                                    className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                                />
                                <div className="relative z-10 text-white p-8">
                                    <h3 className="text-4xl font-bold mb-4 uppercase">ADVANCED ANALYTICS</h3>
                                    <p className="text-lg text-blue-100">
                                        Get detailed reports, predictive maintenance alerts, and fuel efficiency recommendations.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* New Technology */}
                        <div className="relative group overflow-hidden rounded-2xl shadow-xl cursor-pointer transform transition-all duration-300 hover:scale-105">
                            <div className="h-96 bg-gradient-to-br from-emerald-700 to-emerald-950 flex items-center justify-center relative">
                                <div className="absolute inset-0 bg-black opacity-20"></div>
                                <img
                                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop"
                                    alt="New Technology"
                                    className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                                />
                                <div className="relative z-10 text-white p-8">
                                    <h3 className="text-4xl font-bold mb-4 uppercase">NEW TECHNOLOGY</h3>
                                    <p className="text-lg text-emerald-100">
                                        Experience the forefront of marine monitoring technology, from sensors to cloud integration.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section id="benefits" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold text-gray-900 mb-4">WHY CHOOSE FMS?</h2>
                        <p className="text-xl text-gray-600">Cutting-edge technology for optimal vessel performance</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center p-8 bg-gray-50 rounded-xl hover:shadow-xl transition-shadow">
                            <div className="w-20 h-20 bg-blue-400 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-10 h-10 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Reduce Costs</h3>
                            <p className="text-gray-600">Save up to 30% on fuel costs with optimized consumption tracking and recommendations.</p>
                        </div>

                        <div className="text-center p-8 bg-gray-50 rounded-xl hover:shadow-xl transition-shadow">
                            <div className="w-20 h-20 bg-blue-400 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-10 h-10 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Prevent Theft</h3>
                            <p className="text-gray-600">Advanced sensors detect anomalies and unauthorized fuel extraction in real-time.</p>
                        </div>

                        <div className="text-center p-8 bg-gray-50 rounded-xl hover:shadow-xl transition-shadow">
                            <div className="w-20 h-20 bg-blue-400 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-10 h-10 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Boost Efficiency</h3>
                            <p className="text-gray-600">Get actionable insights to optimize routes, reduce idle time, and improve operations.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Showcase Section */}
            <section id="showcase" className="py-20 bg-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold text-white mb-4">HOW VESSELS USE FMS</h2>
                        <p className="text-xl text-gray-400">Tag us on Instagram to share your monitoring success.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div key={item} className="relative group overflow-hidden rounded-xl shadow-xl cursor-pointer aspect-square">
                                <img
                                    src={`https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?w=600&h=600&fit=crop`}
                                    alt={`Vessel ${item}`}
                                    className="w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                    <div className="p-6 text-white">
                                        <p className="font-bold text-lg">Vessel Monitoring #{item}</p>
                                        <p className="text-sm text-gray-300">Real-time fuel tracking in action</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact/CTA Section */}
            <section id="contact" className="py-20 bg-blue-400">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-5xl font-bold text-gray-900 mb-6">READY TO OPTIMIZE YOUR FLEET?</h2>
                    <p className="text-xl text-gray-800 mb-8">
                        Get started with FMS today and experience the future of fuel monitoring.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors">
                            Request a Quote
                        </button>
                        <button className="bg-white hover:bg-gray-100 text-gray-900 font-bold py-4 px-8 rounded-lg text-lg transition-colors border-2 border-gray-900">
                            Schedule Demo
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <div className="flex items-center mb-4">
                                <div className="bg-blue-400 px-3 py-1 transform -skew-x-12">
                                    <span className="text-white font-bold text-2xl skew-x-12 inline-block">Global Teknologi Asia</span>
                                </div>
                            </div>
                            <p className="text-gray-400">
                                Leading fuel monitoring solutions for marine vessels worldwide.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-lg">Products</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Fuel Sensors</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Control Systems</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Analytics Platform</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-lg">Support</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Documentation</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Installation Guide</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Contact Support</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-lg">Company</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-blue-400 transition-colors">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
                        <p>&copy; 2025 Global Teknologi Asia - Fuel Monitoring System. All rights reserved.</p>
                    </div>
                </div>
            </footer>

            {/* Scroll to Top Button */}
            <button
                onClick={() => scrollToSection('home')}
                className="fixed bottom-8 right-8 bg-blue-400 hover:bg-blue-500 text-gray-900 p-4 rounded-full shadow-xl transition-all transform hover:scale-110 z-50"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
            </button>
        </div>
    )
}

export default Homepage