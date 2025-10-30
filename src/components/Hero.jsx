import React, { useState, useEffect } from 'react';
import { TrendingDown, GitBranch, Leaf, ArrowRight, Menu, X } from 'lucide-react';

function Hero() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you soon.');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="px-6 py-16 md:py-24 bg-gradient-to-b from-orange-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-orange-100 text-orange-700 px-4 py-1 rounded-full text-sm font-medium mb-6">
                AI-Powered Port Management
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight">
                Port congestion is costing you millions
              </h2>
              <p className="text-xl text-gray-600 mb-6">
                We help you solve it with digital twin technology and predictive analytics.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Port of Mombasa handled 41.1M tonnes in 2024—a 14.1% growth. Our platform helps you handle growth without the growing pains, turning reactive operations into proactive optimization.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-5 py-3">
                  <TrendingDown className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700 font-medium">30-40% faster clearance</span>
                </div>
                <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-5 py-3">
                  <GitBranch className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700 font-medium">Real-time simulation</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 md:p-10" id="contact">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                See it in action
              </h3>
              <p className="text-gray-600 mb-8">
                Request a demo and discover how we can optimize your operations.
              </p>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm">Name</label>
                  <input 
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm">Email</label>
                  <input 
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none"
                    placeholder="john@company.com"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm">Phone Number</label>
                  <input 
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none"
                    placeholder="+254 712 345 678"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 font-medium mb-2 text-sm">What challenges are you facing?</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none resize-none"
                    placeholder="Tell us about your port operations..."
                  ></textarea>
                </div>
                
                <button 
                  onClick={handleSubmit}
                  className="w-full bg-orange-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 group"
                >
                  Request Demo
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-16 md:py-24 bg-white" id="features">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How we solve port congestion
            </h3>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Combine AI forecasting, real-time simulation, and smart scheduling to eliminate bottlenecks.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 rounded-xl p-8 hover:border-orange-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-5">
                <GitBranch className="w-6 h-6 text-orange-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">AI-Powered Forecasting</h4>
              <p className="text-gray-600 leading-relaxed">
                Graph neural networks predict congestion zones and optimize truck flows before bottlenecks occur, keeping cargo moving.
              </p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-xl p-8 hover:border-orange-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-5">
                <TrendingDown className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Digital Twin Simulation</h4>
              <p className="text-gray-600 leading-relaxed">
                Test operational changes virtually with what-if scenarios. See the impact before implementing changes in the real world.
              </p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-xl p-8 hover:border-orange-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-5">
                <Leaf className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">Sustainability Impact</h4>
              <p className="text-gray-600 leading-relaxed">
                Reduce idle times and lower emissions. Support green logistics initiatives across East Africa with smarter operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-200 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-2">
              port<span className="font-normal text-orange-600">ease</span>
            </h2>
            <p className="text-white text-sm mb-6">
              Digital twin platform for port congestion management
            </p>
            
            <div className="border-t border-gray-200 pt-6">
              <p className="text-sm text-white">
                © 2025 PortEase. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Hero;