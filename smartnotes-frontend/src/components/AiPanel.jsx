export default function AiPanel({ note }) {
  if (!note.aiSummary && !note.aiFollowUp) {
    return (
      <div style={styles.panel}>
        <p style={styles.label}>✨ AI Analysis</p>
        <p style={styles.pending}>Analysing with Gemma... check back in a moment.</p>
      </div>
    );
  }

  return (
    <div style={styles.panel}>
      <p style={styles.label}>✨ AI Analysis</p>
      {note.aiSummary && (
        <div style={styles.block}>
          <p style={styles.blockLabel}>Summary</p>
          <p style={styles.blockText}>{note.aiSummary}</p>
        </div>
      )}
      {note.aiFollowUp && (
        <div style={{...styles.block, background:'#fffbeb', borderColor:'#fde68a'}}>
          <p style={styles.blockLabel}>Suggested next action</p>
          <p style={styles.blockText}>→ {note.aiFollowUp}</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  panel:      { marginTop:'24px', padding:'16px', background:'#f5f3ff', borderRadius:'8px', border:'1px solid #e9d5ff' },
  label:      { margin:'0 0 12px', fontWeight:700, color:'#7c3aed', fontSize:'14px' },
  pending:    { color:'#9ca3af', fontSize:'14px', fontStyle:'italic', margin:0 },
  block:      { background:'#faf5ff', border:'1px solid #e9d5ff', borderRadius:'6px', padding:'12px', marginBottom:'8px' },
  blockLabel: { margin:'0 0 4px', fontSize:'11px', fontWeight:600, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.05em' },
  blockText:  { margin:0, fontSize:'14px', color:'#374151', lineHeight:'1.5' }
};