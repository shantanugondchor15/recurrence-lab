import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  // Theme state: dark by default
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('recurrencelab_theme');
    return saved || 'dark';
  });

  // Bookmarked formula IDs
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem('recurrencelab_bookmarks');
      return saved ? JSON.parse(saved) : ['fib-recurrence', 'hanoi-recurrence', 'catalan-closed'];
    } catch {
      return ['fib-recurrence', 'hanoi-recurrence', 'catalan-closed'];
    }
  });

  // User learning history and quiz stats
  const [stats, setStats] = useState(() => {
    try {
      const saved = localStorage.getItem('recurrencelab_stats');
      return saved ? JSON.parse(saved) : {
        visitedModules: ['/dashboard'],
        quizzesAttempted: 0,
        quizzesCorrect: 0,
        recentTools: []
      };
    } catch {
      return {
        visitedModules: ['/dashboard'],
        quizzesAttempted: 0,
        quizzesCorrect: 0,
        recentTools: []
      };
    }
  });

  useEffect(() => {
    localStorage.setItem('recurrencelab_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('recurrencelab_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('recurrencelab_stats', JSON.stringify(stats));
  }, [stats]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleBookmark = (id) => {
    setBookmarks(prev => 
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    );
  };

  const recordModuleVisit = (path, name) => {
    setStats(prev => {
      const visited = prev.visitedModules.includes(path) 
        ? prev.visitedModules 
        : [...prev.visitedModules, path];
      
      const filteredTools = prev.recentTools.filter(t => t.path !== path);
      const recent = [{ path, name, timestamp: Date.now() }, ...filteredTools].slice(0, 5);

      return {
        ...prev,
        visitedModules: visited,
        recentTools: recent
      };
    });
  };

  const recordQuizAnswer = (isCorrect) => {
    setStats(prev => ({
      ...prev,
      quizzesAttempted: prev.quizzesAttempted + 1,
      quizzesCorrect: isCorrect ? prev.quizzesCorrect + 1 : prev.quizzesCorrect
    }));
  };

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      bookmarks,
      toggleBookmark,
      stats,
      recordModuleVisit,
      recordQuizAnswer
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
