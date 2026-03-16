import React, { useState, useEffect } from 'react';
//import mockData from './mockdata/student.json';

interface Student {
    id: number;
    name: string;
    email: string;
    grade: string;
}

const StudentCRUD: React.FC = () => {
    const [students, setStudents] = useState<Student[]>([]);
    const [formData, setFormData] = useState<Omit<Student, 'id'>>({
        name: '',
        email: '',
        grade: '',
    });
    const [editingId, setEditingId] = useState<number | null>(null);

    // Read - Fetch all students
    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await fetch('/api/students');
            const data = await response.json();
           // const data: Student[] = mockData;
            setStudents(data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    // Create - Add new student
    const handleCreate = async () => {
        if (!formData.name || !formData.email || !formData.grade) {
            alert('Please fill in all fields');
            return;
        }

        try {
            const response = await fetch('/api/students', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            
            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }
            
            const newStudent = await response.json();
            console.log('New student created:', newStudent);
           // setStudents([...students, newStudent]);
            setStudents(newStudent);
            setFormData({ name: '', email: '', grade: '' });
        } catch (error) {
            console.error('Error creating student:', error);
            alert('Failed to create student. Check console for details.');
        }
    };

    // Update - Edit existing student
    const handleUpdate = async (id: number) => {
        try {
            const response = await fetch(`/api/students/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const updatedStudent = await response.json();
            setStudents(students.map(s => s.id === id ? updatedStudent : s));
            setFormData({ name: '', email: '', grade: '' });
            setEditingId(null);
        } catch (error) {
            console.error('Error updating student:', error);
        }
    };

    // Delete - Remove student
    const handleDelete = async (id: number) => {
        try {
            await fetch(`/api/students/${id}`, { method: 'DELETE' });
            setStudents(students.filter(s => s.id !== id));
        } catch (error) {
            console.error('Error deleting student:', error);
        }
    };

    const handleEdit = (student: Student) => {
        setFormData({ name: student.name, email: student.email, grade: student.grade });
        setEditingId(student.id);
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Student Management</h1>
            
            <div style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
                <input
                    type="text"
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                <input
                    type="text"
                    placeholder="Grade"
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                />
                <button onClick={() => (editingId ? handleUpdate(editingId) : handleCreate())}>
                    {editingId ? 'Update' : 'Add'} Student
                </button>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ backgroundColor: '#f0f0f0' }}>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Name</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Email</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Grade</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map(student => (
                        <tr key={student.id}>
                            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{student.name}</td>
                            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{student.email}</td>
                            <td style={{ border: '1px solid #ddd', padding: '8px' }}>{student.grade}</td>
                            <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                                <button onClick={() => handleEdit(student)}>Edit</button>
                                <button onClick={() => handleDelete(student.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StudentCRUD;