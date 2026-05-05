import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import TodoItem from '../components/TodoItem';
import TodoEditor from '../components/TodoEditor';

export default function TodoPage() {
  const [todos,    setTodos]    = useState([]);
  const [selected, setSelected] = useState(null);
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();

  const loadTodos = useCallback(async () => {
    try {
      const res = await axiosClient.get('/todos');
      setTodos(res.data);
    } catch { navigate('/login'); }
  }, [navigate]);

  useEffect(() => { loadTodos(); }, [loadTodos]);

  const handleCreate = async (data) => {
    const res = await axiosClient.post('/todos', data);
    setTodos(prev => [res.data, ...prev]);
    setSelected(res.data);
    setCreating(false);
  };

  const handleUpdate = async (id, data) => {
    const res = await axiosClient.put(`/todos/${id}`, data);
    setTodos(prev => prev.map(t => t.id === id ? res.data : t));
    setSelected(res.data);
  };

  const handleToggle = async (id) => {
    const res = await axiosClient.patch(`/todos/${id}/toggle`);
    setTodos(prev => prev.map(t => t.id === id ? res.data : t));
    if (selected?.id === id) setSelected(res.data);
  };

  const handleDelete = async (id) => {
    await axiosClient.delete(`/todos/${id}`);
    setTodos(prev => prev.filter(t => t.id !== id));
    setSelected(null);
  };

  // split into incomplete + complete for display
  const incomplete = todos.filter(t => !t.completed);
  const complete   = todos.filter(t =>  t.completed);

  return (
    <div style={styles.layout}>

      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <span style={{fontWeight:700, fontSize:'16px'}}>✅ Todos</span>
          <Link to="/notes" style={styles.switchLink}>Notes →</Link>
        </div>

        <button onClick={() => { setCreating(true); setSelected(null); }}
          style={styles.newBtn}>
          + New Todo
        </button>

        {/* Incomplete todos */}
        {incomplete.length === 0 && (
          <p style={styles.emptyMsg}>No pending todos 🎉</p>
        )}
        {incomplete.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            active={selected?.id === todo.id}
            onToggle={() => handleToggle(todo.id)}
            onClick={() => { setSelected(todo); setCreating(false); }}
          />
        ))}

        {/* Completed section */}
        {complete.length > 0 && (
          <>
            <p style={styles.sectionLabel}>Completed ({complete.length})</p>
            {complete.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                active={selected?.id === todo.id}
                onToggle={() => handleToggle(todo.id)}
                onClick={() => { setSelected(todo); setCreating(false); }}
              />
            ))}
          </>
        )}
      </div>

      {/* Main panel */}
      <div style={styles.main}>
        {creating && (
          <TodoEditor
            onSave={handleCreate}
            onCancel={() => setCreating(false)}
          />
        )}
        {!creating && selected && (
          <TodoEditor
            todo={selected}
            onSave={data => handleUpdate(selected.id, data)}
            onDelete={() => handleDelete(selected.id)}
            onToggle={() => handleToggle(selected.id)}
          />
        )}
        {!creating && !selected && (
          <div style={styles.empty}>
            <p style={{fontSize:'48px'}}>✅</p>
            <p>Select a todo or create a new one</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  layout:       { display:'flex', height:'100vh', fontFamily:'system-ui, sans-serif', background:'white' },
  sidebar:      { width:'300px', borderRight:'1px solid #e5e7eb', background:'#fafafa', display:'flex', flexDirection:'column', overflowY:'auto' },
  sidebarHeader:{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'16px', borderBottom:'1px solid #e5e7eb' },
  switchLink:   { fontSize:'13px', color:'#6b7280', textDecoration:'none' },
  newBtn:       { margin:'12px', padding:'10px', background:'#059669', color:'white', border:'none', borderRadius:'6px', cursor:'pointer', fontWeight:600, fontSize:'14px' },
  emptyMsg:     { padding:'16px', fontSize:'13px', color:'#9ca3af', textAlign:'center' },
  sectionLabel: { padding:'8px 16px', fontSize:'11px', fontWeight:600, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.05em', borderTop:'1px solid #e5e7eb', marginTop:'8px' },
  main:         { flex:1, overflow:'auto', padding:'2rem', background:'white' },
  empty:        { display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'100%', color:'#9ca3af' }
};