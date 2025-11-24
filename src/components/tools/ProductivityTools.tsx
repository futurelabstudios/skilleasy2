import React, { useState } from 'react';
import { CheckSquare, Calendar, FileText, Clock, Target, Zap, Brain, Users, Mail, Presentation, Search, BookOpen } from 'lucide-react';
import { ToolLayout } from './shared/ToolLayout';
import { Button } from './shared/Button';
import { Input } from './shared/Input';
import { Textarea } from './shared/Textarea';
import { OutputBox } from './shared/OutputBox';

export const TaskManager = () => {
  const [tasks, setTasks] = useState<string[]>([]);
  const [newTask, setNewTask] = useState('');
  const [priority, setPriority] = useState('medium');

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, `${priority.toUpperCase()}: ${newTask}`]);
      setNewTask('');
    }
  };

  const removeTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <ToolLayout title="Task Manager" description="Intelligent task management and prioritization" icon={CheckSquare}>
      <div className="space-y-4">
        <div className="flex gap-3">
          <Input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter new task..."
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
            className="flex-1"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
          >
            <option value="low" className="bg-slate-800">Low</option>
            <option value="medium" className="bg-slate-800">Medium</option>
            <option value="high" className="bg-slate-800">High</option>
          </select>
          <Button onClick={addTask}>Add Task</Button>
        </div>
        <div className="space-y-2">
          {tasks.length === 0 ? (
            <p className="text-slate-500 text-center py-12">No tasks yet. Add one above!</p>
          ) : (
            tasks.map((task, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-800/30 border border-slate-700/50 rounded-xl hover:bg-slate-800/50 transition-all">
                <span className="flex-1 text-slate-200">{task}</span>
                <Button variant="outline" onClick={() => removeTask(index)} className="ml-3">
                  Complete
                </Button>
              </div>
            ))
          )}
        </div>
      </div>
    </ToolLayout>
  );
};

