import { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext(null);

const STORAGE_KEY = 'cn-master-state';

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        attempted: new Set(parsed.attempted || []),
        correct: new Set(parsed.correct || []),
        wrong: new Set(parsed.wrong || []),
        bookmarked: new Set(parsed.bookmarked || []),
        topicStats: parsed.topicStats || {},
        sessionHistory: parsed.sessionHistory || [],
      };
    }
  } catch (e) {
    console.error('Error loading state:', e);
  }
  return getInitialState();
}

function getInitialState() {
  return {
    attempted: new Set(),
    correct: new Set(),
    wrong: new Set(),
    bookmarked: new Set(),
    topicStats: {},
    sessionHistory: [],
  };
}

function saveState(state) {
  try {
    const serializable = {
      attempted: [...state.attempted],
      correct: [...state.correct],
      wrong: [...state.wrong],
      bookmarked: [...state.bookmarked],
      topicStats: state.topicStats,
      sessionHistory: state.sessionHistory,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
  } catch (e) {
    console.error('Error saving state:', e);
  }
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ANSWER_QUESTION': {
      const { questionId, isCorrect, topic } = action.payload;
      const newAttempted = new Set(state.attempted);
      const newCorrect = new Set(state.correct);
      const newWrong = new Set(state.wrong);
      
      newAttempted.add(questionId);
      
      if (isCorrect) {
        newCorrect.add(questionId);
        newWrong.delete(questionId);
      } else {
        newWrong.add(questionId);
        newCorrect.delete(questionId);
      }

      const newTopicStats = { ...state.topicStats };
      if (!newTopicStats[topic]) {
        newTopicStats[topic] = { attempted: 0, correct: 0, wrong: 0 };
      }
      
      const wasAttempted = state.attempted.has(questionId);
      const wasCorrect = state.correct.has(questionId);
      const wasWrong = state.wrong.has(questionId);

      if (!wasAttempted) {
        newTopicStats[topic] = {
          ...newTopicStats[topic],
          attempted: newTopicStats[topic].attempted + 1,
          correct: newTopicStats[topic].correct + (isCorrect ? 1 : 0),
          wrong: newTopicStats[topic].wrong + (isCorrect ? 0 : 1),
        };
      } else {
        if (wasCorrect && !isCorrect) {
          newTopicStats[topic] = {
            ...newTopicStats[topic],
            correct: newTopicStats[topic].correct - 1,
            wrong: newTopicStats[topic].wrong + 1,
          };
        } else if (wasWrong && isCorrect) {
          newTopicStats[topic] = {
            ...newTopicStats[topic],
            correct: newTopicStats[topic].correct + 1,
            wrong: newTopicStats[topic].wrong - 1,
          };
        }
      }

      return {
        ...state,
        attempted: newAttempted,
        correct: newCorrect,
        wrong: newWrong,
        topicStats: newTopicStats,
      };
    }

    case 'TOGGLE_BOOKMARK': {
      const newBookmarked = new Set(state.bookmarked);
      if (newBookmarked.has(action.payload)) {
        newBookmarked.delete(action.payload);
      } else {
        newBookmarked.add(action.payload);
      }
      return { ...state, bookmarked: newBookmarked };
    }

    case 'ADD_SESSION': {
      const newHistory = [action.payload, ...state.sessionHistory].slice(0, 20);
      return { ...state, sessionHistory: newHistory };
    }

    case 'CLEAR_WRONG': {
      return { ...state, wrong: new Set() };
    }

    case 'RESET_PROGRESS': {
      return getInitialState();
    }

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, null, loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export default AppContext;
