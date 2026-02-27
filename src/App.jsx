import React, { useState } from 'react';
import studentsData from './data/students'; // המערך המקורי מהקובץ
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import AddStudent from './components/AddStudent';

function App() {
  // יצירת State שמתחיל עם הנתונים מהקובץ
  const [students, setStudents] = useState(studentsData);

  // פונקציה להוספת סטודנט חדש למערך
  const addNewStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  return (
    <div className="App">
      <Header />
      <main style={{ minHeight: '80vh', padding: '20px' }}>
        {/* העברת הפונקציה לקומפוננטת הטופס */}
        <AddStudent onAdd={addNewStudent} nextId={students.length + 1} />
        <hr />
        <Dashboard studentsList={students} />
      </main>
      <Footer />
    </div>
  );
}

export default App;