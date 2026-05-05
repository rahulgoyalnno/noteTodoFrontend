import { useState, useEffect } from 'react';
import AiPanel from './AiPanel';

export default function NoteEditor({ note, onSave, onDelete, onCancel }) {
  const [title,   setTitle]   = useState(note?.title   || '');
  const [content, setContent] = useState(note?.content || '');
  const [tags,    setTags]    = useState(note?.tags?.join(', ') || '');
  const isNew = !note;

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setTags(note.tags?.join(', ') || '');
    }
  }, [note]);

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({
      title,
      content,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean)
    });
  };

  return (
    <div style={{maxWidth:'720px', margin:'0 auto'}}>
      <input
        style={styles.titleInput}
        placeholder="Note title..."
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <textarea
        style={styles.contentInput}
        placeholder="Write your note here..."
        value={content}
        onChange={e => setContent(e.target.value)}
        rows={10}
      />
      <input
        style={styles.tagsInput}
        placeholder="Tags (comma separated): learning, java, kafka"
        value={tags}
        onChange={e => setTags(e.target.value)}
      />

      <div style={{display:'flex', gap:'8px', marginTop:'12px'}}>
        <button onClick={handleSave} style={styles.saveBtn}>
          {isNew ? 'Create Note' : 'Save Changes'}
        </button>
        {onCancel && <button onClick={onCancel} style={styles.cancelBtn}>Cancel</button>}
        {onDelete && <button onClick={onDelete} style={styles.deleteBtn}>Delete</button>}
      </div>

      {/* AI Panel — only shows when note has AI data */}
      {note && <AiPanel note={note} />}
    </div>
  );
}

const styles = {
  titleInput:   { width:'100%', fontSize:'24px', fontWeight:700, border:'none', outline:'none', padding:'8px 0', borderBottom:'2px solid #e5e7eb', marginBottom:'16px', boxSizing:'border-box' },
  contentInput: { width:'100%', fontSize:'15px', border:'1px solid #e5e7eb', borderRadius:'6px', padding:'12px', resize:'vertical', outline:'none', lineHeight:'1.6', boxSizing:'border-box' },
  tagsInput:    { width:'100%', marginTop:'8px', padding:'8px 12px', border:'1px solid #e5e7eb', borderRadius:'6px', fontSize:'13px', outline:'none', boxSizing:'border-box' },
  saveBtn:      { padding:'9px 20px', background:'#2563eb', color:'white', border:'none', borderRadius:'6px', cursor:'pointer', fontWeight:600 },
  cancelBtn:    { padding:'9px 20px', background:'white', color:'#374151', border:'1px solid #d1d5db', borderRadius:'6px', cursor:'pointer' },
  deleteBtn:    { padding:'9px 20px', background:'#fee2e2', color:'#dc2626', border:'none', borderRadius:'6px', cursor:'pointer', marginLeft:'auto' }
};