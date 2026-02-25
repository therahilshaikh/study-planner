import { createContext, useState, useContext } from 'react';

const StudyContext = createContext();

export function StudyProvider({ children }) {
  // Hardcoded initial data
  const [sessions, setSessions] = useState([
    { id: 1, subject: 'Mathematics', topic: 'Linear Algebra', date: '2026-02-20', durationHours: 2, isCompleted: true },
    { id: 2, subject: 'Computer Science', topic: 'React Context API', date: '2026-02-22', durationHours: 3, isCompleted: true },
    { id: 3, subject: 'Physics', topic: 'Thermodynamics', date: '2026-02-24', durationHours: 1.5, isCompleted: true },
    { id: 4, subject: 'Mathematics', topic: 'Calculus III', date: '2026-02-26', durationHours: 2, isCompleted: false },
    { id: 5, subject: 'Computer Science', topic: 'Tailwind CSS', date: '2026-02-28', durationHours: 2, isCompleted: false },
  ]);

  const addSession = (newSession) => {
    setSessions([...sessions, { ...newSession, id: Date.now(), isCompleted: false }]);
  };

  const toggleComplete = (id) => {
    setSessions(sessions.map(session => 
      session.id === id ? { ...session, isCompleted: !session.isCompleted } : session
    ));
  };

  const deleteSession = (id) => {
    setSessions(sessions.filter(session => session.id !== id));
  };

  return (
    <StudyContext.Provider value={{ sessions, addSession, toggleComplete, deleteSession }}>
      {children}
    </StudyContext.Provider>
  );
}

export const useStudy = () => useContext(StudyContext);