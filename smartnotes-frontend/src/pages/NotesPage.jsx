import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import NoteCard from '../components/NoteCard';
import NoteEditor from '../components/NoteEditor';
import { Link } from "react-router-dom";

export default function NotesPage() {
  const [notes,    setNotes]    = useState([]);
  const [selected, setSelected] = useState(null);
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();

  const loadNotes = useCallback(async () => {
    try {
      const res = await axiosClient.get('/notes');
      setNotes(res.data);
    } catch { navigate('/login'); }
  }, [navigate]);

  useEffect(() => { loadNotes(); }, [loadNotes]);

  // Poll selected note every 3s until AI fields appear
  useEffect(() => {
    if (!selected || (selected.aiSummary && selected.aiFollowUp)) return;

    const interval = setInterval(async () => {
      const res = await axiosClient.get(`/notes/${selected.id}`);
      if (res.data.aiSummary) {
        setSelected(res.data);
        setNotes(prev => prev.map(n => n.id === res.data.id ? res.data : n));
        clearInterval(interval);
      }
    }, 3000);

    return () => clearInterval(interval);   // cleanup on unmount
  }, [selected]);

  const handleCreate = async (data) => {
    const res = await axiosClient.post('/notes', data);
    setNotes(prev => [res.data, ...prev]);
    setSelected(res.data);
    setCreating(false);
  };

  const handleUpdate = async (id, data) => {
    const res = await axiosClient.put(`/notes/${id}`, data);
    setNotes(prev => prev.map(n => n.id === id ? res.data : n));
    setSelected(res.data);
  };

  const handleDelete = async (id) => {
    await axiosClient.delete(`/notes/${id}`);
    setNotes(prev => prev.filter(n => n.id !== id));
    setSelected(null);
  };

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={styles.layout}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <span style={{fontWeight:700, fontSize:'18px'}}>📝 SmartNotes</span>
          <div style={{display:'flex', gap:'12px', alignItems:'center'}}>
            <Link to="/todos" style={{fontSize:'13px', color:'#6b7280', textDecoration:'none'}}> Todos → </Link>
            <button onClick={logout} style={styles.logoutBtn}>Logout</button>
          </div>
        </div>
        <button onClick={() => setCreating(true)} style={styles.newBtn}>+ New Note</button>
        {notes.map(note => (
          <NoteCard
            key={note.id}
            note={note}
            active={selected?.id === note.id}
            onClick={() => { setSelected(note); setCreating(false); }}
          />
        ))}
      </div>

      {/* Main area */}
      <div style={styles.main}>
        {creating && (
          <NoteEditor onSave={handleCreate} onCancel={() => setCreating(false)} />
        )}
        {!creating && selected && (
          <NoteEditor
            note={selected}
            onSave={data => handleUpdate(selected.id, data)}
            onDelete={() => handleDelete(selected.id)}
          />
        )}
        {!creating && !selected && (
          <div style={styles.empty}>
            <p style={{fontSize:'48px'}}>🧠</p>
            <p>Select a note or create a new one</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Change this in your styles object at the bottom of NotesPage.jsx

const styles = {
  layout:  { 
    display: 'flex', 
    height: '100vh', 
    fontFamily: 'system-ui, sans-serif',
    background: 'white'          // ← add this
  },
  sidebar: { 
    width: '280px', 
    borderRight: '1px solid #e5e7eb', 
    background: '#fafafa', 
    display: 'flex', 
    flexDirection: 'column', 
    overflowY: 'auto'            // ← change overflow to overflowY
  },
  main: { 
    flex: 1, 
    overflow: 'auto', 
    padding: '2rem',
    background: 'white'          // ← add this
  },
  empty: { 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    justifyContent: 'center', 
    height: '100%', 
    color: '#9ca3af' 
  },
  // keep sidebarHeader, logoutBtn, newBtn unchanged
  sidebarHeader: { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'16px', borderBottom:'1px solid #e5e7eb' },
  logoutBtn:     { background:'none', border:'none', color:'#6b7280', cursor:'pointer', fontSize:'13px' },
  newBtn:        { margin:'12px', padding:'10px', background:'#2563eb', color:'white', border:'none', borderRadius:'6px', cursor:'pointer', fontWeight:600, fontSize:'14px' },
};