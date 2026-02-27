import Student from './Student';

const Dashboard = ({ studentsList }) => {
  return (
    <div style={{ padding: '20px', direction: 'rtl' }}>
      <h3>רשימת סטודנטים</h3>
      <table border="1" style={{ width: '100%', textAlign: 'right', borderCollapse: 'collapse',backgroundColor:'white',color:'black'
               }}>
        <thead style={{ backgroundColor: '#75c7f3' }}>
          <tr>
            <th>ID</th>
            <th>שם</th>
            <th>גיל</th>
            <th>קורס</th>
          </tr>
        </thead>
        <tbody>
          {studentsList.map(s => (
            <Student key={s.id} student={s} />
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default Dashboard;