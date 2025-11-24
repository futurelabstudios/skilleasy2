import { useState } from 'react';
import { Monitor, Wifi, HardDrive, Smartphone, Headphones, AlertTriangle, Settings, Zap, Shield, RefreshCw } from 'lucide-react';
import { ToolLayout } from './shared/ToolLayout';
import { Button } from './shared/Button';
import { Textarea } from './shared/Textarea';
import { Input } from './shared/Input';
import { OutputBox } from './shared/OutputBox';

export const TicketClassifier = () => {
  const [ticket, setTicket] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleClassify = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setOutput(`Ticket Classification:\n\nTicket: ${ticket}\n\nCategory: Network Issue\nPriority: Medium\nAssigned To: Network Team\nEstimated Resolution: 2-4 hours\n\nTags:\n- Network\n- Connectivity\n- Medium Priority\n\nSuggested Solutions:\n1. Check network connectivity\n2. Verify router configuration\n3. Test with different device\n\nStatus: ✅ Classified and routed`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Ticket Classifier" description="Automatically classify and route IT support tickets" icon={Monitor} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Ticket Description" value={ticket} onChange={(e) => setTicket(e.target.value)} placeholder="Describe the issue..." rows={6} />
        <Button onClick={handleClassify} disabled={!ticket.trim()}>Classify Ticket</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const NetworkDiagnostics = () => {
  const [issue, setIssue] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleDiagnose = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Network Diagnostics: ${issue}\n\nDiagnostic Results:\n\n✅ Ping Test: Passed\n✅ DNS Resolution: Working\n⚠️ Latency: High (150ms)\n❌ Packet Loss: 2%\n\nIssues Found:\n1. High latency detected\n2. Minor packet loss\n3. Bandwidth utilization: 85%\n\nRecommendations:\n- Check network congestion\n- Review router settings\n- Consider bandwidth upgrade\n- Monitor for 24 hours\n\nStatus: Needs attention`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Network Diagnostics" description="Diagnose and troubleshoot network issues" icon={Wifi} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Network Issue" value={issue} onChange={(e) => setIssue(e.target.value)} placeholder="Describe network problem..." rows={6} />
        <Button onClick={handleDiagnose} disabled={!issue.trim()}>Run Diagnostics</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const SystemHealthMonitor = () => {
  const [system, setSystem] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleMonitor = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`System Health: ${system}\n\nStatus: ✅ Healthy\n\nMetrics:\n- CPU Usage: 45% (Normal)\n- Memory: 62% (Normal)\n- Disk Space: 78% (Warning)\n- Network: 35% (Normal)\n\nAlerts:\n⚠️ Disk space above 75%\n\nRecommendations:\n- Clean up old files\n- Archive unused data\n- Consider storage expansion\n\nUptime: 99.8%\nLast Incident: 15 days ago`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="System Health Monitor" description="Monitor system health and performance metrics" icon={HardDrive} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="System Name" value={system} onChange={(e) => setSystem(e.target.value)} placeholder="Enter system name or IP" />
        <Button onClick={handleMonitor} disabled={!system.trim()}>Check Health</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const DeviceManager = () => {
  const [device, setDevice] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleManage = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setOutput(`Device Management: ${device}\n\nDevice Information:\n- Type: Laptop\n- Model: Dell Latitude 5520\n- Serial: DL-12345\n- Owner: John Doe\n- Status: Active\n\nConfiguration:\n- OS: Windows 11\n- RAM: 16GB\n- Storage: 512GB SSD\n- Last Update: 2024-01-10\n\nActions Available:\n✅ Remote access\n✅ Software updates\n✅ Security scan\n✅ Configuration changes\n\nStatus: ✅ Managed`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Device Manager" description="Manage and track company devices" icon={Smartphone} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Device ID/Name" value={device} onChange={(e) => setDevice(e.target.value)} placeholder="Enter device identifier" />
        <Button onClick={handleManage} disabled={!device.trim()}>Manage Device</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const KnowledgeBaseAssistant = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setResults([
      `Article 1: ${query} - Step-by-step guide (95% match)`,
      `Article 2: Troubleshooting ${query} - Common solutions (87% match)`,
      `Article 3: ${query} best practices - Expert tips (82% match)`,
    ]);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Knowledge Base Assistant" description="AI-powered knowledge base search and suggestions" icon={Headphones} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Search Query" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="What do you need help with?" onKeyPress={(e) => e.key === 'Enter' && handleSearch()} />
        <Button onClick={handleSearch} disabled={!query.trim()}>Search Knowledge Base</Button>
        {results.length > 0 && (
          <div className="space-y-2">
            {results.map((result, i) => (
              <div key={i} className="p-3 bg-gray-50 border rounded-lg">{result}</div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export const IncidentResponse = () => {
  const [incident, setIncident] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRespond = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Incident Response: ${incident}\n\nSeverity: Medium\nStatus: Investigating\n\nActions Taken:\n✅ Incident detected\n✅ Alert sent to team\n✅ Initial assessment complete\n✅ Containment measures active\n\nResponse Plan:\n1. Isolate affected systems\n2. Preserve evidence\n3. Assess impact\n4. Remediate issues\n5. Document findings\n\nEstimated Resolution: 2-4 hours\n\nTeam Assigned: Security Team`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Incident Response" description="Automated incident detection and response" icon={AlertTriangle} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Incident Description" value={incident} onChange={(e) => setIncident(e.target.value)} placeholder="Describe the incident..." rows={6} />
        <Button onClick={handleRespond} disabled={!incident.trim()}>Initiate Response</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const ConfigurationManager = () => {
  const [config, setConfig] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleManage = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Configuration Management: ${config}\n\nCurrent Configuration:\n- Status: Active\n- Version: 2.1.3\n- Last Updated: 2024-01-10\n\nOptimization Suggestions:\n✅ Update to version 2.2.0\n✅ Enable new security features\n✅ Optimize performance settings\n\nChanges Applied:\n- Security: Enhanced\n- Performance: Optimized\n- Compatibility: Improved\n\nStatus: ✅ Configuration updated`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Configuration Manager" description="Manage and optimize system configurations" icon={Settings} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Configuration Details" value={config} onChange={(e) => setConfig(e.target.value)} placeholder="Enter configuration details..." rows={8} />
        <Button onClick={handleManage} disabled={!config.trim()}>Manage Configuration</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const PerformanceOptimizer = () => {
  const [system, setSystem] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOptimize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Performance Optimization: ${system}\n\nBefore Optimization:\n- Response Time: 2.5s\n- CPU Usage: 85%\n- Memory: 78%\n- Throughput: 1,200 req/min\n\nAfter Optimization:\n- Response Time: 1.2s (52% faster)\n- CPU Usage: 55% (35% reduction)\n- Memory: 58% (26% reduction)\n- Throughput: 2,100 req/min (75% increase)\n\nOptimizations Applied:\n✅ Caching enabled\n✅ Database queries optimized\n✅ Code minification\n✅ CDN configured\n\nPerformance Gain: 52% improvement`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Performance Optimizer" description="Optimize system and application performance" icon={Zap} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="System/Application" value={system} onChange={(e) => setSystem(e.target.value)} placeholder="Enter system name" />
        <Button onClick={handleOptimize} disabled={!system.trim()}>Optimize Performance</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const SecurityPatchManager = () => {
  const [system, setSystem] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleManage = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Security Patch Management: ${system}\n\nPatch Status:\n- Available Patches: 5\n- Critical: 2\n- Important: 2\n- Optional: 1\n\nPending Patches:\n1. Security Update KB12345 (Critical)\n2. Security Update KB12346 (Critical)\n3. Feature Update KB12347 (Important)\n\nDeployment Plan:\n- Schedule: Maintenance window\n- Estimated Time: 30 minutes\n- Rollback Plan: Available\n\nStatus: Ready for deployment\nRecommended Action: Apply critical patches immediately`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Security Patch Manager" description="Manage and deploy security patches" icon={Shield} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="System Name" value={system} onChange={(e) => setSystem(e.target.value)} placeholder="Enter system name" />
        <Button onClick={handleManage} disabled={!system.trim()}>Check Patches</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const BackupAutomation = () => {
  const [resource, setResource] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAutomate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Backup Automation: ${resource}\n\nBackup Configuration:\n- Resource: ${resource}\n- Schedule: Daily at 2:00 AM\n- Retention: 30 days\n- Location: Cloud storage\n\nLast Backup:\n- Date: 2024-01-15\n- Status: ✅ Successful\n- Size: 45 GB\n- Duration: 25 minutes\n\nNext Backup:\n- Scheduled: 2024-01-16 02:00\n- Estimated Size: 46 GB\n\nAutomation Status: ✅ Active\nMonitoring: Enabled\nAlerts: Configured`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Backup Automation" description="Automate backup processes and recovery" icon={RefreshCw} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Resource to Backup" value={resource} onChange={(e) => setResource(e.target.value)} placeholder="Enter resource name" />
        <Button onClick={handleAutomate} disabled={!resource.trim()}>Configure Backup</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};
