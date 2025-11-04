import { useState } from 'react';
import { Moon, Sun, ArrowRight, Sparkles } from 'lucide-react';
import Loader from './components/Loader';

function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const portfolioImages = [
    'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
    'https://images.pexels.com/photos/1755385/pexels-photo-1755385.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1625355/pexels-photo-1625355.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1346187/pexels-photo-1346187.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1839904/pexels-photo-1839904.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
    'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1759622/pexels-photo-1759622.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/1346187/pexels-photo-1346187.jpeg?auto=compress&cs=tinysrgb&w=400&h=600',
  ];

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <Loader />
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${isDark ? 'bg-gray-950/80' : 'bg-white/80'} backdrop-blur-lg border-b ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className={`w-6 h-6 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
            <span className={`text-2xl font-bold tracking-tight ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>sewna.</span>
          </div>

          <button
            onClick={toggleTheme}
            className={`p-2.5 rounded-full transition-all duration-300 hover:scale-110 ${isDark ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <div className="pt-20 lg:pt-0 min-h-screen grid lg:grid-cols-2">
        <section className={`relative flex items-center justify-center p-8 lg:p-16 overflow-hidden ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl bg-orb-1"></div>
            <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl bg-orb-2"></div>
            <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 bg-orb-3"></div>
          </div>

          <div className="absolute inset-0 opacity-5 bg-shimmer">
            <svg className="w-full h-full" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid1" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke={isDark ? '#10b981' : '#059669'} strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#grid1)" className="bg-grid" />
            </svg>
          </div>

          <div className="relative z-10 max-w-xl">
            <div className={`inline-block px-4 py-2 rounded-full mb-6 ${isDark ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-50 text-emerald-700'} border ${isDark ? 'border-emerald-500/20' : 'border-emerald-200'}`}>
              <span className="text-sm font-medium">Available for Freelance</span>
            </div>

            <h1 className={`text-5xl lg:text-7xl font-bold mb-6 leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
              I am a
              <span className={`block ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>designer</span>
            </h1>

            <p className={`text-lg lg:text-xl mb-8 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Crafting beautiful, user-centric experiences that blend creativity with purpose. Let's bring your vision to life.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className={`group px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 ${isDark ? 'bg-emerald-500 hover:bg-emerald-600 text-white' : 'bg-emerald-600 hover:bg-emerald-700 text-white'} shadow-lg hover:shadow-xl hover:scale-105`}>
                <span>View My Work</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button className={`px-8 py-4 rounded-full font-semibold transition-all duration-300 ${isDark ? 'border-2 border-gray-700 text-gray-300 hover:bg-gray-800' : 'border-2 border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                Contact Me
              </button>
            </div>

            <div className={`mt-12 pt-8 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <div className={`text-3xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>5+</div>
                  <div className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Years Exp.</div>
                </div>
                <div>
                  <div className={`text-3xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>200+</div>
                  <div className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Projects</div>
                </div>
                <div>
                  <div className={`text-3xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>50+</div>
                  <div className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Happy Clients</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`relative flex items-center justify-center p-8 lg:p-16 ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl bg-orb-1"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl bg-orb-2"></div>
            <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-40 bg-orb-3"></div>
          </div>

          <div className="absolute inset-0 opacity-3 bg-shimmer">
            <svg className="w-full h-full" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid2" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke={isDark ? '#06b6d4' : '#0891b2'} strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#grid2)" className="bg-grid" />
            </svg>
          </div>

          <div className="relative z-10 max-w-2xl w-full">
            <div className="mb-8">
              <h2 className={`text-4xl lg:text-5xl pt-6 font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                I need a
                <span className={`block ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>designer</span>
              </h2>
              <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Explore my recent work and creative journey
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {portfolioImages.map((image, index) => (
                <div
                  key={index}
                  className={`group relative overflow-hidden rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                    index % 5 === 0 ? 'md:col-span-1 md:row-span-2' : ''
                  }`}
                  style={{ aspectRatio: index % 5 === 0 ? '3/4' : '1/1' }}
                >
                  <img
                    src={image}
                    alt={`Portfolio ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center ${isDark ? 'bg-gray-900/80' : 'bg-white/80'}`}>
                    <span className={`text-sm  cursor-pointer font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>View Project</span>
                  </div>
                </div>
              ))}
            </div>

            <button className={`mt-8 w-full py-4 px-6 rounded-full font-semibold transition-all duration-300 ${isDark ? 'bg-gray-800 hover:bg-gray-700 text-white border border-gray-700' : 'bg-white hover:bg-gray-50 text-gray-900 border border-gray-200'} shadow-lg hover:shadow-xl`}>
              See All Projects
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
