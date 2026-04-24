import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Mic, Sparkles, Wand2, MicOff, ChevronRight, Laptop, Smartphone, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const Landing = () => {
  const [prompt, setPrompt] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);
  const navigate = useNavigate();
  const recognitionRef = useRef(null);

  // Mouse Parallax Effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const moveX = useTransform(springX, [-500, 500], [-20, 20]);
  const moveY = useTransform(springY, [-500, 500], [-20, 20]);
  
  const bgMoveX = useTransform(springX, [-500, 500], [20, -20]);
  const bgMoveY = useTransform(springY, [-500, 500], [20, -20]);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    mouseX.set(clientX - window.innerWidth / 2);
    mouseY.set(clientY - window.innerHeight / 2);
  };

  // Initialize Web Speech API
  useEffect(() => {
    if (window.SpeechRecognition || window.webkitSpeechRecognition) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setPrompt((prev) => prev + (prev ? ' ' : '') + transcript);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setIsListening(true);
      recognitionRef.current?.start();
    }
  };

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setShowSparkles(true);
    setTimeout(() => {
      navigate('/dashboard', { state: { initialPrompt: prompt } });
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center relative px-6 overflow-hidden mesh-gradient"
      onMouseMove={handleMouseMove}
    >
      {/* Background Decorative Glows */}
      <motion.div 
        className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-primary-600/10 blur-[120px] rounded-full pointer-events-none" 
      />
      <motion.div 
        className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-accent-500/10 blur-[150px] rounded-full pointer-events-none" 
      />

      {/* Floating Interactive Objects (Smaller, Faster, Perimeter placement) */}
      {[
        { top: '10%', left: '10%', width: 'w-16 h-16', delay: 0, duration: 3, rotate: 45, color: 'from-primary-500/20 to-accent-500/20', rounded: 'rounded-full' },
        { top: '70%', left: '15%', width: 'w-12 h-24', delay: 0.5, duration: 4, rotate: -20, color: 'from-secondary-500/20 to-primary-500/20', rounded: 'rounded-[1rem]' },
        { top: '20%', right: '10%', width: 'w-20 h-20', delay: 1, duration: 3.5, rotate: 15, color: 'from-accent-500/20 to-secondary-500/20', rounded: 'rounded-full' },
        { top: '80%', right: '15%', width: 'w-14 h-14', delay: 1.5, duration: 2.5, rotate: -45, color: 'from-primary-500/20 to-secondary-500/20', rounded: 'rounded-xl' },
        { top: '40%', left: '5%', width: 'w-10 h-10', delay: 2, duration: 3, rotate: 90, color: 'from-accent-500/20 to-primary-500/20', rounded: 'rounded-full' },
        { top: '50%', right: '8%', width: 'w-16 h-32', delay: 2.5, duration: 4, rotate: 10, color: 'from-secondary-500/20 to-accent-500/20', rounded: 'rounded-full' }
      ].map((obj, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -30, 0], rotate: [obj.rotate, obj.rotate + 15, obj.rotate] }}
          transition={{ duration: obj.duration, repeat: Infinity, ease: "easeInOut", delay: obj.delay }}
          style={{ x: i % 2 === 0 ? bgMoveX : moveX, y: i % 2 === 0 ? bgMoveY : moveY, top: obj.top, left: obj.left, right: obj.right }}
          className={`absolute ${obj.width} ${obj.rounded} bg-gradient-to-tr ${obj.color} glass border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)] pointer-events-none -z-10`}
        />
      ))}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-5xl text-center z-10"
      >
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary-400 text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>AI-Powered Design System</span>
          </div>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-extrabold mb-8 tracking-tighter leading-[0.9]">
          The future of <br />
          <span className="text-gradient">App Creation.</span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-slate-400 text-xl md:text-2xl mb-14 max-w-3xl mx-auto leading-relaxed font-light">
          Experience the intersection of <span className="text-slate-200">intelligence</span> and <span className="text-slate-200">aesthetics</span>.
          Build production-ready interfaces with a single thought.
        </motion.p>

        <motion.div variants={itemVariants} className="relative max-w-3xl mx-auto group">
          {/* Outer glow for input */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-accent-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-focus-within:opacity-50" />
          
          <Card className="p-1 relative bg-surface/60 backdrop-blur-3xl border-white/10 shadow-2xl overflow-visible">
            <div className="flex flex-col gap-4 p-4">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="What masterpiece shall we craft today?"
                className="w-full min-h-[140px] bg-transparent border-none text-slate-100 placeholder:text-slate-600 outline-none resize-none text-xl leading-relaxed font-light"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleGenerate();
                  }
                }}
              />

              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center gap-4">
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleListening}
                    className={`p-3.5 rounded-2xl transition-all duration-300 ${
                      isListening 
                        ? 'bg-red-500/20 text-red-500 border border-red-500/50 shadow-[0_0_30px_rgba(239,68,68,0.3)]' 
                        : 'bg-white/5 text-slate-400 border border-white/10 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </motion.button>
                  <AnimatePresence>
                    {isListening && (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="flex items-center gap-2"
                      >
                        <div className="flex gap-1">
                          {[1, 2, 3].map((i) => (
                            <motion.div
                              key={i}
                              animate={{ height: [8, 16, 8] }}
                              transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                              className="w-1 bg-red-500 rounded-full"
                            />
                          ))}
                        </div>
                        <span className="text-xs font-bold text-red-500 uppercase tracking-widest">Listening</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Button 
                  variant="gradient" 
                  className="px-10 py-4 rounded-2xl text-lg font-bold shadow-glow hover:shadow-[0_0_40px_rgba(139,92,246,0.5)] transition-all" 
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || showSparkles}
                >
                  <Wand2 className="w-5 h-5 mr-3" />
                  Construct
                </Button>
              </div>
            </div>
            
            <AnimatePresence>
              {showSparkles && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-background/80 backdrop-blur-2xl flex items-center justify-center rounded-2xl z-50"
                >
                  <div className="flex flex-col items-center">
                    <motion.div
                      animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 180, 360]
                      }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className="w-20 h-20 border-4 border-t-primary-500 border-r-secondary-500 border-b-accent-500 border-l-transparent rounded-full mb-6"
                    />
                    <p className="text-2xl font-bold text-white tracking-widest uppercase">Initializing</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </motion.div>

        {/* Categories/Quick Tags */}
        <motion.div variants={itemVariants} className="mt-16 flex flex-wrap justify-center gap-6">
          {[
            { label: 'Web Apps', icon: <Globe className="w-4 h-4" /> },
            { label: 'Mobile UI', icon: <Smartphone className="w-4 h-4" /> },
            { label: 'Desktop Tools', icon: <Laptop className="w-4 h-4" /> }
          ].map((cat) => (
            <button
              key={cat.label}
              className="group flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-slate-400 hover:bg-white/10 hover:text-white transition-all hover:border-primary-500/50"
            >
              <span className="p-1.5 rounded-lg bg-white/5 group-hover:bg-primary-500/20 group-hover:text-primary-400 transition-colors">
                {cat.icon}
              </span>
              <span className="font-medium">{cat.label}</span>
              <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </button>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};
