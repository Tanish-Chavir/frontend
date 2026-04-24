import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Code as CodeIcon, Eye, Save, Download, Terminal, Plus, Zap } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Tabs } from '../components/ui/Tabs';
import { Modal } from '../components/ui/Modal';

// Dummy Code Content
const codeSnippet = `import { Button } from '@/components/ui';

export default function Hero() {
  return (
    <section className="py-20 flex flex-col items-center">
      <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-500 to-cyan-500">
        Build Faster with Nexus AI
      </h1>
      <p className="mt-6 text-slate-400 max-w-2xl text-center">
        Generate production-ready UI components in seconds using our advanced machine learning models.
      </p>
      <div className="mt-10 flex gap-4">
        <Button variant="gradient">Get Started</Button>
        <Button variant="secondary">View Documentation</Button>
      </div>
    </section>
  );
}`;

export const Dashboard = () => {
  const [activeView, setActiveView] = useState('preview');
  const [isLoading, setIsLoading] = useState(true);
  const [prompt, setPrompt] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleGenerate = () => {
    if (!prompt) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setPrompt('');
    }, 2500);
  };

  const tabs = [
    { id: 'preview', label: 'Preview', icon: <Eye className="w-4 h-4" /> },
    { id: 'code', label: 'Code', icon: <CodeIcon className="w-4 h-4" /> },
  ];

  const pageTransition = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.4 }
  };

  return (
    <motion.div {...pageTransition} className="max-w-6xl mx-auto space-y-6">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 mb-2">Workspace</h1>
          <p className="text-slate-400">Generate, preview, and export UI components.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={() => setIsModalOpen(true)}>
            <Save className="w-4 h-4" /> Save
          </Button>
          <Button variant="gradient">
            <Download className="w-4 h-4" /> Export Project
          </Button>
        </div>
      </div>

      {/* Input / Generator Section */}
      <Card className="p-2 md:p-2 pl-4 pr-2 flex flex-col md:flex-row items-center gap-2 bg-surface/80 border-primary-500/20">
        <div className="flex-1 w-full flex items-center gap-3">
          <Terminal className="w-5 h-5 text-primary-400 hidden sm:block" />
          <input 
            type="text" 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the UI component you want to generate..." 
            className="w-full bg-transparent border-none text-slate-200 placeholder:text-slate-500 outline-none text-sm md:text-base py-2"
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
          />
        </div>
        <Button onClick={handleGenerate} className="w-full md:w-auto mt-2 md:mt-0">
          <Play className="w-4 h-4" /> Generate
        </Button>
      </Card>

      {/* Split Pane / Main Workspace Area */}
      <div className="flex flex-col border border-border rounded-xl overflow-hidden glass shadow-lg">
        {/* Workspace Toolbar */}
        <div className="flex items-center justify-between p-3 bg-surface border-b border-border">
          <Tabs tabs={tabs} defaultTab="preview" onChange={setActiveView} />
          <div className="flex gap-2">
             <div className="w-3 h-3 rounded-full bg-slate-700 hover:bg-red-500 transition-colors" />
             <div className="w-3 h-3 rounded-full bg-slate-700 hover:bg-yellow-500 transition-colors" />
             <div className="w-3 h-3 rounded-full bg-slate-700 hover:bg-green-500 transition-colors" />
          </div>
        </div>

        {/* Content Area */}
        <div className="min-h-[500px] relative bg-[#0B1120] overflow-hidden">
          {isLoading ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B1120] z-10">
               <motion.div 
                 animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                 transition={{ repeat: Infinity, duration: 1.5 }}
                 className="w-16 h-16 rounded-full bg-primary-500/20 flex items-center justify-center mb-6 shadow-glow"
               >
                 <Zap className="w-8 h-8 text-primary-400" />
               </motion.div>
               <h3 className="text-lg font-medium text-slate-200">Generating Interface...</h3>
               <p className="text-sm text-slate-500 mt-2">Analyzing prompt and building components</p>
               
               {/* Skeleton Loaders */}
               <div className="w-full max-w-lg mt-10 space-y-4 px-6">
                 <div className="h-8 bg-slate-800/50 rounded-lg animate-pulse w-3/4 mx-auto" />
                 <div className="h-4 bg-slate-800/50 rounded-md animate-pulse w-full" />
                 <div className="h-4 bg-slate-800/50 rounded-md animate-pulse w-5/6 mx-auto" />
                 <div className="flex justify-center gap-4 mt-6">
                   <div className="h-10 w-32 bg-slate-800/50 rounded-lg animate-pulse" />
                   <div className="h-10 w-32 bg-slate-800/50 rounded-lg animate-pulse" />
                 </div>
               </div>
            </div>
          ) : (
            <motion.div 
              key={activeView}
              initial={{ opacity: 0, x: activeView === 'preview' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {activeView === 'preview' ? (
                <div className="h-full w-full flex items-center justify-center p-8">
                  {/* The Simulated Generated UI */}
                  <div className="text-center">
                    <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-500 mb-6">
                      Build Faster with Nexus AI
                    </h1>
                    <p className="text-slate-400 max-w-xl mx-auto mb-10 text-lg">
                      Generate production-ready UI components in seconds using our advanced machine learning models.
                    </p>
                    <div className="flex justify-center gap-4">
                      <Button variant="gradient" className="px-8 py-3 text-base">Get Started</Button>
                      <Button variant="secondary" className="px-8 py-3 text-base">View Documentation</Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full w-full p-4 md:p-6 overflow-auto">
                  <pre className="text-sm font-mono text-slate-300">
                    <code dangerouslySetInnerHTML={{ __html: codeSnippet.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br/>').replace(/  /g, '&nbsp;&nbsp;') }} />
                  </pre>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* Save Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Save Component">
        <div className="space-y-4">
          <Input label="Component Name" placeholder="e.g. Hero Section" />
          <div className="space-y-2">
             <label className="block text-sm font-medium text-slate-300">Category</label>
             <select className="w-full bg-surface/50 border border-border rounded-lg px-4 py-2.5 text-slate-100 outline-none focus:border-primary-500/50">
               <option value="hero">Hero Sections</option>
               <option value="nav">Navigations</option>
               <option value="cards">Cards</option>
             </select>
          </div>
          <div className="pt-4 flex justify-end gap-3">
             <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
             <Button variant="primary" onClick={() => setIsModalOpen(false)}>Save Component</Button>
          </div>
        </div>
      </Modal>

    </motion.div>
  );
};
