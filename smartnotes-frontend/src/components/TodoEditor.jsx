import { useState, useEffect } from 'react';

const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH'];

const PRIORITY_STYLES = {
  HIGH:   { background:'#fee2e2', color:'#dc2626' },
  MEDIUM: { background:'#fef3c7', color:'#d97706' },
  LOW:    { background:'#dcfce7', color:'#16a34a' },
};

// Convert LocalDateTime string to datetime-local input format
const toInputDate = (dateStr) => {
  if (!dateStr) return '';
  return dateStr.slice(0, 16);       // "2024-01-01T10:00:00" → "2024-01-01T10:00"
};

// Convert back to ISO for the API
const toISODate = (inputVal) => {
  if (!inputVal) return null;
  return inputVal + ':00';           // "2024-01-01T10:00" → "2024-01-01T10:00:00"
};

export default function TodoEditor({ todo, onSave, onDelete, onCancel, onToggle }) {
  const [title,       setTitle]       = useState(todo?.title       || '');
  const [description, setDescription] = useState(todo?.description || '');
  const [priority,    setPriority]    = useState(todo?.priority    || 'MEDIUM');
  const [dueDate,     setDueDate]     = useState(toInputDate(todo?.dueDate));
  const isNew = !todo;

  useEffect(() => {
    if (todo) {
      setTitle(todo.title       || '');
      setDescription(todo.description || '');
      setPriority(todo.priority   || 'MEDIUM');
      setDueDate(toInputDate(todo.dueDate));
    }
  }, [todo]);

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({ title, description, priority, dueDate: toISODate(dueDate) });
  };

  const p = PRIORITY_STYLES[priority];

  return (
    <div style={{maxWidth:'600px', margin:'0 auto'}}>

      {/* Overdue banner */}
      {todo?.overdue && (
        <div style={{background:'#fee2e2', border:'1px solid #fca5a5', borderRadius:'8px', padding:'10px 14px', marginBottom:'16px', color:'#dc2626', fontSize:'14px', fontWeight:600}}>
          ⚠️ This todo is overdue
        </div>
      )}

      {/* Title */}
      <input
        style={styles.titleInput}
        placeholder="What needs to be done?"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      {/* Description */}
      <textarea
        style={styles.descInput}
        placeholder="Add details (optional)"
        value={description}
        onChange={e => setDescription(e.target.value)}
        rows={4}
      />

      {/* Priority selector */}
      <div style={{marginBottom:'16px'}}>
        <p style={styles.fieldLabel}>Priority</p>
        <div style={{display:'flex', gap:'8px'}}>
          {PRIORITIES.map(p => (
            <button
              key={p}
              onClick={() => setPriority(p)}
              style={{
                padding:'6px 16px',
                borderRadius:'6px',
                border: priority === p ? 'none' : '1px solid #e5e7eb',
                background: priority === p ? PRIORITY_STYLES[p].background : 'white',
                color: priority === p ? PRIORITY_STYLES[p].color : '#6b7280',
                fontWeight: priority === p ? 700 : 400,
                cursor:'pointer',
                fontSize:'13px'
              }}
            >
              {p.charAt(0) + p.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Due date */}
      <div style={{marginBottom:'20px'}}>
        <p style={styles.fieldLabel}>Due date</p>
        <input
          type="datetime-local"
          style={styles.dateInput}
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
        />
      </div>

      {/* Actions */}
      <div style={{display:'flex', gap:'8px', flexWrap:'wrap'}}>
        <button onClick={handleSave} style={styles.saveBtn}>
          {isNew ? 'Create Todo' : 'Save Changes'}
        </button>

        {onToggle && (
          <button onClick={onToggle} style={styles.toggleBtn}>
            {todo?.completed ? '↩ Reopen' : '✓ Mark Complete'}
          </button>
        )}

        {onCancel && (
          <button onClick={onCancel} style={styles.cancelBtn}>Cancel</button>
        )}

        {onDelete && (
          <button onClick={onDelete} style={styles.deleteBtn}>Delete</button>
        )}
      </div>
    </div>
  );
}

const styles = {
  titleInput: { width:'100%', fontSize:'22px', fontWeight:700, border:'none', outline:'none', padding:'8px 0', borderBottom:'2px solid #e5e7eb', marginBottom:'16px', boxSizing:'border-box' },
  descInput:  { width:'100%', fontSize:'14px', border:'1px solid #e5e7eb', borderRadius:'6px', padding:'10px 12px', resize:'vertical', outline:'none', lineHeight:'1.6', boxSizing:'border-box', marginBottom:'16px' },
  fieldLabel: { margin:'0 0 8px', fontSize:'12px', fontWeight:600, color:'#6b7280', textTransform:'uppercase', letterSpacing:'0.04em' },
  dateInput:  { padding:'8px 12px', border:'1px solid #e5e7eb', borderRadius:'6px', fontSize:'14px', outline:'none', cursor:'pointer' },
  saveBtn:    { padding:'9px 20px', background:'#059669', color:'white', border:'none', borderRadius:'6px', cursor:'pointer', fontWeight:600 },
  toggleBtn:  { padding:'9px 20px', background:'#f0fdf4', color:'#059669', border:'1px solid #bbf7d0', borderRadius:'6px', cursor:'pointer', fontWeight:600 },
  cancelBtn:  { padding:'9px 20px', background:'white', color:'#374151', border:'1px solid #d1d5db', borderRadius:'6px', cursor:'pointer' },
  deleteBtn:  { padding:'9px 20px', background:'#fee2e2', color:'#dc2626', border:'none', borderRadius:'6px', cursor:'pointer', marginLeft:'auto' }
};