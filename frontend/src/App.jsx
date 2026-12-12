import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/students';

function App() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    department: 'CSE',
    year: 4
  });

  const fetchStudents = async () => {
    try {
      const res = await axios.get(API_URL);
      setStudents(res.data);
    } catch (err) {
      console.error('Error fetching students:', err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
        setEditingId(null);
      } else {
        await axios.post(API_URL, formData);
      }
      setFormData({ fullName: '', studentId: '', department: 'CSE', year: 4 });
      fetchStudents();
    } catch (err) {
      alert('An error occurred: Student ID may already exist.');
    }
  };

  const handleEdit = (student) => {
    setEditingId(student._id);
    setFormData({
      fullName: student.fullName,
      studentId: student.studentId,
      department: student.department,
      year: student.year
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ fullName: '', studentId: '', department: 'CSE', year: 4 });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchStudents();
    } catch (err) {
      console.error('Error deleting student:', err);
    }
  };

  const filteredStudents = students.filter(
    (s) =>
      s.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Student Management System</h1>

      {/* Student Registration & Edit Form */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <h3 style={{ margin: '0 0 10px 0', color: '#1e293b' }}>
          {editingId ? 'Edit Student Details' : 'Register New Student'}
        </h3>
        <div style={styles.grid}>
          <input
            style={styles.input}
            type="text"
            placeholder="Full Name (e.g., Argane Hirpa)"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            required
          />
          <input
            style={styles.input}
            type="text"
            placeholder="Student ID (e.g., BHU/1234/14)"
            value={formData.studentId}
            onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
            required
          />
          <input
            style={styles.input}
            type="text"
            placeholder="Department"
            value={formData.department}
            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
            required
          />
          <input
            style={styles.input}
            type="number"
            placeholder="Year"
            value={formData.year}
            onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
            min="1"
            max="5"
            required
          />
        </div>
        <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
          <button type="submit" style={editingId ? styles.updateBtn : styles.submitBtn}>
            {editingId ? 'Save Changes' : 'Add Student'}
          </button>
          {editingId && (
            <button type="button" onClick={handleCancelEdit} style={styles.cancelBtn}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Search Bar */}
      <div style={styles.searchBar}>
        <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#1e293b' }}>
          Student List ({filteredStudents.length})
        </h2>
        <input
          style={styles.searchInput}
          type="text"
          placeholder="Search by name, ID, or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Students Table */}
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>Full Name</th>
              <th style={styles.th}>Student ID</th>
              <th style={styles.th}>Department</th>
              <th style={styles.th}>Year</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>
                  No students found.
                </td>
              </tr>
            ) : (
              filteredStudents.map((s) => (
                <tr key={s._id} style={styles.tr}>
                  <td style={styles.td}>{s.fullName}</td>
                  <td style={styles.td}>{s.studentId}</td>
                  <td style={styles.td}>{s.department}</td>
                  <td style={styles.td}>Year {s.year}</td>
                  <td style={styles.td}>
                    <button onClick={() => handleEdit(s)} style={styles.editBtn}>
                      Edit
                    </button>
                    <button onClick={() => handleDelete(s._id)} style={styles.deleteBtn}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '850px',
    margin: '30px auto',
    padding: '20px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    backgroundColor: '#f8fafc',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
  },
  title: {
    textAlign: 'center',
    color: '#0f172a',
    marginBottom: '25px',
    fontSize: '1.8rem'
  },
  form: {
    backgroundColor: '#ffffff',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '25px',
    border: '1px solid #e2e8f0'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '12px'
  },
  input: {
    padding: '10px 12px',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    fontSize: '0.95rem'
  },
  submitBtn: {
    padding: '10px 18px',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600'
  },
  updateBtn: {
    padding: '10px 18px',
    backgroundColor: '#16a34a',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600'
  },
  cancelBtn: {
    padding: '10px 18px',
    backgroundColor: '#64748b',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  searchBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px',
    marginBottom: '15px'
  },
  searchInput: {
    padding: '8px 14px',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    width: '260px',
    fontSize: '0.95rem'
  },
  tableWrapper: {
    overflowX: 'auto',
    backgroundColor: '#ffffff',
    borderRadius: '10px',
    border: '1px solid #e2e8f0'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left'
  },
  theadRow: {
    backgroundColor: '#1e293b',
    color: '#ffffff'
  },
  th: {
    padding: '12px 15px',
    fontSize: '0.9rem'
  },
  tr: {
    borderBottom: '1px solid #e2e8f0'
  },
  td: {
    padding: '12px 15px',
    color: '#334155',
    fontSize: '0.95rem'
  },
  editBtn: {
    padding: '6px 12px',
    backgroundColor: '#f59e0b',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginRight: '8px',
    fontWeight: '500'
  },
  deleteBtn: {
    padding: '6px 12px',
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '500'
  }
};

export default App;