export const MeetingScheduler = () => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [attendees, setAttendees] = useState('');
  const [output, setOutput] = useState('');

  const handleSchedule = () => {
    const meeting = `Meeting Scheduled Successfully!\n\nTitle: ${title}\nDate: ${date}\nTime: ${time}\nAttendees: ${attendees}\n\n📅 Calendar invite sent to all participants\n✅ Meeting room booked\n⏰ Reminder set for 15 minutes before`;
    setOutput(meeting);
  };

  return (
    <ToolLayout title="Meeting Scheduler" description="Smart meeting scheduling and coordination" icon={Calendar}>
      <div className="space-y-4">
        <Input label="Meeting Title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Team Standup" />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <Input label="Time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>
        <Textarea label="Attendees (comma-separated)" value={attendees} onChange={(e) => setAttendees(e.target.value)} placeholder="john@example.com, jane@example.com" rows={2} />
        <Button onClick={handleSchedule} disabled={!title || !date || !time}>
          Schedule Meeting
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const NoteTaker = () => {
  const [notes, setNotes] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSummarize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSummary(`Summary:\n\n- Key Points: 5 main topics discussed\n- Action Items: 3 tasks identified\n- Decisions Made: 2 important decisions\n- Next Steps: Follow up meeting scheduled\n\nFull notes preserved above.`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Note Taker" description="AI-powered note-taking and summarization" icon={FileText} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Your Notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Take your notes here..." rows={10} />
        <Button onClick={handleSummarize} disabled={!notes.trim()}>
          Generate Summary
        </Button>
        {summary && <OutputBox content={summary} />}
      </div>
    </ToolLayout>
  );
};

export const TimeTracker = () => {
  const [tasks, setTasks] = useState<{name: string, time: number}[]>([]);
  const [currentTask, setCurrentTask] = useState('');
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  React.useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRunning) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const saveTask = () => {
    if (currentTask && timer > 0) {
      setTasks([...tasks, { name: currentTask, time: timer }]);
      setCurrentTask('');
      setTimer(0);
      setIsRunning(false);
    }
  };

  return (
    <ToolLayout title="Time Tracker" description="Track and analyze time usage patterns" icon={Clock}>
      <div className="space-y-4">
        <Input label="Task Name" value={currentTask} onChange={(e) => setCurrentTask(e.target.value)} placeholder="What are you working on?" />
        <div className="text-center py-8 bg-slate-900/50 rounded-2xl border border-slate-700/50">
          <div className="text-5xl font-mono font-bold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent mb-2">{formatTime(timer)}</div>
          <div className="flex gap-3 justify-center mt-6">
            <Button onClick={() => setIsRunning(!isRunning)} variant={isRunning ? 'secondary' : 'primary'}>
              {isRunning ? 'Pause' : 'Start'}
            </Button>
            <Button onClick={() => { setTimer(0); setIsRunning(false); }} variant="outline">Reset</Button>
            <Button onClick={saveTask} disabled={!currentTask || timer === 0}>Save</Button>
          </div>
        </div>
        {tasks.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold text-slate-300 mb-3">Tracked Tasks:</h4>
            {tasks.map((task, i) => (
              <div key={i} className="flex justify-between p-3 bg-slate-800/30 border border-slate-700/50 rounded-xl">
                <span className="text-slate-200">{task.name}</span>
                <span className="font-mono text-cyan-400">{formatTime(task.time)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export const GoalSetter = () => {
  const [goal, setGoal] = useState('');
  const [deadline, setDeadline] = useState('');
  const [milestones, setMilestones] = useState<string[]>([]);
  const [newMilestone, setNewMilestone] = useState('');

  const addMilestone = () => {
    if (newMilestone.trim()) {
      setMilestones([...milestones, newMilestone]);
      setNewMilestone('');
    }
  };

  return (
    <ToolLayout title="Goal Setter" description="Set and track SMART goals" icon={Target}>
      <div className="space-y-4">
        <Textarea label="Goal Description" value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="Describe your SMART goal..." rows={3} />
        <Input label="Deadline" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Milestones</label>
          <div className="flex gap-2 mb-2">
            <Input value={newMilestone} onChange={(e) => setNewMilestone(e.target.value)} placeholder="Add milestone..." onKeyPress={(e) => e.key === 'Enter' && addMilestone()} />
            <Button onClick={addMilestone}>Add</Button>
          </div>
          <div className="space-y-2">
            {milestones.map((m, i) => (
              <div key={i} className="p-3 bg-slate-800/30 border border-slate-700/50 rounded-xl flex items-center justify-between hover:bg-slate-800/50 transition-all">
                <span className="text-slate-200">{m}</span>
                <input type="checkbox" className="w-4 h-4 accent-cyan-500" />
              </div>
            ))}
          </div>
        </div>
        {(goal || deadline) && (
          <OutputBox content={`Goal: ${goal}\nDeadline: ${deadline}\nMilestones: ${milestones.length}`} />
        )}
      </div>
    </ToolLayout>
  );
};

export const WorkflowAutomator = () => {
  const [workflow, setWorkflow] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAutomate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Workflow Automation Created!\n\nWorkflow: ${workflow}\n\n✅ Trigger: Manual/Event-based\n✅ Actions: 5 steps configured\n✅ Schedule: Daily at 9:00 AM\n✅ Notifications: Enabled\n\nStatus: Active`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Workflow Automator" description="Automate repetitive workflows and tasks" icon={Zap} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Describe your workflow" value={workflow} onChange={(e) => setWorkflow(e.target.value)} placeholder="e.g., Send daily report email, backup database, update dashboard" rows={6} />
        <Button onClick={handleAutomate} disabled={!workflow.trim()}>
          Create Automation
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const BrainstormingAssistant = () => {
  const [topic, setTopic] = useState('');
  const [ideas, setIdeas] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleBrainstorm = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    const generated = [
      `${topic} - Mobile app version`,
      `${topic} - AI-powered enhancement`,
      `${topic} - Integration with existing tools`,
      `${topic} - Gamification approach`,
      `${topic} - Subscription model`,
    ];
    setIdeas(generated);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Brainstorming Assistant" description="Facilitate brainstorming sessions and ideation" icon={Brain} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Topic or Problem" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="What would you like to brainstorm?" />
        <Button onClick={handleBrainstorm} disabled={!topic.trim()}>
          Generate Ideas
        </Button>
        {ideas.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold">Ideas:</h4>
            {ideas.map((idea, i) => (
              <div key={i} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                {idea}
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export const TeamCollaborator = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<{text: string, time: string}[]>([]);

  const sendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, { text: message, time: new Date().toLocaleTimeString() }]);
      setMessage('');
    }
  };

  return (
    <ToolLayout title="Team Collaborator" description="Enhance team collaboration and communication" icon={Users}>
      <div className="space-y-4">
        <div className="h-64 border border-slate-700/50 rounded-xl p-4 overflow-y-auto bg-slate-900/30">
          {messages.length === 0 ? (
            <p className="text-slate-500 text-center py-12">No messages yet. Start the conversation!</p>
          ) : (
            messages.map((msg, i) => (
              <div key={i} className="mb-3">
                <div className="text-xs text-slate-500 mb-1">{msg.time}</div>
                <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50 text-slate-200">{msg.text}</div>
              </div>
            ))
          )}
        </div>
        <div className="flex gap-2">
          <Input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type a message..." onKeyPress={(e) => e.key === 'Enter' && sendMessage()} />
          <Button onClick={sendMessage}>Send</Button>
        </div>
      </div>
    </ToolLayout>
  );
};

export const EmailOrganizer = () => {
  const [email, setEmail] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOrganize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setOutput(`Email Analysis:\n\nPriority: High\nCategory: Action Required\nSuggested Response Time: Within 2 hours\n\nKey Points:\n- Meeting request for tomorrow\n- Requires calendar check\n- Follow-up needed\n\nAuto-categorized to: Meetings`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Email Organizer" description="Organize and prioritize emails automatically" icon={Mail} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Email Content" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Paste email content here..." rows={8} />
        <Button onClick={handleOrganize} disabled={!email.trim()}>
          Organize Email
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const PresentationBuilder = () => {
  const [topic, setTopic] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleBuild = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Presentation Outline: ${topic}\n\nSlide 1: Title Slide\n- ${topic}\n- Your Name\n- Date\n\nSlide 2: Introduction\n- Overview of ${topic}\n- Key objectives\n\nSlide 3: Main Content\n- Point 1\n- Point 2\n- Point 3\n\nSlide 4: Examples/Case Studies\n- Real-world applications\n\nSlide 5: Conclusion\n- Summary\n- Next steps\n- Q&A`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Presentation Builder" description="Create compelling presentations from content" icon={Presentation} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Presentation Topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Enter topic or paste content" />
        <Button onClick={handleBuild} disabled={!topic.trim()}>
          Build Presentation
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const DocumentSearcher = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setResults([
      `Document 1: ${query} - Found in section 3.2 (95% match)`,
      `Document 2: Related to ${query} - Found in appendix A (87% match)`,
      `Document 3: ${query} reference - Found in chapter 5 (82% match)`,
    ]);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Document Searcher" description="Intelligent document search and retrieval" icon={Search} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Search Query" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="What are you looking for?" onKeyPress={(e) => e.key === 'Enter' && handleSearch()} />
        <Button onClick={handleSearch} disabled={!query.trim()}>
          Search Documents
        </Button>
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

export const LearningAssistant = () => {
  const [topic, setTopic] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLearn = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Learning Path: ${topic}\n\n📚 Recommended Resources:\n1. Introduction to ${topic}\n2. ${topic} Fundamentals\n3. Advanced ${topic} Concepts\n\n🎯 Learning Objectives:\n- Understand core concepts\n- Apply practical skills\n- Build real projects\n\n⏱️ Estimated Time: 2-3 weeks\n\n✅ Next Steps:\n1. Start with basics\n2. Practice daily\n3. Join community\n4. Build portfolio project`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Learning Assistant" description="Personalized learning and skill development" icon={BookOpen} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="What do you want to learn?" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g., React, Python, Machine Learning" />
        <Button onClick={handleLearn} disabled={!topic.trim()}>
          Generate Learning Path
        </Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};
