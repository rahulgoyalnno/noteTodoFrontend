export default function NoteCard({ note, active, onClick }) {
  return (
    <div onClick={onClick} style={{
      padding: '12px 16px',
      cursor: 'pointer',
      background: active ? '#eff6ff' : 'transparent',
      borderLeft: active ? '3px solid #2563eb' : '3px solid transparent',
      borderBottom: '1px solid #f3f4f6'
    }}>
      <p style={{margin:0, fontWeight:600, fontSize:'14px', color: active ? '#1d4ed8' : '#111'}}>{note.title}</p>
      <p style={{margin:'4px 0 0', fontSize:'12px', color:'#9ca3af', overflow:'hidden', whiteSpace:'nowrap', textOverflow:'ellipsis'}}>
        {note.aiSummary || note.content?.slice(0, 60) || 'No content'}
      </p>
      {note.aiSummary && <span style={{fontSize:'10px', color:'#7c3aed'}}>✨ AI analysed</span>}
    </div>
  );
}