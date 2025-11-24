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
  Zap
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
    Engineering: 'from-blue-500 to-cyan-500',
    Marketing: 'from-pink-500 to-rose-500',
    HR: 'from-purple-500 to-indigo-500',
    Finance: 'from-green-500 to-emerald-500',
    Sales: 'from-orange-500 to-amber-500',
    Operations: 'from-gray-500 to-slate-500',
    Legal: 'from-indigo-500 to-purple-500',
    'IT Support': 'from-cyan-500 to-blue-500',
    'Customer Service': 'from-teal-500 to-green-500',
    'Research & Development': 'from-violet-500 to-purple-500',
    Productivity: 'from-amber-500 to-orange-500',
  };

  const handleDepartmentClick = (department: Department) => {
    const deptSlug = department.toLowerCase().replace(/\s+/g, '-').replace('&', 'and');
    navigate(`/workspace/${deptSlug}`);
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="glass-effect rounded-2xl p-6 mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-gray-600 flex items-center gap-2">
              <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                {user?.department}
              </span>
              <span>Department</span>
            </p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>

        {/* Quick Access to Your Department */}
        {user && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-primary-600" />
              <h2 className="text-xl font-semibold text-gray-900">Your Workspace</h2>
            </div>
            <div
              onClick={() => handleDepartmentClick(user.department)}
              className="glass-effect rounded-2xl p-6 cursor-pointer card-hover group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${departmentColors[user.department]} flex items-center justify-center shadow-lg`}>
                    {(() => {
                      const Icon = departmentIcons[user.department];
                      return <Icon className="w-8 h-8 text-white" />;
                    })()}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">
                      {user.department} Workspace
                    </h3>
                    <p className="text-gray-600">
                      {toolStacks.find(ts => ts.department === user.department)?.tools.length || 0} AI tools available
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          </div>
        )}

        {/* All Departments */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">All Departments</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {toolStacks.map((stack) => {
              const Icon = departmentIcons[stack.department];
              return (
                <div
                  key={stack.department}
                  onClick={() => handleDepartmentClick(stack.department)}
                  className="glass-effect rounded-2xl p-6 cursor-pointer card-hover group"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${departmentColors[stack.department]} flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {stack.department}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {stack.tools.length} AI tools
                  </p>
                  <div className="flex items-center text-primary-600 font-medium text-sm group-hover:gap-2 transition-all">
                    <span>Explore tools</span>
                    <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

