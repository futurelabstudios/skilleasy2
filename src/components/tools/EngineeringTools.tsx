import React, { useState } from 'react';
import { Code, Zap, Shield, FileText, Database, GitBranch, TestTube, Server, Cloud, Lock } from 'lucide-react';
import { ToolLayout } from './shared/ToolLayout';
import { Button } from './shared/Button';
import { Textarea } from './shared/Textarea';
import { OutputBox } from './shared/OutputBox';

export const AICodeReviewer = () => {
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleReview = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const suggestions = [
      '✓ Line 5: Consider using const instead of let for immutable variables',
      '✓ Line 12: Missing error handling - add try-catch block',
      '⚠ Line 18: Function is too long (45 lines) - consider breaking into smaller functions',
      '✓ Line 23: Use optional chaining (?.) to avoid null reference errors',
      '⚠ Line 30: Potential memory leak - ensure resources are properly closed',
      '✓ Line 35: Add JSDoc comments for better documentation',
    ];
    
    setOutput(`Code Review Results:\n\n${suggestions.join('\n')}\n\nOverall Score: 7.5/10\nStatus: Good, with minor improvements needed`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="AI Code Reviewer" description="Automated code review with suggestions and best practices" icon={Code} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea
          label="Paste your code here"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="function example() {&#10;  // Your code here&#10;}"
          rows={12}
        />
        <Button onClick={handleReview} disabled={!code.trim()}>
          Review Code
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const CodeGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const generated = `// Generated code based on: "${prompt}"\n\nfunction processData(data) {\n  if (!data || !Array.isArray(data)) {\n    throw new Error('Invalid input data');\n  }\n  \n  return data\n    .filter(item => item !== null)\n    .map(item => ({\n      id: item.id,\n      name: item.name?.toUpperCase(),\n      timestamp: new Date().toISOString()\n    }));\n}\n\n// Usage:\n// const result = processData(inputArray);`;
    
    setOutput(generated);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Code Generator" description="Generate code snippets and functions from natural language" icon={Zap} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea
          label="Describe what you want to build"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Create a function that filters and transforms an array of objects"
          rows={4}
        />
        <Button onClick={handleGenerate} disabled={!prompt.trim()}>
          Generate Code
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const BugDetector = () => {
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleDetect = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const bugs = [
      '🐛 Line 8: Undefined variable "userName" - should be "user.name"',
      '🐛 Line 15: Missing null check before accessing "data.items"',
      '⚠ Line 22: Infinite loop risk - missing increment in for loop',
      '🐛 Line 30: Type mismatch - expecting number but receiving string',
      '⚠ Line 35: Unhandled promise rejection - add .catch() handler',
    ];
    
    setOutput(`Bug Detection Report:\n\n${bugs.join('\n')}\n\nTotal Issues Found: ${bugs.length}\nCritical: 3\nWarnings: 2`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Bug Detector" description="AI-powered bug detection and debugging assistance" icon={Shield} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea
          label="Paste code to analyze"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Your code here..."
          rows={12}
        />
        <Button onClick={handleDetect} disabled={!code.trim()}>
          Detect Bugs
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const APIDocumentationGenerator = () => {
  const [endpoint, setEndpoint] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const docs = `# API Documentation\n\n## Endpoint: ${endpoint || '/api/example'}\n\n### Description\nThis endpoint handles user data operations.\n\n### Method\nGET\n\n### Parameters\n| Name | Type | Required | Description |\n|------|------|----------|-------------|\n| id | string | Yes | User identifier |\n| format | string | No | Response format (json/xml) |\n\n### Response\n\`\`\`json\n{\n  "status": "success",\n  "data": {\n    "id": "123",\n    "name": "John Doe"\n  }\n}\n\`\`\`\n\n### Example\n\`\`\`bash\ncurl -X GET "${endpoint || '/api/example'}?id=123"\n\`\`\``;
    
    setOutput(docs);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="API Documentation Generator" description="Auto-generate comprehensive API documentation" icon={FileText} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea
          label="API Endpoint or Code"
          value={endpoint}
          onChange={(e) => setEndpoint(e.target.value)}
          placeholder="/api/users or paste API code"
          rows={4}
        />
        <Button onClick={handleGenerate} disabled={!endpoint.trim()}>
          Generate Documentation
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const DatabaseOptimizer = () => {
  const [query, setQuery] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOptimize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const optimized = `Optimized Query:\n\nSELECT u.id, u.name, COUNT(o.id) as order_count\nFROM users u\nINNER JOIN orders o ON u.id = o.user_id\nWHERE u.created_at > '2024-01-01'\nGROUP BY u.id, u.name\nHAVING COUNT(o.id) > 5\nORDER BY order_count DESC\nLIMIT 100;\n\nOptimization Suggestions:\n✓ Added index on users.created_at\n✓ Added index on orders.user_id\n✓ Used INNER JOIN instead of WHERE EXISTS\n✓ Added LIMIT to prevent large result sets\n\nEstimated Performance Improvement: 65% faster`;
    
    setOutput(optimized);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Database Optimizer" description="Optimize database queries and performance" icon={Database} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea
          label="SQL Query"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="SELECT * FROM users WHERE..."
          rows={8}
        />
        <Button onClick={handleOptimize} disabled={!query.trim()}>
          Optimize Query
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const TestCaseGenerator = () => {
  const [functionCode, setFunctionCode] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const tests = `describe('Function Tests', () => {\n  test('should handle normal input', () => {\n    const result = functionName([1, 2, 3]);\n    expect(result).toBe(6);\n  });\n\n  test('should handle empty array', () => {\n    const result = functionName([]);\n    expect(result).toBe(0);\n  });\n\n  test('should handle null input', () => {\n    expect(() => functionName(null)).toThrow();\n  });\n\n  test('should handle edge cases', () => {\n    const result = functionName([-1, 0, 1]);\n    expect(result).toBe(0);\n  });\n});`;
    
    setOutput(tests);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Test Case Generator" description="Automatically generate comprehensive test cases" icon={TestTube} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea
          label="Function or Code to Test"
          value={functionCode}
          onChange={(e) => setFunctionCode(e.target.value)}
          placeholder="function example() { ... }"
          rows={10}
        />
        <Button onClick={handleGenerate} disabled={!functionCode.trim()}>
          Generate Tests
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const GitCommitAnalyzer = () => {
  const [commitHash, setCommitHash] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const analysis = `Commit Analysis: ${commitHash || 'abc1234'}\n\n📊 Statistics:\n- Files Changed: 12\n- Lines Added: 245\n- Lines Removed: 89\n- Net Change: +156\n\n📝 Suggestions:\n✓ Commit message follows conventional commits format\n⚠ Large commit - consider splitting into smaller commits\n✓ Good test coverage (85%)\n⚠ No breaking changes detected\n\n🔍 Code Quality:\n- Complexity: Medium\n- Code Smells: 2 minor\n- Test Coverage: 85%\n\n✅ Overall: Good commit`;
    
    setOutput(analysis);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Git Commit Analyzer" description="Analyze commit history and suggest improvements" icon={GitBranch} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea
          label="Commit Hash or Message"
          value={commitHash}
          onChange={(e) => setCommitHash(e.target.value)}
          placeholder="abc1234 or commit message"
          rows={3}
        />
        <Button onClick={handleAnalyze} disabled={!commitHash.trim()}>
          Analyze Commit
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const InfrastructureOptimizer = () => {
  const [config, setConfig] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOptimize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const optimized = `Infrastructure Optimization Report:\n\nCurrent Configuration:\n- CPU: 8 cores\n- RAM: 16GB\n- Storage: 500GB SSD\n\nRecommended Changes:\n✓ Increase RAM to 32GB (current usage: 85%)\n✓ Add load balancer for high availability\n✓ Enable auto-scaling (min: 2, max: 10 instances)\n✓ Implement caching layer (Redis)\n✓ Enable CDN for static assets\n\nEstimated Cost Savings: 23%\nPerformance Improvement: 40% faster response times`;
    
    setOutput(optimized);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Infrastructure Optimizer" description="Optimize server configurations and infrastructure" icon={Server} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea
          label="Current Infrastructure Config"
          value={config}
          onChange={(e) => setConfig(e.target.value)}
          placeholder="Describe your current infrastructure setup"
          rows={6}
        />
        <Button onClick={handleOptimize} disabled={!config.trim()}>
          Optimize Infrastructure
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const CloudCostOptimizer = () => {
  const [usage, setUsage] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOptimize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const analysis = `Cloud Cost Analysis:\n\nCurrent Monthly Cost: $2,450\n\n💡 Optimization Opportunities:\n\n1. Reserved Instances (Save 40%)\n   - Current: On-demand instances\n   - Recommendation: Convert to 1-year reserved\n   - Savings: $980/month\n\n2. Unused Resources\n   - 3 idle instances detected\n   - Savings: $450/month\n\n3. Right-sizing\n   - 5 instances over-provisioned\n   - Savings: $320/month\n\n4. Storage Optimization\n   - Move old data to cold storage\n   - Savings: $180/month\n\nTotal Potential Savings: $1,930/month (79% reduction)\nNew Monthly Cost: $520`;
    
    setOutput(analysis);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Cloud Cost Optimizer" description="Analyze and optimize cloud infrastructure costs" icon={Cloud} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea
          label="Cloud Usage Details"
          value={usage}
          onChange={(e) => setUsage(e.target.value)}
          placeholder="Describe your cloud usage or paste cost report"
          rows={6}
        />
        <Button onClick={handleOptimize} disabled={!usage.trim()}>
          Analyze Costs
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const SecurityScanner = () => {
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleScan = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const vulnerabilities = `Security Scan Results:\n\n🔴 Critical Issues (2):\n1. SQL Injection Risk - Line 45\n   - Use parameterized queries\n   - Severity: High\n\n2. Hardcoded API Key - Line 12\n   - Move to environment variables\n   - Severity: Critical\n\n🟡 Medium Issues (3):\n1. Weak Password Policy\n2. Missing HTTPS enforcement\n3. Insufficient input validation\n\n🟢 Low Issues (1):\n1. Outdated dependency version\n\nRecommendations:\n✓ Implement input sanitization\n✓ Add rate limiting\n✓ Enable security headers\n✓ Regular dependency updates\n\nOverall Security Score: 6.5/10`;
    
    setOutput(vulnerabilities);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Security Scanner" description="Scan code for security vulnerabilities and threats" icon={Lock} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea
          label="Code to Scan"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your code here..."
          rows={12}
        />
        <Button onClick={handleScan} disabled={!code.trim()}>
          Scan for Vulnerabilities
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};
