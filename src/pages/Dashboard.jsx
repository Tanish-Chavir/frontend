import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Play, Code as CodeIcon, Eye, Save, Download, Terminal, Plus, Zap, Sparkles, Layers, Box } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Tabs } from '../components/ui/Tabs';
import { Modal } from '../components/ui/Modal';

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
  const location = useLocation();
  const initialPrompt = location.state?.initialPrompt || '';
  
  const [activeView, setActiveView] = useState('preview');
  const [isLoading, setIsLoading] = useState(true);
  const [prompt, setPrompt] = useState(initialPrompt);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleGenerate = () => {
    if (!prompt) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setPrompt('');
    }, 3000);
  };

  const tabs = [
    { id: 'preview', label: 'Visual Preview', icon: <Eye className="w-4 h-4" /> },
    { id: 'code', label: 'Source Code', icon: <CodeIcon className="w-4 h-4" /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto space-y-8"
    >
      {/* Top Navigation / Breadcrumbs */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-primary-400 uppercase tracking-widest mb-2">
            <Layers className="w-3 h-3" />
            <span>Workspace / Project Alpha</span>
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight">Interface <span className="text-slate-500">Forge</span></h1>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="secondary" onClick={() => setIsModalOpen(true)} className="rounded-xl px-5">
            <Save className="w-4 h-4 mr-2" /> Save Draft
          </Button>
          <Button variant="gradient" className="rounded-xl px-6 shadow-glow">
            <Download className="w-4 h-4 mr-2" /> Deploy Sync
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Control Panel */}
        <motion.div variants={itemVariants} className="lg:col-span-4 space-y-6">
          <Card spotlight={false} className="bg-surface/40 border-white/5">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary-500" />
              Intelligence Input
            </h3>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Refine your component..."
              className="w-full min-h-[120px] bg-white/5 border border-white/10 rounded-xl p-4 text-slate-200 placeholder:text-slate-600 outline-none focus:border-primary-500/50 transition-all resize-none mb-4"
            />
            <Button onClick={handleGenerate} className="w-full py-4 rounded-xl font-bold">
              <Zap className="w-4 h-4 mr-2" /> Re-Forge Component
            </Button>
          </Card>

          <Card spotlight={false} className="bg-surface/20 border-white/5 p-4">
             <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Properties</h3>
             <div className="space-y-3">
                {[
                  { label: 'Framework', value: 'React + Vite' },
                  { label: 'Styling', value: 'Tailwind CSS' },
                  { label: 'Complexity', value: 'Production' }
                ].map(prop => (
                  <div key={prop.label} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-xs text-slate-400">{prop.label}</span>
                    <span className="text-xs font-bold text-slate-200">{prop.value}</span>
                  </div>
                ))}
             </div>
          </Card>
        </motion.div>

        {/* Right Output Panel */}
        <motion.div variants={itemVariants} className="lg:col-span-8">
          <div className="flex flex-col h-full border border-white/5 rounded-3xl overflow-hidden glass-panel shadow-2xl bg-surface/30">
            {/* Window Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-white/5 border-b border-white/5">
              <Tabs tabs={tabs} defaultTab="preview" onChange={setActiveView} />
              <div className="flex items-center gap-6">
                <div className="hidden sm:flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  <Box className="w-3 h-3" />
                  <span>Viewport 1440px</span>
                </div>
                <div className="flex gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                </div>
              </div>
            </div>

            {/* Window Content */}
            <div className="flex-1 min-h-[600px] relative bg-[#020617] overflow-hidden">
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <motion.div 
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center z-10"
                  >
                    <div className="relative">
                       <motion.div 
                         animate={{ rotate: 360 }}
                         transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                         className="w-24 h-24 rounded-full border-b-2 border-primary-500 opacity-20"
                       />
                       <motion.div 
                         animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                         transition={{ duration: 2, repeat: Infinity }}
                         className="absolute inset-0 flex items-center justify-center"
                       >
                         <Zap className="w-8 h-8 text-primary-400" />
                       </motion.div>
                    </div>
                    <h3 className="text-xl font-black text-white mt-8 tracking-tighter uppercase">Assembling Pixels</h3>
                    <div className="w-64 h-1 bg-white/5 rounded-full mt-6 overflow-hidden">
                       <motion.div 
                         initial={{ x: '-100%' }}
                         animate={{ x: '100%' }}
                         transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                         className="w-1/2 h-full bg-gradient-to-r from-transparent via-primary-500 to-transparent"
                       />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key={activeView}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full"
                  >
                    {activeView === 'preview' ? (
                      <div className="h-full w-full flex items-center justify-center p-12 mesh-gradient">
                        <div className="text-center">
                          <h1 className="text-7xl font-black text-white mb-6 tracking-tighter leading-tight">
                            Build <span className="text-gradient">Faster.</span><br />
                            Dream <span className="text-slate-500 underline decoration-primary-500/30">Bigger.</span>
                          </h1>
                          <p className="text-slate-400 max-w-2xl mx-auto mb-12 text-xl font-light">
                            High-fidelity prototypes, generated in the blink of an eye.
                          </p>
                          <div className="flex justify-center gap-6">
                            <Button variant="gradient" className="px-10 py-4 text-lg rounded-2xl">Get Started</Button>
                            <Button variant="secondary" className="px-10 py-4 text-lg rounded-2xl">Documentation</Button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full w-full p-8 overflow-auto font-mono text-sm leading-relaxed text-slate-300 selection:bg-primary-500/30">
                        <div className="flex items-center gap-4 mb-6 p-4 rounded-xl bg-white/5 border border-white/5">
                           <div className="flex gap-1.5">
                              <div className="w-2 h-2 rounded-full bg-red-500/50" />
                              <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                              <div className="w-2 h-2 rounded-full bg-green-500/50" />
                           </div>
                           <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">HeroComponent.jsx</span>
                        </div>
                        <pre>
                          <code dangerouslySetInnerHTML={{ __html: codeSnippet.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br/>').replace(/  /g, '&nbsp;&nbsp;') }} />
                        </pre>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Archive Project">
        <div className="space-y-6">
          <Input label="Project Identifier" placeholder="e.g. project-x-dash" />
          <div className="pt-2 flex justify-end gap-4">
             <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Dismiss</Button>
             <Button variant="primary" onClick={() => setIsModalOpen(false)} className="px-8">Store Project</Button>
          </div>
        </div>
      </Modal>
    </motion.div>
  );
};
