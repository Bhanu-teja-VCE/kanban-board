/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, X, GripVertical, ChevronRight, ChevronLeft } from 'lucide-react';

type Status = 'todo' | 'in-progress' | 'shipped';

interface Task {
  id: string;
  title: string;
  description: string;
  tag?: string;
  status: Status;
}

const COLUMNS: { id: Status; title: string; color: string }[] = [
  { id: 'todo', title: 'To Do', color: 'text-cyan-400' },
  { id: 'in-progress', title: 'In Progress', color: 'text-purple-400' },
  { id: 'shipped', title: 'Shipped', color: 'text-emerald-400' },
];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeColumn, setActiveColumn] = useState<Status>('todo');

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('solarsis-tasks');
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse tasks', e);
      }
    } else {
      // Default tasks to show off the UI
      setTasks([
        { id: '1', title: 'Onboard new client', description: 'Send welcome packet to Acme Corp.', tag: 'Lead', status: 'todo' },
        { id: '2', title: 'Setup Automation', description: 'Zapier integration for lead forms.', tag: 'Automation', status: 'in-progress' },
        { id: '3', title: 'Deploy Landing Page', description: 'Push the new marketing site live.', tag: 'Dev', status: 'shipped' },
      ]);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever tasks change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('solarsis-tasks', JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const addTask = (task: Omit<Task, 'id' | 'status'>) => {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      status: activeColumn,
    };
    setTasks((prev) => [...prev, newTask]);
    setIsAddModalOpen(false);
  };

  const moveTask = (id: string, newStatus: Status) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status: newStatus } : task))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('taskId', id);
    // Optional: make the dragged item look slightly transparent
    setTimeout(() => {
      (e.target as HTMLElement).style.opacity = '0.5';
    }, 0);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    (e.target as HTMLElement).style.opacity = '1';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Necessary to allow dropping
  };

  const handleDrop = (e: React.DragEvent, status: Status) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('taskId');
    if (id) {
      moveTask(id, status);
    }
  };

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Background ambient glow */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-900/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-900/20 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 h-screen flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                <div className="w-3 h-3 bg-white rounded-full" />
              </span>
              Solarsis Agency
            </h1>
            <p className="text-gray-400 mt-1 text-sm font-medium tracking-wide">INTERNAL OPERATIONS DASHBOARD</p>
          </div>
          <button
            onClick={() => {
              setActiveColumn('todo');
              setIsAddModalOpen(true);
            }}
            className="flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/50 rounded-xl text-sm font-medium transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
          >
            <Plus className="w-4 h-4" />
            New Task
          </button>
        </header>

        {/* Board */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-hidden pb-8">
          {COLUMNS.map((col) => (
            <div
              key={col.id}
              className="flex flex-col h-full bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden backdrop-blur-xl"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col.id)}
            >
              {/* Column Header */}
              <div className="p-5 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
                <h2 className={`font-semibold tracking-wide flex items-center gap-2 ${col.color}`}>
                  <div className={`w-2 h-2 rounded-full bg-current shadow-[0_0_8px_currentColor]`} />
                  {col.title}
                </h2>
                <span className="text-xs font-medium text-gray-500 bg-black/40 px-2 py-1 rounded-md">
                  {tasks.filter((t) => t.status === col.id).length}
                </span>
              </div>

              {/* Column Body */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                <AnimatePresence>
                  {tasks
                    .filter((t) => t.status === col.id)
                    .map((task) => (
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        key={task.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e as any, task.id)}
                        onDragEnd={handleDragEnd as any}
                        className="group relative bg-white/5 border border-white/10 rounded-xl p-4 cursor-grab active:cursor-grabbing hover:border-purple-500/40 hover:bg-white/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]"
                      >
                        <div className="flex justify-between items-start mb-2 gap-2">
                          {task.tag && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-white/10 text-gray-300">
                              {task.tag}
                            </span>
                          )}
                          <button
                            onClick={() => deleteTask(task.id)}
                            className="text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity ml-auto"
                            title="Delete task"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <h3 className="text-sm font-semibold text-gray-100 mb-1 leading-tight">{task.title}</h3>
                        <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{task.description}</p>
                        
                        {/* Mobile/Fallback Move Buttons */}
                        <div className="mt-4 flex items-center justify-between md:hidden opacity-50">
                          <button 
                            onClick={() => moveTask(task.id, getPrevStatus(task.status))}
                            disabled={task.status === 'todo'}
                            className="p-1 hover:bg-white/10 rounded disabled:opacity-30"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <GripVertical className="w-4 h-4 text-gray-600" />
                          <button 
                            onClick={() => moveTask(task.id, getNextStatus(task.status))}
                            disabled={task.status === 'shipped'}
                            className="p-1 hover:bg-white/10 rounded disabled:opacity-30"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                </AnimatePresence>
                
                {/* Empty State Drop Zone */}
                {tasks.filter((t) => t.status === col.id).length === 0 && (
                  <div className="h-24 border-2 border-dashed border-white/10 rounded-xl flex items-center justify-center text-sm text-gray-500 font-medium">
                    Drop tasks here
                  </div>
                )}
              </div>
              
              {/* Add Task Quick Button */}
              <div className="p-3 border-t border-white/5">
                <button
                  onClick={() => {
                    setActiveColumn(col.id);
                    setIsAddModalOpen(true);
                  }}
                  className="w-full py-2 flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                  <Plus className="w-4 h-4" /> Add Task
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Task Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-[#111] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-white">New Task</h2>
                  <button
                    onClick={() => setIsAddModalOpen(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    addTask({
                      title: formData.get('title') as string,
                      description: formData.get('description') as string,
                      tag: formData.get('tag') as string,
                    });
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label htmlFor="title" className="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Title</label>
                    <input
                      autoFocus
                      required
                      type="text"
                      id="title"
                      name="title"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                      placeholder="e.g., Finalize Q3 Report"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="description" className="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Description</label>
                    <textarea
                      required
                      id="description"
                      name="description"
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all resize-none"
                      placeholder="Brief details about the task..."
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="tag" className="block text-xs font-medium text-gray-400 mb-1 uppercase tracking-wider">Tag (Optional)</label>
                    <input
                      type="text"
                      id="tag"
                      name="tag"
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                      placeholder="e.g., Lead, Dev, Design"
                    />
                  </div>
                  
                  <div className="pt-4 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsAddModalOpen(false)}
                      className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white text-sm font-medium rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all"
                    >
                      Create Task
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Helpers for mobile move buttons
function getPrevStatus(status: Status): Status {
  if (status === 'shipped') return 'in-progress';
  if (status === 'in-progress') return 'todo';
  return 'todo';
}

function getNextStatus(status: Status): Status {
  if (status === 'todo') return 'in-progress';
  if (status === 'in-progress') return 'shipped';
  return 'shipped';
}
