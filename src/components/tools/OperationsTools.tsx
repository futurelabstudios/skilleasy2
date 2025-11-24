import { useState } from 'react';
import { Settings, Globe, Calendar, Package, Truck, Warehouse, AlertTriangle, ClipboardCheck, Gauge } from 'lucide-react';
import { ToolLayout } from './shared/ToolLayout';
import { Button } from './shared/Button';
import { Textarea } from './shared/Textarea';
import { Input } from './shared/Input';
import { OutputBox } from './shared/OutputBox';

export const ProcessOptimizer = () => {
  const [process, setProcess] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOptimize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Process Optimization: ${process}\n\nCurrent State:\n- Steps: 12\n- Time: 45 minutes\n- Cost: $250\n- Error Rate: 5%\n\nOptimized State:\n- Steps: 8 (33% reduction)\n- Time: 28 minutes (38% faster)\n- Cost: $180 (28% savings)\n- Error Rate: 2% (60% improvement)\n\nImprovements:\n✅ Automated manual steps\n✅ Eliminated bottlenecks\n✅ Reduced handoffs\n✅ Improved quality checks\n\nROI: 180% over 12 months`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Process Optimizer" description="Optimize operational processes and workflows" icon={Settings} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Process Description" value={process} onChange={(e) => setProcess(e.target.value)} placeholder="Describe the process to optimize..." rows={8} />
        <Button onClick={handleOptimize} disabled={!process.trim()}>Optimize Process</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const SupplyChainAnalyzer = () => {
  const [supplier, setSupplier] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Supply Chain Analysis: ${supplier}\n\nPerformance Metrics:\n- On-time Delivery: 94%\n- Quality Score: 4.2/5\n- Cost Efficiency: 88%\n- Lead Time: 7 days\n\nRisk Assessment:\n- Financial Risk: Low\n- Operational Risk: Medium\n- Geographic Risk: Low\n\nRecommendations:\n✅ Continue partnership\n✅ Negotiate better terms\n⚠️ Develop backup supplier\n✅ Improve communication\n\nOverall Rating: 8.5/10`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Supply Chain Analyzer" description="Analyze and optimize supply chain operations" icon={Globe} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Supplier/Component" value={supplier} onChange={(e) => setSupplier(e.target.value)} placeholder="Enter supplier or component name" />
        <Button onClick={handleAnalyze} disabled={!supplier.trim()}>Analyze Supply Chain</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const SmartScheduler = () => {
  const [resources, setResources] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSchedule = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Optimized Schedule:\n\nResources: ${resources}\n\nSchedule:\n- Monday: Resource A (8h), Resource B (6h)\n- Tuesday: Resource A (8h), Resource C (8h)\n- Wednesday: Resource B (8h), Resource C (4h)\n- Thursday: Resource A (6h), Resource B (8h)\n- Friday: Resource C (8h), Resource A (4h)\n\nOptimization:\n✅ Balanced workload\n✅ Minimized idle time\n✅ Maximized utilization (92%)\n✅ Reduced conflicts\n\nEfficiency Gain: 18%`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Smart Scheduler" description="AI-powered scheduling and resource allocation" icon={Calendar} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Resources/Tasks" value={resources} onChange={(e) => setResources(e.target.value)} placeholder="List resources or tasks to schedule..." rows={6} />
        <Button onClick={handleSchedule} disabled={!resources.trim()}>Generate Schedule</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const InventoryOptimizer = () => {
  const [product, setProduct] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOptimize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Inventory Optimization: ${product}\n\nCurrent State:\n- Stock Level: 1,200 units\n- Reorder Point: 500 units\n- Average Demand: 150/week\n- Holding Cost: $2/unit/month\n\nOptimized State:\n- Stock Level: 900 units (25% reduction)\n- Reorder Point: 400 units\n- Safety Stock: 200 units\n- Order Quantity: 500 units\n\nBenefits:\n✅ Reduced holding costs: $600/month\n✅ Lower risk of obsolescence\n✅ Improved cash flow\n✅ Maintained service level: 98%\n\nSavings: $7,200/year`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Inventory Optimizer" description="Optimize inventory levels and reduce waste" icon={Package} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Product/SKU" value={product} onChange={(e) => setProduct(e.target.value)} placeholder="Enter product name or SKU" />
        <Button onClick={handleOptimize} disabled={!product.trim()}>Optimize Inventory</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const LogisticsPlanner = () => {
  const [route, setRoute] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handlePlan = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Logistics Plan: ${route}\n\nRoute Optimization:\n- Total Distance: 450 miles\n- Stops: 8 locations\n- Estimated Time: 6.5 hours\n- Fuel Cost: $180\n\nOptimized Route:\n1. Warehouse → Stop A (45 min)\n2. Stop A → Stop B (30 min)\n3. Stop B → Stop C (25 min)\n...\n8. Stop H → Warehouse (60 min)\n\nSavings:\n✅ 12% distance reduction\n✅ 15% time savings\n✅ 10% fuel cost reduction\n\nEfficiency: 92%`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Logistics Planner" description="Plan and optimize logistics operations" icon={Truck} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Route/Logistics Details" value={route} onChange={(e) => setRoute(e.target.value)} placeholder="Enter route or logistics requirements..." rows={6} />
        <Button onClick={handlePlan} disabled={!route.trim()}>Plan Logistics</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const QualityControlAnalyzer = () => {
  const [data, setData] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Quality Control Analysis:\n\nQuality Metrics:\n- Defect Rate: 2.1%\n- First Pass Yield: 97.9%\n- Customer Returns: 0.8%\n- Rework Rate: 1.5%\n\nTrends:\n- Defect rate down 15% this month\n- Quality score: 94/100\n- Improvement trend: Positive\n\nIssues Identified:\n⚠️ Component A: 3 defects\n⚠️ Process B: Needs review\n\nRecommendations:\n✅ Continue current QC process\n✅ Enhance testing for Component A\n✅ Review Process B procedures\n\nStatus: Within acceptable limits`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Quality Control Analyzer" description="Monitor and improve quality control processes" icon={ClipboardCheck} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Quality Data" value={data} onChange={(e) => setData(e.target.value)} placeholder="Paste quality control data..." rows={8} />
        <Button onClick={handleAnalyze} disabled={!data.trim()}>Analyze Quality</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const WarehouseOptimizer = () => {
  const [warehouse, setWarehouse] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOptimize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Warehouse Optimization: ${warehouse}\n\nCurrent Layout:\n- Utilization: 68%\n- Picking Time: 12 min/order\n- Storage Capacity: 15,000 sq ft\n\nOptimized Layout:\n- Utilization: 85% (25% improvement)\n- Picking Time: 8 min/order (33% faster)\n- Storage Capacity: 18,000 sq ft (20% increase)\n\nImprovements:\n✅ Reorganized high-velocity items\n✅ Optimized picking routes\n✅ Better space utilization\n✅ Reduced travel time\n\nProductivity Gain: 35%`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Warehouse Optimizer" description="Optimize warehouse layout and operations" icon={Warehouse} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Warehouse Name" value={warehouse} onChange={(e) => setWarehouse(e.target.value)} placeholder="Enter warehouse name" />
        <Button onClick={handleOptimize} disabled={!warehouse.trim()}>Optimize Warehouse</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const RiskAssessmentTool = () => {
  const [operation, setOperation] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAssess = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Risk Assessment: ${operation}\n\nRisk Categories:\n\n1. Operational Risk: Medium\n   - Impact: High\n   - Probability: Medium\n   - Mitigation: Process improvements\n\n2. Financial Risk: Low\n   - Impact: Medium\n   - Probability: Low\n   - Mitigation: Budget controls\n\n3. Safety Risk: Low\n   - Impact: High\n   - Probability: Low\n   - Mitigation: Safety protocols\n\nOverall Risk Level: Medium\n\nRecommendations:\n✅ Implement monitoring\n✅ Develop contingency plans\n✅ Regular risk reviews\n✅ Insurance coverage review`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Risk Assessment Tool" description="Identify and mitigate operational risks" icon={AlertTriangle} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Operation/Process" value={operation} onChange={(e) => setOperation(e.target.value)} placeholder="Enter operation name" />
        <Button onClick={handleAssess} disabled={!operation.trim()}>Assess Risk</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const PerformanceMetricsDashboard = () => {
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Performance Metrics Dashboard:\n\nKey Performance Indicators:\n\n1. Efficiency: 92% (↑3%)\n   - Target: 90%\n   - Status: ✅ Exceeding\n\n2. Quality: 96% (↑2%)\n   - Target: 95%\n   - Status: ✅ Exceeding\n\n3. On-Time Delivery: 94% (↑1%)\n   - Target: 92%\n   - Status: ✅ Exceeding\n\n4. Cost per Unit: $45 (↓5%)\n   - Target: $48\n   - Status: ✅ Exceeding\n\n5. Customer Satisfaction: 4.5/5 (↑0.2)\n   - Target: 4.3/5\n   - Status: ✅ Exceeding\n\nOverall Performance: Excellent\nTrend: Positive across all metrics`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Performance Metrics Dashboard" description="Track and analyze operational KPIs" icon={Gauge} isLoading={isLoading}>
      <div className="space-y-4">
        <Button onClick={handleGenerate}>Generate Dashboard</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};
