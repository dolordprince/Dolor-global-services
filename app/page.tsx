'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [preview, setPreview] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setPreview(prompt);
    setIsProcessing(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <motion.div
        className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-20"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="text-center mb-12">
          <motion.div
            className="text-6xl sm:text-7xl font-bold mb-4 animate-glow"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            ✨
          </motion.div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4 tracking-tight">
            Dolor Global Services
          </h1>
          <p className="text-xl text-blue-200 font-light max-w-2xl mx-auto">
            Advanced AI Interface for Global Services
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="w-full max-w-2xl mb-8"
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-slate-900 rounded-2xl p-8 border border-blue-500/20 hover:border-blue-500/50 transition duration-300">
              <label className="block text-sm font-semibold text-blue-300 mb-4">
                Enter your prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe what you need..."
                className="w-full h-24 bg-slate-800/50 text-white placeholder-slate-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none border border-slate-700/50 hover:border-blue-500/30 transition duration-300"
              />
            </div>
          </div>
        </motion.div>

        <motion.button
          variants={itemVariants}
          onClick={handleGenerate}
          disabled={isProcessing || !prompt.trim()}
          className="relative group mb-12"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-xl hover:shadow-2xl transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
            {isProcessing ? (
              <>
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  ⚡
                </motion.span>
                Processing...
              </>
            ) : (
              <>
                <span>Generate</span>
                <span className="text-lg">→</span>
              </>
            )}
          </div>
        </motion.button>

        {preview && (
          <motion.div
            variants={itemVariants}
            className="w-full max-w-2xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-slate-900 rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-500/50 transition duration-300">
                <h2 className="text-lg font-bold text-cyan-300 mb-4 flex items-center gap-2">
                  <span className="text-xl animate-float">✨</span>
                  Preview Result
                </h2>
                <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 min-h-24">
                  <p className="text-blue-100 leading-relaxed whitespace-pre-wrap break-words">
                    {preview}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div
          variants={itemVariants}
          className="mt-16 flex gap-8 justify-center flex-wrap"
        >
          {['Fast', 'Secure', 'Global'].map((feature, index) => (
            <motion.div
              key={feature}
              className="flex flex-col items-center gap-2"
              whileHover={{ scale: 1.1 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="text-3xl">
                {feature === 'Fast' && '⚡'}
                {feature === 'Secure' && '🔒'}
                {feature === 'Global' && '🌍'}
              </div>
              <span className="text-blue-300 font-semibold">{feature}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </main>
  );
}
