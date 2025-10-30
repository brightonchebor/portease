import React, { useState } from 'react';
import { TrendingDown, GitBranch, Leaf, ArrowRight, Play } from 'lucide-react';

function PortEaseLanding() {
    const [showSimulation, setShowSimulation] = useState(false);

    const handleLaunchSimulation = () => {
        setShowSimulation(true);
    };

    if (showSimulation) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center p-8">
                <div className="text-center">
                    <div className="mb-8">
                        <div className="w-24 h-24 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                            <Play className="w-12 h-12 text-white" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-4">
                            Launching Digital Twin Simulation
                        </h2>
                        <p className="text-gray-400 mb-8">
                            Your interactive port management simulation is loading...
                        </p>
                    </div>

                    <button
                        onClick={() => setShowSimulation(false)}
                        className="text-teal-500 hover:text-teal-400 underline"
                    >
                        ← Back to landing page
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen">
            {/* Minimal Header */}
            <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <h1 className="text-gray-900 text-2xl font-bold">
                        port<span className="font-normal text-teal-600">ease</span>
                    </h1>
                    <button
                        onClick={handleLaunchSimulation}
                        className="bg-blue-900 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-950 transition-colors flex items-center gap-2"
                    >
                        Launch Simulation
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </header>

            {/* Hero Section */}
            <section className="px-6 py-20 md:py-32 bg-gradient-to-b from-blue-50 to-white">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-block bg-teal-100 text-teal-800 px-4 py-2 rounded-full text-sm font-medium mb-8">
                        AI-Powered Port Management
                    </div>

                    <h2 className="text-5xl md:text-6xl font-bold mb-8 text-gray-900 leading-tight">
                        Port congestion is costing you millions
                    </h2>

                    <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
                        We help you solve it with digital twin technology and predictive analytics.
                    </p>

                    <button
                        onClick={handleLaunchSimulation}
                        className="bg-blue-900 text-white px-10 py-5 rounded-xl text-lg font-semibold hover:bg-blue-950 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-3 mx-auto group"
                    >
                        Try Interactive Demo
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <div className="mt-16 inline-block bg-white border border-gray-200 rounded-xl px-8 py-4 shadow-sm">
                        <p className="text-gray-500 text-sm mb-1">Powered by</p>
                        <p className="text-gray-900 font-semibold">
                            <span className="text-blue-900">AI Forecasting</span> · <span className="text-teal-600">Real-time Simulation</span> · <span className="text-blue-700">Predictive Analytics</span>
                        </p>
                    </div>
                </div>
            </section>

            {/* Quick Features */}
            <section className="px-6 py-16 bg-white">
                <div className="max-w-5xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <GitBranch className="w-8 h-8 text-blue-900" />
                            </div>
                            <h4 className="text-lg font-bold text-gray-900 mb-2">AI-Powered Forecasting</h4>
                            <p className="text-gray-600 text-sm">
                                Predict congestion zones and optimize truck flows before bottlenecks occur.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <TrendingDown className="w-8 h-8 text-teal-700" />
                            </div>
                            <h4 className="text-lg font-bold text-gray-900 mb-2">Digital Twin Simulation</h4>
                            <p className="text-gray-600 text-sm">
                                Test operational changes virtually with what-if scenarios in real-time.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Leaf className="w-8 h-8 text-blue-700" />
                            </div>
                            <h4 className="text-lg font-bold text-gray-900 mb-2">30-40% Faster Clearance</h4>
                            <p className="text-gray-600 text-sm">
                                Reduce idle times, lower emissions, and support green logistics initiatives.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 px-6 py-12 mt-16">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-2xl font-bold text-white mb-2">
                        port<span className="font-normal text-teal-500">ease</span>
                    </h2>
                    <p className="text-gray-400 text-sm mb-6">
                        Digital twin platform for port congestion management
                    </p>

                    <div className="border-t border-gray-700 pt-6">
                        <p className="text-sm text-gray-400">
                            © 2025 PortEase. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default PortEaseLanding;