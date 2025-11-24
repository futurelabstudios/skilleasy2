import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Zap, 
  Shield, 
  TrendingUp, 
  Users, 
  Code,
  Megaphone,
  DollarSign,
  Target,
  Settings,
  Scale,
  Monitor,
  Headphones,
  FlaskConical,
  ChevronDown
} from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    setIsVisible(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('[data-section]');
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  const departments = [
    { icon: Code, name: 'Engineering', color: 'from-blue-500 to-cyan-500' },
    { icon: Megaphone, name: 'Marketing', color: 'from-pink-500 to-rose-500' },
    { icon: Users, name: 'HR', color: 'from-purple-500 to-indigo-500' },
    { icon: DollarSign, name: 'Finance', color: 'from-green-500 to-emerald-500' },
    { icon: Target, name: 'Sales', color: 'from-orange-500 to-amber-500' },
    { icon: Settings, name: 'Operations', color: 'from-gray-500 to-slate-500' },
    { icon: Scale, name: 'Legal', color: 'from-indigo-500 to-purple-500' },
    { icon: Monitor, name: 'IT Support', color: 'from-cyan-500 to-blue-500' },
    { icon: Headphones, name: 'Customer Service', color: 'from-teal-500 to-green-500' },
    { icon: FlaskConical, name: 'R&D', color: 'from-violet-500 to-purple-500' },
    { icon: Zap, name: 'Productivity', color: 'from-amber-500 to-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white overflow-hidden relative">
      {/* Animated background gradient */}
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.3) 0%, transparent 50%)`,
          transition: 'background 0.3s ease-out'
        }}
      />
      
      {/* Additional gradient layers for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/50 via-indigo-950/30 to-purple-950/20 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-20">
        <div className={`max-w-6xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Main Heading */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-medium">AI-Powered Workspace Platform</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent animate-gradient">
                Work Smarter,
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent animate-gradient" style={{ animationDelay: '0.5s' }}>
                Not Harder
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-12 leading-relaxed">
              Empowering large organizations with intelligent AI tools across every department.
              <br />
              <span className="text-lg text-blue-200">100+ tools. 11 departments. One seamless experience.</span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={() => navigate('/dashboard')}
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl font-semibold text-lg shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
            </button>
            
            <button
              onClick={() => {
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group px-8 py-4 bg-white/10 backdrop-blur-md rounded-xl font-semibold text-lg border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105"
            >
              <span className="flex items-center gap-2">
                Explore Features
                <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-20">
            {[
              { label: 'AI Tools', value: '100+', icon: Zap },
              { label: 'Departments', value: '11', icon: Users },
              { label: 'Organizations', value: '500+', icon: BuildingIcon },
              { label: 'Uptime', value: '99.9%', icon: Shield },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="p-6 bg-slate-800/30 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:bg-slate-800/50 hover:border-cyan-500/30 transition-all duration-500 hover:scale-105 glow-effect"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <Icon className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                  <div className="text-3xl font-bold mb-1 bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <ChevronDown className="w-6 h-6 mx-auto text-blue-300" />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" data-section="features" className="relative z-10 py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center mb-20 transition-all duration-1000 ${visibleSections.has('features') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Every Department,
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Every Tool
              </span>
            </h2>
            <p className="text-xl text-blue-200 max-w-2xl mx-auto">
              A comprehensive suite of AI-powered tools designed for modern enterprises
            </p>
          </div>

          {/* Department Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-20">
            {departments.map((dept, i) => {
              const Icon = dept.icon;
              const deptSlug = dept.name.toLowerCase().replace(/\s+/g, '-').replace('&', 'and').replace('r&d', 'research-and-development');
              return (
                <div
                  key={i}
                  className="group relative p-6 bg-slate-800/30 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-500 hover:scale-105 cursor-pointer overflow-hidden glow-effect"
                  onClick={() => navigate(`/workspace/${deptSlug}`)}
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${dept.color} flex items-center justify-center mb-4 shadow-lg shadow-cyan-500/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-cyan-300 transition-colors">{dept.name}</h3>
                  <p className="text-sm text-slate-400 group-hover:text-cyan-400 transition-colors">Explore tools</p>
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-indigo-500/0 group-hover:from-cyan-500/10 group-hover:to-indigo-500/10 rounded-2xl transition-all duration-500" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div data-section="benefits" className="relative z-10 py-32 px-6 bg-gradient-to-b from-transparent to-black/20">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-20 transition-all duration-1000 ${visibleSections.has('benefits') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
              Why Choose Us
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'AI-powered tools that work at the speed of thought, delivering results in seconds.',
                color: 'from-amber-400 via-yellow-500 to-orange-500'
              },
              {
                icon: Shield,
                title: 'Enterprise Secure',
                description: 'Bank-level security with end-to-end encryption and compliance with industry standards.',
                color: 'from-emerald-400 via-green-500 to-teal-500'
              },
              {
                icon: TrendingUp,
                title: 'Always Improving',
                description: 'Continuously updated with the latest AI models and features based on user feedback.',
                color: 'from-cyan-400 via-blue-500 to-indigo-500'
              },
            ].map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={i}
                  className="p-8 bg-slate-800/30 backdrop-blur-xl rounded-2xl border border-slate-700/50 hover:bg-slate-800/50 hover:border-cyan-500/30 transition-all duration-500 hover:scale-105 glow-effect"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-6 shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white">{benefit.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div data-section="cta" className="relative z-10 py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`p-12 bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-purple-500/10 backdrop-blur-xl rounded-3xl border border-slate-700/50 transition-all duration-1000 ${visibleSections.has('cta') ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Workflow?
            </h2>
            <p className="text-xl text-blue-200 mb-8">
              Join thousands of organizations already using AI to work smarter
            </p>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-10 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl font-semibold text-lg shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-all duration-300 hover:scale-105"
            >
              Start Free Trial
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 py-12 px-6 border-t border-slate-700/50">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>© 2024 MNC AI Workspace. Built with ❤️ for modern enterprises.</p>
        </div>
      </div>
    </div>
  );
};

// Building icon component
const BuildingIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

export default Landing;

