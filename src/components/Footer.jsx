function Footer() {
  return (
    <footer className="bg-orange-500 px-6 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center text-white">
          <div className="mb-4">
            <h2 className="text-2xl font-bold mb-2">
              port<span className="font-light">ease</span>
            </h2>
            <p className="text-orange-100 text-sm">
              Digital Twin Platform for Port Congestion Management
            </p>
          </div>
          
          <div className="border-t border-orange-400 pt-4 mt-4">
            <p className="text-sm text-orange-100">
              © 2025 PortEase. All rights reserved.
            </p>
            <p className="text-xs text-orange-200 mt-2">
              Transforming port operations across East Africa with AI-powered solutions
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;