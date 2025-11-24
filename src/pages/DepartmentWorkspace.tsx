import { useParams, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { getToolStacks, getIconComponent } from '../data/toolStacks';
import { Department, AITool } from '../types';
import { ArrowLeft, Sparkles, Search, XCircle } from 'lucide-react';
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
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Department not found</h1>
          <button
            onClick={() => navigate('/dashboard')}
            className="text-primary-600 hover:text-primary-700"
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
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="glass-effect rounded-2xl p-6 mb-6">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {deptName} Workspace
              </h1>
              <p className="text-gray-600">
                Access {toolStack?.tools.length || 0} AI-powered tools for your department
              </p>
            </div>
            {user && (
              <div className="text-right">
                <p className="text-sm text-gray-500">Logged in as</p>
                <p className="font-semibold text-gray-900">{user.name}</p>
              </div>
            )}
          </div>
        </div>

        {selectedTool ? (
          <div className="glass-effect rounded-2xl p-6 mb-6 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">{selectedTool.name}</h2>
              <button
                onClick={() => setSelectedTool(null)}
                className="flex items-center gap-2 px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <XCircle className="w-4 h-4" />
                <span>Close Tool</span>
              </button>
            </div>
            <p className="text-gray-600 mb-6">{selectedTool.description}</p>
            {selectedTool.component && <selectedTool.component />}
          </div>
        ) : (
          <>
            {/* Search */}
            <div className="glass-effect rounded-2xl p-4 mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tools by name, description, or category..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all bg-white/50"
                />
              </div>
            </div>

            {/* Tools Grid */}
            {filteredTools.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTools.map((tool) => {
                  const Icon = getIconComponent(tool.icon);
                  return (
                    <div
                      key={tool.id}
                      className="glass-effect rounded-2xl p-6 card-hover group cursor-pointer"
                      onClick={() => setSelectedTool(tool)}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">
                          {tool.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {tool.name}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {tool.description}
                      </p>
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <span className="text-primary-600 font-medium text-sm group-hover:gap-2 transition-all flex items-center">
                          Launch tool
                          <Sparkles className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="glass-effect rounded-2xl p-12 text-center">
                <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No tools found</h3>
                <p className="text-gray-600">Try adjusting your search query</p>
              </div>
            )}

            {/* Categories */}
            {categories.length > 0 && (
              <div className="mt-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Categories</h2>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSearchQuery(category)}
                      className="px-4 py-2 bg-white/60 border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-primary-50 hover:border-primary-300 hover:text-primary-700 transition-all"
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
  );
};

export default DepartmentWorkspace;

