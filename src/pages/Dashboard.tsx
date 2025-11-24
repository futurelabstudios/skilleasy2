import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { 
  Code, 
  Megaphone, 
  Users, 
  DollarSign, 
  Target, 
  Settings,
  LogOut,
  ChevronRight,
  Sparkles,
  Scale,
  Monitor,
  Headphones,
  FlaskConical,
  Zap,
  Grid3x3,
  Home
} from 'lucide-react';
import { getToolStacks } from '../data/toolStacks';
import { Department } from '../types';

const Dashboard = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const toolStacks = getToolStacks();

  const departmentIcons: Record<Department, any> = {
    Engineering: Code,
    Marketing: Megaphone,
    HR: Users,
    Finance: DollarSign,
    Sales: Target,
    Operations: Settings,
    Legal: Scale,
    'IT Support': Monitor,
    'Customer Service': Headphones,
    'Research & Development': FlaskConical,
    Productivity: Zap,
  };

  const departmentColors: Record<Department, string> = {
    Engineering: 'from-cyan-400 via-blue-500 to-indigo-600',
    Marketing: 'from-pink-400 via-rose-500 to-red-600',
    HR: 'from-purple-400 via-indigo-500 to-blue-600',
    Finance: 'from-emerald-400 via-green-500 to-teal-600',
    Sales: 'from-orange-400 via-amber-500 to-yellow-600',
    Operations: 'from-slate-400 via-gray-500 to-zinc-600',
    Legal: 'from-indigo-400 via-purple-500 to-pink-600',
    'IT Support': 'from-cyan-400 via-blue-500 to-indigo-600',
    'Customer Service': 'from-teal-400 via-cyan-500 to-blue-600',
    'Research & Development': 'from-violet-400 via-purple-500 to-indigo-600',
    Productivity: 'from-amber-400 via-orange-500 to-red-600',
  };

  const handleDepartmentClick = (department: Department) => {
    const deptSlug = department.toLowerCase().replace(/\s+/g, '-').replace('&', 'and');
    navigate(`/workspace/${deptSlug}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="glass-effect rounded-3xl p-8 mb-8 border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                    <Grid3x3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent">
                      {user?.name}
                    </h1>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 text-cyan-300 rounded-full text-xs font-medium backdrop-blur-sm">
                        {user?.department}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate('/')}
                  className="p-3 glass-light rounded-xl hover:bg-white/10 transition-all duration-300 border-slate-700/50"
                >
                  <Home className="w-5 h-5 text-slate-300" />
                </button>
                <button
                  onClick={logout}
                  className="flex items-center gap-2 px-4 py-2 glass-light rounded-xl hover:bg-red-500/20 hover:border-red-500/50 transition-all duration-300 border-slate-700/50"
                >
                  <LogOut className="w-4 h-4 text-slate-300" />
                  <span className="text-sm text-slate-300">Logout</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Access to Your Department */}
          {user && (
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <h2 className="text-xl font-semibold text-slate-200">Your Workspace</h2>
              </div>
              <div
                onClick={() => handleDepartmentClick(user.department)}
                className="glass-effect rounded-3xl p-8 cursor-pointer card-hover group glow-effect border-slate-700/50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${departmentColors[user.department]} flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500`}>
                      {(() => {
                        const Icon = departmentIcons[user.department];
                        return <Icon className="w-10 h-10 text-white" />;
                      })()}
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                        {user.department} Workspace
                      </h3>
                      <p className="text-slate-400 flex items-center gap-2">
                        <span className="text-cyan-400 font-semibold">
                          {toolStacks.find(ts => ts.department === user.department)?.tools.length || 0}
                        </span>
                        <span>AI tools ready</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-cyan-400 group-hover:gap-4 transition-all">
                    <span className="font-medium">Enter</span>
                    <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* All Departments */}
          <div>
            <h2 className="text-2xl font-bold text-slate-200 mb-6 flex items-center gap-3">
              <div className="w-1 h-8 bg-gradient-to-b from-cyan-500 to-indigo-600 rounded-full" />
              All Departments
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {toolStacks.map((stack, i) => {
                const Icon = departmentIcons[stack.department];
                return (
                  <div
                    key={stack.department}
                    onClick={() => handleDepartmentClick(stack.department)}
                    className="glass-effect rounded-2xl p-6 cursor-pointer card-hover group glow-effect border-slate-700/50"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${departmentColors[stack.department]} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                      {stack.department}
                    </h3>
                    <p className="text-slate-400 text-sm mb-4">
                      <span className="text-cyan-400 font-semibold">{stack.tools.length}</span> tools
                    </p>
                    <div className="flex items-center text-cyan-400 font-medium text-sm group-hover:gap-2 transition-all">
                      <span>Explore</span>
                      <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
