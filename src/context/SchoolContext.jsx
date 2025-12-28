 import React, { createContext, useState } from 'react';

export const SchoolContext = createContext();

export const SchoolProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Mathematics', instructor: 'Dr. Smith', enrolled: false, syllabus: [{ name: 'Algebra', completed: false }, { name: 'Geometry', completed: false }] },
    { id: 2, name: 'Physics', instructor: 'Prof. Jones', enrolled: false, syllabus: [{ name: 'Mechanics', completed: false }] },
  ]);

  const login = (role) => setUser({ role });
  const logout = () => setUser(null);

  const enrollStudent = (id) => {
    setSubjects(prev => prev.map(s => s.id === id ? { ...s, enrolled: true } : s));
  };

  // TEACHER POWER: Toggle completion
  const toggleTopic = (subjectId, topicIndex) => {
    setSubjects(prev => prev.map(s => {
      if (s.id === subjectId) {
        const newSyllabus = s.syllabus.map((t, i) => i === topicIndex ? { ...t, completed: !t.completed } : t);
        return { ...s, syllabus: newSyllabus };
      }
      return s;
    }));
  };

  // ADMIN POWER: Add a new topic to an existing subject
  const addTopic = (subjectId, topicName) => {
    setSubjects(prev => prev.map(s => {
      if (s.id === subjectId) {
        return { ...s, syllabus: [...s.syllabus, { name: topicName, completed: false }] };
      }
      return s;
    }));
  };

  // ADMIN POWER: Add a whole new subject
  const addSubject = (name, instructor) => {
    setSubjects(prev => [
      ...prev,
      { id: prev.length + 1, name, instructor, enrolled: false, syllabus: [] }
    ]);
  };

  return (
    <SchoolContext.Provider value={{ subjects, enrollStudent, toggleTopic, addTopic, addSubject, user, login, logout }}>
      {children}
    </SchoolContext.Provider>
  );
};