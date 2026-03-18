"use client";

import { Mail, Phone, Globe, BookOpen, Cpu, Code, CheckCircle, Star, Zap, ArrowRight } from "lucide-react";

const iconMap = {
  globe: Globe,
  bookopen: BookOpen,
  cpu: Cpu,
  code: Code,
};

const services = [
  {
    title: "Production Website",
    description: "Professional websites for your business with modern design",
    features: ["Responsive Design", "SEO Optimized", "Fast Performance", "Secure & Scalable"],
    icon: "globe",
    color: "cyan",
  },
  {
    title: "College Projects",
    description: "Academic projects built with modern technology",
    features: ["Full Stack Development", "Database Design", "Documentation", "Code Review"],
    icon: "bookopen",
    color: "lime",
  },
  {
    title: "Robotics Projects",
    description: "IoT and robotics solutions with real-time systems",
    features: ["Hardware Integration", "Real-time Systems", "Automation", "Testing & Deployment"],
    icon: "cpu",
    color: "yellow",
  },
  {
    title: "Software Development",
    description: "Custom software solutions tailored to your needs",
    features: ["Mobile Apps", "Desktop Applications", "Web Platforms", "API Development"],
    icon: "code",
    color: "purple",
  },
];

const colorClasses = {
  cyan: "border-l-4 border-cyan-400 hover:bg-cyan-500/5",
  lime: "border-l-4 border-lime-400 hover:bg-lime-500/5",
  yellow: "border-l-4 border-yellow-400 hover:bg-yellow-500/5",
  purple: "border-l-4 border-purple-400 hover:bg-purple-500/5",
};

const iconColors = {
  cyan: "text-cyan-400",
  lime: "text-lime-400",
  yellow: "text-yellow-400",
  purple: "text-purple-400",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-wider">
            <span className="bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent">YoServices</span>
          </div>
          <div className="hidden sm:flex gap-10">
            <a href="#services" className="text-gray-300 hover:text-cyan-400 font-medium transition duration-300 text-sm uppercase tracking-wide">
              Services
            </a>
            <a href="#contact" className="text-gray-300 hover:text-cyan-400 font-medium transition duration-300 text-sm uppercase tracking-wide">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            Build Your
            <span className="block mt-4 bg-gradient-to-r from-cyan-400 via-lime-400 to-yellow-400 bg-clip-text text-transparent">
              Innovative Ideas
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-12 leading-relaxed">
            Professional software solutions for startups, students, and enterprises. Transform your vision into reality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#services" className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-lime-500 text-black font-bold rounded-lg hover:opacity-90 transition inline-flex items-center justify-center gap-2 group">
              Get Started
              <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
            </a>
            <a href="#contact" className="px-8 py-3 border border-gray-600 text-white font-bold rounded-lg hover:border-cyan-400 hover:text-cyan-400 transition">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Our
              <span className="block mt-2 bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent">
                Premium Services
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Everything you need to bring your ideas to life</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon as keyof typeof iconMap];
              const accentClass = colorClasses[service.color as keyof typeof colorClasses];
              const iconColorClass = iconColors[service.color as keyof typeof iconColors];
              return (
                <div
                  key={index}
                  className={`bg-slate-900/50 backdrop-blur border border-slate-800 rounded-xl p-8 transition duration-300 hover:border-slate-700 group cursor-pointer ${accentClass}`}
                >
                  <div className="w-14 h-14 rounded-lg bg-slate-800/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent size={28} className={iconColorClass} />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="text-sm text-gray-400 flex items-center gap-2">
                        <CheckCircle size={16} className="text-cyan-400 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Why Choose
              <span className="block mt-2 bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent">
                YoServices?
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Team",
                desc: "Experienced developers and engineers with proven track record",
                icon: Star,
              },
              {
                title: "Quality First",
                desc: "High-quality code and solutions that stand the test of time",
                icon: CheckCircle,
              },
              {
                title: "Fast Delivery",
                desc: "Delivered within the agreed timeline, every single time",
                icon: Zap,
              },
            ].map((item, i) => {
              const ItemIcon = item.icon;
              return (
                <div key={i} className="bg-slate-900/80 border border-slate-800 p-8 rounded-xl hover:border-slate-700 transition group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-lime-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <ItemIcon size={24} className="text-cyan-400" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition">
                    {item.title}
                  </h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Get in
              <span className="block mt-2 bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent">
                Touch With Us
              </span>
            </h2>
            <p className="text-gray-400 text-lg">Have a project in mind? Let's talk about it</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-xl hover:border-cyan-400/50 transition group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-cyan-500/10 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Email</p>
                  <p className="text-lg font-bold text-white group-hover:text-cyan-400 transition">yehyota@gmail.com</p>
                </div>
              </div>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-xl hover:border-lime-400/50 transition group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-lime-500/20 to-lime-500/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-lime-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Phone</p>
                  <p className="text-lg font-bold text-white group-hover:text-lime-400 transition">+91 8317223569</p>
                </div>
              </div>
            </div>
          </div>

          <form className="space-y-5 bg-slate-900/50 border border-slate-800 p-8 rounded-xl">
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Full Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-white placeholder-gray-600"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Email Address
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-white placeholder-gray-600"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Message
              </label>
              <textarea
                rows={5}
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-white placeholder-gray-600 resize-none"
                placeholder="Tell us about your project..."
              ></textarea>
            </div>
            <button className="w-full bg-gradient-to-r from-cyan-500 to-lime-500 text-black font-bold py-3 rounded-lg transition duration-300 hover:opacity-90 hover:shadow-lg hover:shadow-cyan-500/50">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent mb-4">
                YoServices
              </h3>
              <p className="text-gray-400">Professional Software Solutions for all your project needs.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#services" className="hover:text-cyan-400 transition">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-cyan-400 transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Get In Touch</h4>
              <p className="text-gray-400 mb-2">Email: yehyota@gmail.com</p>
              <p className="text-gray-400">Phone: +91 8317223569</p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-gray-500">&copy; 2026 YoServices. All rights reserved. | Crafted with care</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
