import React, { useState } from 'react';

const fallbackCollection = [
  { "ID": "b283218f-ea5a-4b7c-93a9-1f2f240d64b0", "Type": "Placement", "Message": "CSX Corporation hiring directly from campus", "Timestamp": "2026-04-22 17:51:18" },
  { "ID": "d146095a-0d86-4a34-9e69-3900a14576bc", "Type": "Result", "Message": "Mid-semester evaluations are live on portal", "Timestamp": "2026-04-22 17:51:30" },
  { "ID": "0005513a-142b-4bbc-8678-eefec65e1ede", "Type": "Result", "Message": "Practical project review schedules distributed", "Timestamp": "2026-04-22 17:50:54" },
  { "ID": "ea836726-c25e-4f21-a72f-544a6af8a37f", "Type": "Result", "Message": "External jury marks evaluation sheet finalized", "Timestamp": "2026-04-22 17:50:42" },
  { "ID": "81589ada-0ad3-4f77-9554-f52fb558e09d", "Type": "Event", "Message": "Annual Graduation Farewell ceremony invite", "Timestamp": "2026-04-22 17:51:06" }
];

export default function App() {
  const [viewMode, setViewMode] = useState('ALL');
  const [readRegistry, setReadRegistry] = useState(new Set());
  const [selectedType, setSelectedType] = useState('');

  let processedData = [...fallbackCollection];

  if (selectedType) {
    processedData = processedData.filter(item => item.Type === selectedType);
  }

  if (viewMode === 'PRIORITY') {
    const weights = { Placement: 3, Result: 2, Event: 1 };
    processedData.sort((a, b) => {
      const wDiff = (weights[b.Type] || 0) - (weights[a.Type] || 0);
      return wDiff !== 0 ? wDiff : new Date(b.Timestamp) - new Date(a.Timestamp);
    });
  }

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '30px', maxWidth: '750px', margin: '0 auto', color: '#333' }}>
      <h1 style={{ color: '#1976d2', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Campus Notifications Center</h1>
      
      {/* Tab Selectors */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button 
          onClick={() => setViewMode('ALL')} 
          style={{ padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', border: '1px solid #1976d2', fontWeight: 'bold', background: viewMode === 'ALL' ? '#1976d2' : '#fff', color: viewMode === 'ALL' ? '#fff' : '#1976d2' }}
        >
          All Updates
        </button>
        <button 
          onClick={() => setViewMode('PRIORITY')} 
          style={{ padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', border: '1px solid #d32f2f', fontWeight: 'bold', background: viewMode === 'PRIORITY' ? '#d32f2f' : '#fff', color: viewMode === 'PRIORITY' ? '#fff' : '#d32f2f' }}
        >
          🔥 Priority Inbox
        </button>
      </div>

      {/* Filter Dropdown */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ marginRight: '10px', fontWeight: 'bold' }}>Filter by Category:</label>
        <select 
          value={selectedType} 
          onChange={(e) => setSelectedType(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', minWidth: '150px' }}
        >
          <option value="">All Categories</option>
          <option value="Placement">Placement</option>
          <option value="Result">Result</option>
          <option value="Event">Event</option>
        </select>
      </div>

      {/* Notifications List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {processedData.map(item => {
          const isRead = readRegistry.has(item.ID);
          return (
            <div 
              key={item.ID} 
              style={{ 
                border: '1px solid #ddd', 
                borderLeft: isRead ? '6px solid #9e9e9e' : '6px solid #1976d2', 
                padding: '20px', 
                borderRadius: '6px', 
                background: isRead ? '#f9f9f9' : '#fff', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                boxShadow: isRead ? 'none' : '0 2px 4px rgba(0,0,0,0.05)'
              }}
            >
              <div>
                <span style={{ background: item.Type === 'Placement' ? '#d32f2f' : item.Type === 'Result' ? '#2e7d32' : '#ed6c02', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', uppercase: 'true' }}>
                  {item.Type}
                </span>
                <p style={{ margin: '12px 0 4px 0', fontSize: '16px', fontWeight: isRead ? 'normal' : '600', color: isRead ? '#666' : '#111' }}>
                  {item.Message}
                </p>
                <small style={{ color: '#888' }}>{item.Timestamp}</small>
              </div>
              <button 
                disabled={isRead} 
                onClick={() => setReadRegistry(prev => new Set([...prev, item.ID]))} 
                style={{ padding: '8px 14px', borderRadius: '4px', border: '1px solid #ccc', background: isRead ? '#e0e0e0' : '#fff', color: isRead ? '#888' : '#333', cursor: isRead ? 'default' : 'pointer', fontWeight: 'bold' }}
              >
                {isRead ? 'Read' : 'Mark Read'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}