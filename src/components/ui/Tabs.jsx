import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const Tabs = ({ tabs, defaultTab, onChange }) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0].id);

  const handleTabClick = (id) => {
    setActiveTab(id);
    if (onChange) onChange(id);
  };

  return (
    <div className="w-full">
      <div className="flex p-1 space-x-1 glass rounded-lg w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`relative px-4 py-2 text-sm font-medium rounded-md transition-colors outline-none z-10 ${
              activeTab === tab.id ? 'text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 bg-surfaceHover rounded-md -z-10 border border-white/5"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {tab.icon && tab.icon}
              {tab.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
