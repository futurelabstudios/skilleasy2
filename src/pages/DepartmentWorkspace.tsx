import { useParams, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { getToolStacks, getIconComponent } from '../data/toolStacks';
import { Department, AITool } from '../types';
import { ArrowLeft, Sparkles, Search, XCircle, Grid3x3 } from 'lucide-react';
import { useState } from 'react';

const DepartmentWorkspace = () => {
  const { department } = useParams<{ department: string }>();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTool, setSelectedTool] = useState<AITool | null>(null);

  // Convert URL slug back to department name
  const deptNameMap: Record<string, Department> = {
    'engineering': 'Engineering',
    'marketing': 'Marketing',
    'hr': 'HR',
    'finance': 'Finance',
    'sales': 'Sales',
    'operations': 'Operations',
    'legal': 'Legal',
    'it-support': 'IT Support',
    'customer-service': 'Customer Service',
    'research-and-development': 'Research & Development',
    'productivity': 'Productivity',
  };

  const deptName = department ? deptNameMap[department] : null;

  const validDepartments: Department[] = [
    'Engineering',
    'Marketing',
    'HR',
    'Finance',
    'Sales',
    'Operations',
    'Legal',
    'IT Support',
    'Customer Service',
    'Research & Development',
    'Productivity',
  ];

  if (!deptName || !validDepartments.includes(deptName)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
        <div className="text-center glass-effect rounded-3xl p-12 border-slate-700/50">
          <h1 className="text-3xl font-bold text-white mb-4">Department not found</h1>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-xl text-white font-medium hover:shadow-lg hover:shadow-cyan-500/30 transition-all"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const toolStack = getToolStacks().find(ts => ts.department === deptName);
  const filteredTools = toolStack?.tools.filter(tool =>
    tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tool.category.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const categories = Array.from(new Set(toolStack?.tools.map(t => t.category) || []));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="glass-effect rounded-3xl p-8 mb-8 border-slate-700/50">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-6 transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Dashboard</span>
            </button>
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                    <Grid3x3 className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent">
                      {deptName} Workspace
                    </h1>
                    <p className="text-slate-400 mt-1">
                      <span className="text-cyan-400 font-semibold">{toolStack?.tools.length || 0}</span> AI-powered tools
                    </p>
                  </div>
                </div>
              </div>
              {user && (
                <div className="text-right">
                  <p className="text-xs text-slate-500 mb-1">Active user</p>
                  <p className="font-semibold text-slate-200">{user.name}</p>
                </div>
              )}
            </div>
          </div>

          {selectedTool ? (
            <div className="glass-effect rounded-3xl p-8 mb-8 animate-fade-in border-slate-700/50">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-white">{selectedTool.name}</h2>
                <button
                  onClick={() => setSelectedTool(null)}
                  className="flex items-center gap-2 px-4 py-2 glass-light rounded-xl hover:bg-red-500/20 hover:border-red-500/50 transition-all duration-300 border-slate-700/50"
                >
                  <XCircle className="w-4 h-4 text-slate-300" />
                  <span className="text-sm text-slate-300">Close</span>
                </button>
              </div>
              <p className="text-slate-400 mb-8">{selectedTool.description}</p>
              <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-700/50">
                {selectedTool.component && <selectedTool.component />}
              </div>
            </div>
          ) : (
            <>
              {/* Search */}
              <div className="glass-effect rounded-2xl p-4 mb-8 border-slate-700/50">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search tools by name, description, or category..."
                    className="w-full pl-12 pr-4 py-4 glass-light rounded-xl focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all bg-slate-800/30 border-slate-700/50 text-white placeholder-slate-500"
                  />
                </div>
              </div>

              {/* Tools Grid */}
              {filteredTools.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredTools.map((tool, i) => {
                    const Icon = getIconComponent(tool.icon);
                    return (
                      <div
                        key={tool.id}
                        className="glass-effect rounded-2xl p-6 card-hover group cursor-pointer glow-effect border-slate-700/50"
                        onClick={() => setSelectedTool(tool)}
                        style={{ animationDelay: `${i * 0.05}s` }}
                      >
                        <div className="flex items-start justify-between mb-5">
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                            <Icon className="w-7 h-7 text-white" />
                          </div>
                          <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 rounded-full text-xs font-medium backdrop-blur-sm">
                            {tool.category}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                          {tool.name}
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-5">
                          {tool.description}
                        </p>
                        <div className="flex items-center text-cyan-400 font-medium text-sm group-hover:gap-2 transition-all">
                          <span>Launch tool</span>
                          <Sparkles className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="glass-effect rounded-3xl p-16 text-center border-slate-700/50">
                  <Search className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-white mb-2">No tools found</h3>
                  <p className="text-slate-400">Try adjusting your search query</p>
                </div>
              )}

              {/* Categories */}
              {categories.length > 0 && (
                <div className="mt-12">
                  <h2 className="text-lg font-semibold text-slate-300 mb-4 flex items-center gap-2">
                    <div className="w-1 h-6 bg-gradient-to-b from-cyan-500 to-indigo-600 rounded-full" />
                    Categories
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSearchQuery(category)}
                        className="px-4 py-2 glass-light border border-slate-700/50 rounded-full text-sm font-medium text-slate-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-300 transition-all duration-300"
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DepartmentWorkspace;
