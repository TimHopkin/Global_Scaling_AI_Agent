import React, { useState, useEffect } from 'react';
import { Country, WorkflowPhase, Task } from '../../types';
import { 
  Play, 
  Pause, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Bot, 
  User, 
  ChevronDown, 
  ChevronRight,
  Target,
  TrendingUp
} from 'lucide-react';

interface AIWorkflowProps {
  country: Country;
  onClose: () => void;
}

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'blocked':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusStyle(status)}`}>
      {status.replace('_', ' ').toUpperCase()}
    </span>
  );
};

const TaskCard: React.FC<{ 
  task: Task; 
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void;
  isRunning: boolean;
}> = ({ task, onUpdateTask, isRunning }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (isRunning && task.status === 'in_progress' && task.assignedTo === 'ai') {
      setIsProcessing(true);
      const timer = setTimeout(() => {
        onUpdateTask(task.id, { 
          status: 'completed',
          completedAt: new Date().toISOString()
        });
        setIsProcessing(false);
      }, Math.random() * 3000 + 2000); // Random delay between 2-5 seconds

      return () => clearTimeout(timer);
    }
  }, [isRunning, task.status, task.assignedTo, task.id, onUpdateTask]);

  const handleStartTask = () => {
    if (task.assignedTo === 'ai') {
      onUpdateTask(task.id, { status: 'in_progress' });
    } else {
      onUpdateTask(task.id, { status: 'blocked' });
    }
  };

  return (
    <div className={`border rounded-lg p-4 transition-all ${
      task.status === 'completed' ? 'bg-green-50 border-green-200' :
      task.status === 'in_progress' ? 'bg-blue-50 border-blue-200' :
      task.status === 'blocked' ? 'bg-red-50 border-red-200' :
      'bg-white border-gray-200'
    }`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-2">
          {task.assignedTo === 'ai' ? (
            <Bot className="w-4 h-4 text-blue-500" />
          ) : (
            <User className="w-4 h-4 text-gray-500" />
          )}
          <h4 className="font-medium text-gray-900">{task.title}</h4>
        </div>
        <div className="flex items-center space-x-2">
          <StatusBadge status={task.status} />
          {task.status === 'pending' && (
            <button
              onClick={handleStartTask}
              className="p-1 hover:bg-gray-100 rounded"
              disabled={isProcessing}
            >
              <Play className="w-4 h-4 text-green-500" />
            </button>
          )}
          {isProcessing && (
            <div className="animate-spin">
              <Clock className="w-4 h-4 text-blue-500" />
            </div>
          )}
        </div>
      </div>
      
      <p className="text-sm text-gray-600 mb-3">{task.description}</p>
      
      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center space-x-3">
          <span>Priority: {task.priority}</span>
          {task.estimatedDuration && (
            <span>Duration: {task.estimatedDuration}</span>
          )}
        </div>
        {task.completedAt && (
          <span>Completed: {new Date(task.completedAt).toLocaleString()}</span>
        )}
      </div>
    </div>
  );
};

const PhaseSection: React.FC<{ 
  phase: WorkflowPhase; 
  onUpdateTask: (taskId: string, updates: Partial<Task>) => void;
  isRunning: boolean;
}> = ({ phase, onUpdateTask, isRunning }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  
  const completedTasks = phase.tasks.filter(task => task.status === 'completed').length;
  const totalTasks = phase.tasks.length;
  const progressPercentage = (completedTasks / totalTasks) * 100;

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <div 
        className="p-4 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {isExpanded ? (
              <ChevronDown className="w-5 h-5 text-gray-500" />
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-500" />
            )}
            <h3 className="text-lg font-semibold text-gray-900">{phase.name}</h3>
            <StatusBadge status={phase.status} />
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">{completedTasks}/{totalTasks} tasks</p>
            <p className="text-xs text-gray-500">{phase.estimatedDuration}</p>
          </div>
        </div>
        
        <div className="mt-3">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300" 
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>
      
      {isExpanded && (
        <div className="p-4 space-y-3">
          {phase.tasks.map(task => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onUpdateTask={onUpdateTask}
              isRunning={isRunning}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const AIWorkflow: React.FC<AIWorkflowProps> = ({ country, onClose }) => {
  const [workflowPhases, setWorkflowPhases] = useState<WorkflowPhase[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [overallProgress, setOverallProgress] = useState(0);

  useEffect(() => {
    // Load workflow template and customize for country
    import('../../data/workflowTemplates.json').then(data => {
      setWorkflowPhases(data.expansionWorkflow.phases as WorkflowPhase[]);
    });
  }, []);

  useEffect(() => {
    const totalTasks = workflowPhases.reduce((sum, phase) => sum + phase.tasks.length, 0);
    const completedTasks = workflowPhases.reduce((sum, phase) => 
      sum + phase.tasks.filter(task => task.status === 'completed').length, 0
    );
    setOverallProgress(totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0);
  }, [workflowPhases]);

  const handleUpdateTask = (taskId: string, updates: Partial<Task>) => {
    setWorkflowPhases(phases => 
      phases.map(phase => ({
        ...phase,
        tasks: phase.tasks.map(task => 
          task.id === taskId ? { ...task, ...updates } : task
        )
      }))
    );
  };

  const handleStartWorkflow = () => {
    setIsRunning(true);
    // Start the first pending task in the first phase
    const firstPhase = workflowPhases[0];
    if (firstPhase) {
      const firstPendingTask = firstPhase.tasks.find(task => task.status === 'pending');
      if (firstPendingTask && firstPendingTask.assignedTo === 'ai') {
        handleUpdateTask(firstPendingTask.id, { status: 'in_progress' });
      }
    }
  };

  const handlePauseWorkflow = () => {
    setIsRunning(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[1000]">
      <div className="bg-white rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Expansion Plan: {country.name}
              </h2>
              <p className="text-gray-600 mt-1">AI-powered workflow to reach Active status</p>
            </div>
            <div className="flex items-center space-x-4">
              {!isRunning ? (
                <button
                  onClick={handleStartWorkflow}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Play className="w-4 h-4" />
                  <span>Start AI Agents</span>
                </button>
              ) : (
                <button
                  onClick={handlePauseWorkflow}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <Pause className="w-4 h-4" />
                  <span>Pause</span>
                </button>
              )}
              <button 
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>

          {/* Overall Progress */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Target className="w-5 h-5 text-primary-600" />
                <span className="font-medium text-gray-900">Overall Progress to Active Status</span>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-lg font-bold text-primary-600">
                  {Math.round(overallProgress)}%
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-primary-500 to-green-500 h-3 rounded-full transition-all duration-500" 
                style={{ width: `${overallProgress}%` }}
              />
            </div>
            {overallProgress === 100 && (
              <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-green-800">
                    🎉 Congratulations! {country.name} expansion is now ACTIVE and ready for recruitment!
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 space-y-6">
          {workflowPhases.map((phase, index) => (
            <PhaseSection 
              key={phase.id} 
              phase={phase} 
              onUpdateTask={handleUpdateTask}
              isRunning={isRunning}
            />
          ))}
        </div>
      </div>
    </div>
  );
};