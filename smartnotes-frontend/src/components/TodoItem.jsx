const PRIORITY_STYLES = {
  HIGH:   { background:'#fee2e2', color:'#dc2626', label:'High' },
  MEDIUM: { background:'#fef3c7', color:'#d97706', label:'Medium' },
  LOW:    { background:'#dcfce7', color:'#16a34a', label:'Low' },
};

export default function TodoItem({ todo, active, onToggle, onClick }) {
  const priority = PRIORITY_STYLES[todo.priority] || PRIORITY_STYLES.MEDIUM;

  const formatDue = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' });
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-start',
      padding: '12px 16px',
      cursor: 'pointer',
      background: active ? '#f0fdf4' : 'transparent',
      borderLeft: active ? '3px solid #059669' : '3px solid transparent',
      borderBottom: '1px solid #f3f4f6',
      opacity: todo.completed ? 0.6 : 1,            // dim completed todos
    }}>

      {/* Checkbox — stops click propagating to row */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={e => { e.stopPropagation(); onToggle(); }}
        style={{ marginTop:'3px', marginRight:'10px', cursor:'pointer', accentColor:'#059669' }}
      />

      <div onClick={onClick} style={{flex:1, minWidth:0}}>
        <p style={{
          margin: 0,
          fontSize: '14px',
          fontWeight: 600,
          color: active ? '#065f46' : '#111',
          textDecoration: todo.completed ? 'line-through' : 'none',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>
          {todo.title}
        </p>

        <div style={{display:'flex', gap:'6px', alignItems:'center', marginTop:'5px', flexWrap:'wrap'}}>
          {/* Priority badge */}
          <span style={{
            fontSize:'10px', fontWeight:600,
            padding:'2px 6px', borderRadius:'4px',
            background: priority.background,
            color: priority.color
          }}>
            {priority.label}
          </span>

          {/* Due date — red if overdue */}
          {todo.dueDate && (
            <span style={{
              fontSize:'11px',
              color: todo.overdue ? '#dc2626' : '#9ca3af',
              fontWeight: todo.overdue ? 600 : 400
            }}>
              {todo.overdue ? '⚠️ ' : '🕐 '}{formatDue(todo.dueDate)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}