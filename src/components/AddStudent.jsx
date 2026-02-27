import React, { useState } from 'react';

const AddStudent = ({ onAdd, nextId }) => {
  // יצירת משתנים שישמרו את מה שהמשתמש מקליד
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // מונע מהדף להתרענן
    
    if (!name || !age || !course) {
      alert("חובה למלא את כל השדות!");
      return;
    }

    // יצירת אובייקט הסטודנט החדש
    const newStudent = {
      id: nextId,
      name: name,
      age: parseInt(age),
      course: course
    };

    onAdd(newStudent); // "שליחת" הסטודנט ל-App.jsx

    // ניקוי השדות בטופס
    setName(''); setAge(''); setCourse('');
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', marginBottom: '20px', direction: 'rtl' }}>
      <h3>הוספת סטודנט חדש (בונוס)</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px' }}>
        <input type="text" placeholder="שם" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="number" placeholder="גיל" value={age} onChange={(e) => setAge(e.target.value)} />
        <input type="text" placeholder="קורס" value={course} onChange={(e) => setCourse(e.target.value)} />
        <button type="submit">הוסף סטודנט</button>
      </form>
    </div>
  );
};

export default AddStudent;