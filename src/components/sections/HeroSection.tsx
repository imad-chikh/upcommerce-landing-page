import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-between px-6 py-12 max-w-7xl mx-auto">
      {/* Left Side - Hero Content */}
      <div className="lg:w-1/2 mb-12 lg:mb-0">
        <h1 className="text-4xl lg:text-6xl font-bold text-black leading-tight mb-6">
          Scale Your<br />
          Store, Simplify<br />
          Your Growth
        </h1>
        
        <p className="text-lg text-gray-600 mb-8 max-w-lg">
          Helping small businesses and solopreneurs sell smarter, market better, and track performance effortlessly.
        </p>
        
        <Link href="/join-waitlist" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg text-lg font-medium transition-colors inline-block">
          Join the Waitlist
        </Link>
      </div>

      {/* Right Side - Dashboard Mockup */}
      <div className="lg:w-1/2">
        <div className="bg-gray-50 rounded-xl p-6 shadow-lg max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-black">Dashboard Overview</h3>
            <div className="flex items-center space-x-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm">
              <span>✨</span>
              <span>Live</span>
            </div>
          </div>
          
          {/* Data Cards */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-teal-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-teal-600 mb-1">2,847</div>
              <div className="text-sm text-gray-600 mb-2">Total Sales</div>
              <div className="flex items-center text-sm text-green-600">
                <span>↗</span>
                <span className="ml-1">+12% this month</span>
              </div>
            </div>
            
            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-orange-600 mb-1">156</div>
              <div className="text-sm text-gray-600 mb-2">Products</div>
              <div className="flex items-center text-sm text-orange-600">
                <span>📄</span>
                <span className="ml-1">Active listings</span>
              </div>
            </div>
          </div>
          
          {/* Revenue Trend Chart */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-black">Revenue Trend</h4>
              <span className="text-green-600">🎯</span>
            </div>
            
            <div className="flex items-end justify-between h-24">
              <div className="bg-teal-600 w-8 rounded-t" style={{height: '40%'}}></div>
              <div className="bg-teal-600 w-8 rounded-t" style={{height: '60%'}}></div>
              <div className="bg-teal-600 w-8 rounded-t" style={{height: '45%'}}></div>
              <div className="bg-teal-600 w-8 rounded-t" style={{height: '80%'}}></div>
              <div className="bg-teal-600 w-8 rounded-t" style={{height: '70%'}}></div>
              <div className="bg-teal-600 w-8 rounded-t" style={{height: '95%'}}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
