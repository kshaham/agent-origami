import { Handle, Position } from 'reactflow';

// Custom City Building Node Component - Glass-card styled
export default function AgentNode({ data }) {
  const invisibleHandleStyle = '!opacity-0 !pointer-events-none';
  const isDark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
  const isDemoActive = data.demoHighlight;

  return (
    <div
      className={`rounded-2xl border-l-4 transition-all duration-300 hover:scale-105 relative cursor-pointer backdrop-blur-md ${isDemoActive ? 'demo-node-active' : ''}`}
      style={{
        borderLeftColor: data.color,
        background: isDemoActive
          ? isDark
            ? `linear-gradient(135deg, ${data.color}40 0%, ${data.color}20 100%)`
            : `linear-gradient(135deg, ${data.color}30 0%, ${data.color}15 100%)`
          : data.selected
            ? isDark
              ? `linear-gradient(135deg, ${data.color}30 0%, ${data.color}15 100%)`
              : `linear-gradient(135deg, ${data.color}20 0%, ${data.color}10 100%)`
            : isDark
              ? 'rgba(8,49,42,0.85)'
              : 'linear-gradient(135deg, rgba(255,252,248,0.92) 0%, rgba(245,238,228,0.88) 100%)',
        boxShadow: isDemoActive
          ? `0 0 30px ${data.color}60, 0 0 60px ${data.color}30, 0 8px 32px rgba(0,0,0,0.15)`
          : data.selected
            ? `0 0 24px ${data.color}40, 0 8px 32px rgba(0,0,0,0.12)`
            : '0 4px 20px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.06)',
        minWidth: '190px',
        padding: '16px 20px',
        outline: isDemoActive ? `2px solid ${data.color}` : 'none',
        outlineOffset: '2px',
      }}
    >
      {/* Demo speech bubble */}
      {isDemoActive && data.demoText && (
        <div
          className="absolute left-1/2 -translate-x-1/2 z-50 pointer-events-none animate-in fade-in zoom-in duration-300"
          style={{ bottom: 'calc(100% + 12px)', minWidth: '220px', maxWidth: '320px' }}
        >
          <div
            className="rounded-lg px-3 py-2 text-xs font-medium shadow-lg border"
            style={{
              backgroundColor: isDark ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.97)',
              borderColor: data.color,
              color: isDark ? '#e2e8f0' : '#1e293b',
            }}
          >
            {data.demoText}
            {/* Arrow pointing down */}
            <div
              className="absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45"
              style={{
                bottom: '-5px',
                backgroundColor: isDark ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.97)',
                borderRight: `1px solid ${data.color}`,
                borderBottom: `1px solid ${data.color}`,
              }}
            />
          </div>
        </div>
      )}
      {/* Invisible handles for React Flow edge rendering - positioned at component edges */}
      <Handle
        type="source"
        position={Position.Right}
        id="source-right"
        className={invisibleHandleStyle}
        style={{ right: 0, top: '50%' }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id="target-left"
        className={invisibleHandleStyle}
        style={{ left: 0, top: '50%' }}
      />

      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${data.color}15`, border: `1.5px solid ${data.color}30` }}
        >
          <span className="text-2xl leading-none">{data.icon}</span>
        </div>
        <div className="min-w-0">
          <div
            className="font-bold text-sm leading-tight"
            style={{ color: isDark ? '#ffffff' : '#08312A' }}
          >
            {data.label}
          </div>
          <div
            className="text-xs mt-0.5"
            style={{ color: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(8,49,42,0.6)' }}
          >
            {data.description}
          </div>
        </div>
      </div>

      {data.isRequired && (
        <div
          className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold text-white"
          style={{ backgroundColor: data.color }}
        >
          &#10003;
        </div>
      )}
    </div>
  );
}
