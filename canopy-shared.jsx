// ============================================================
// CANOPY CALM — Shared Design System Components
// ============================================================

const C = {
  g100:'#3A6E32', g80:'#52884A', g60:'#6EA060',
  m100:'#B8E8C8', m60:'#D4F0DE', m20:'#EDF9F2',
  paper:'#F5F8F2',
  ink:'#1C2B1E', ink2:'#314333', ink3:'#536957',
  amb:'#D9973A', amb2:'#FEF4DC',
  sky:'#45A9C8', sky2:'#DCF0F8',
  cor:'#E5604A', cor2:'#FDECEA',
  wht:'#FFFFFF', bdr:'#CDE4D2',
};
const F = "'DM Sans', sans-serif";

// ── Phone Frame ──────────────────────────────────────────────
function PhoneFrame({ children, bg, noBar }) {
  const b = bg || C.paper;
  return (
    <div style={{ width:375, height:812, borderRadius:44, clipPath:'inset(0 round 44px)', overflow:'hidden', background:b, fontFamily:F, display:'flex', flexDirection:'column', boxShadow:'none', transform:'translateZ(0)', isolation:'isolate' }}>
      <div style={{ height:44, background:b, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 24px', flexShrink:0, position:'relative', zIndex:10 }}>
        <span style={{ fontSize:13, fontWeight:700, color:C.ink }}>9:41</span>
        <div style={{ width:120, height:32, background:noBar?'transparent':C.ink, borderRadius:18, position:'absolute', left:'50%', transform:'translateX(-50%)', top:4 }}/>
        <div style={{ display:'flex', alignItems:'center', gap:5 }}>
          <span style={{ fontSize:11, fontWeight:600, color:C.ink }}>100%</span>
          <svg width="22" height="12" viewBox="0 0 22 12"><rect x="0" y="1" width="19" height="10" rx="2.5" stroke={C.ink} strokeWidth="1.5" fill="none"/><rect x="19.5" y="3.5" width="2" height="5" rx="1" fill={C.ink} opacity="0.5"/><rect x="1.5" y="2.5" width="15" height="7" rx="1.5" fill={C.ink}/></svg>
        </div>
      </div>
      <div style={{ flex:1, overflow:'hidden', position:'relative', display:'flex', flexDirection:'column' }}>
        {children}
      </div>
      <div style={{ height:30, background:b, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
        <div style={{ width:130, height:4, background:C.ink, borderRadius:2, opacity:0.25 }}/>
      </div>
    </div>
  );
}

// ── Nav Bar ──────────────────────────────────────────────────
function NavBar({ title, back, right, bg, titleColor }) {
  return (
    <div style={{ height:52, background:bg||C.paper, display:'flex', alignItems:'center', padding:'0 20px', borderBottom:`1px solid ${C.bdr}`, flexShrink:0, gap:8 }}>
      {back !== undefined && <span style={{ fontSize:22, color:C.g100, cursor:'pointer', lineHeight:1 }}>‹</span>}
      {back && <span style={{ fontSize:14, fontWeight:600, color:C.g100, marginRight:4 }}>{back}</span>}
      <span style={{ fontSize:17, fontWeight:700, color:titleColor||C.ink, flex:1 }}>{title}</span>
      {right && <span style={{ fontSize:14, fontWeight:600, color:C.g80 }}>{right}</span>}
    </div>
  );
}

// ── Buttons ──────────────────────────────────────────────────
function GreenBtn({ children, small, icon }) {
  return (
    <div style={{ background:C.g100, borderRadius:14, padding:small?'12px 18px':'16px 24px', textAlign:'center', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
      {icon && <span>{icon}</span>}
      <span style={{ fontSize:small?14:16, fontWeight:700, color:C.wht }}>{children}</span>
    </div>
  );
}
function OutlineBtn({ children, color }) {
  return (
    <div style={{ border:`2px solid ${color||C.g100}`, borderRadius:14, padding:'13px 24px', textAlign:'center', cursor:'pointer' }}>
      <span style={{ fontSize:15, fontWeight:600, color:color||C.g100 }}>{children}</span>
    </div>
  );
}
function GhostBtn({ children, color }) {
  return (
    <div style={{ padding:'10px', textAlign:'center', cursor:'pointer' }}>
      <span style={{ fontSize:14, fontWeight:650, color:color||C.ink3, textDecoration:'underline', textDecorationColor:'transparent' }}>{children}</span>
    </div>
  );
}
function AmberBtn({ children }) {
  return (
    <div style={{ background:C.amb, borderRadius:14, padding:'16px 24px', textAlign:'center', cursor:'pointer' }}>
      <span style={{ fontSize:16, fontWeight:700, color:C.wht }}>{children}</span>
    </div>
  );
}

// ── Tag ──────────────────────────────────────────────────────
function Tag({ children, bg, color }) {
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:4, background:bg||C.m60, color:color||C.g100, padding:'4px 10px', borderRadius:20, fontSize:12, fontWeight:750, whiteSpace:'nowrap' }}>
      {children}
    </span>
  );
}

// ── Card ─────────────────────────────────────────────────────
function Card({ children, pad, style }) {
  return (
    <div style={{ background:C.wht, borderRadius:16, padding:pad??16, border:`1px solid ${C.bdr}`, ...style }}>
      {children}
    </div>
  );
}

// ── App Logo ─────────────────────────────────────────────────
function AppLogo({ size }) {
  const s = size||40;
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
      <div style={{ width:s, height:s, background:C.g100, borderRadius:Math.round(s*0.28), display:'flex', alignItems:'center', justifyContent:'center' }}>
        <svg width={s*0.6} height={s*0.6} viewBox="0 0 24 24" fill="none">
          <path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z" fill={C.m100}/>
          <path d="M12 6c-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3-1.3-3-3-3z" fill={C.wht}/>
        </svg>
      </div>
      <div>
        <div style={{ fontSize:16, fontWeight:800, color:C.ink, lineHeight:1.1 }}>Canopy Pause</div>
        <div style={{ fontSize:11, color:C.ink3, fontWeight:500 }}>CDU Study Reset</div>
      </div>
    </div>
  );
}

// ── Study Timer ──────────────────────────────────────────────
function StudyTimer({ time, label }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center' }}>
      <div style={{ fontSize:42, fontWeight:800, color:C.g100, letterSpacing:-1, lineHeight:1 }}>{time}</div>
      <div style={{ fontSize:12, color:C.ink3, fontWeight:500, marginTop:2 }}>{label||'focus time'}</div>
    </div>
  );
}

// ── Timer Circle ─────────────────────────────────────────────
function TimerCircle({ time, color, sub }) {
  return (
    <div style={{ width:190, height:190, borderRadius:'50%', border:`8px solid ${color||C.g100}`, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', background:`${color||C.g100}10`, boxShadow:`0 0 0 18px ${C.m20}` }}>
      <div style={{ fontSize:54, fontWeight:800, color:color||C.g100, letterSpacing:-2, lineHeight:1 }}>{time}</div>
      <div style={{ fontSize:13, color:C.ink3, fontWeight:650, marginTop:2 }}>{sub||'remaining'}</div>
    </div>
  );
}

// ── Map Placeholder ──────────────────────────────────────────
function MapPlaceholder({ h, pins }) {
  return (
    <div style={{ height:h||160, background:'linear-gradient(145deg,#daf0e4,#c5e8d0,#b0d8bc)', borderRadius:12, position:'relative', overflow:'hidden', border:`1px solid ${C.bdr}` }}>
      <svg width="100%" height="100%" style={{ position:'absolute', opacity:0.25 }}>
        <defs><pattern id="mg" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0L0 0 0 28" fill="none" stroke={C.g80} strokeWidth="0.8"/></pattern></defs>
        <rect width="100%" height="100%" fill="url(#mg)"/>
      </svg>
      <svg width="100%" height="100%" style={{ position:'absolute' }}>
        <path d="M20 90 Q80 70 140 85 Q200 100 260 75 Q310 55 375 80" stroke={C.sky} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8"/>
        <path d="M0 130 Q100 110 200 125 Q280 138 375 118" stroke={C.g60} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5"/>
      </svg>
      {[{x:42,y:22,w:50,h:28},{x:105,y:18,w:65,h:38},{x:240,y:30,w:55,h:32},{x:290,y:100,w:45,h:28}].map((b,i)=>(
        <div key={i} style={{ position:'absolute', left:b.x, top:b.y, width:b.w, height:b.h, background:'rgba(255,255,255,0.65)', borderRadius:4, border:`1px solid rgba(255,255,255,0.9)` }}/>
      ))}
      {(pins||[]).map((p,i)=>(
        <div key={i} style={{ position:'absolute', left:p.x, top:p.y, transform:'translate(-50%,-100%)' }}>
          <div style={{ background:p.c||C.cor, width:20, height:20, borderRadius:'50% 50% 50% 0', transform:'rotate(-45deg)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 2px 6px rgba(0,0,0,0.3)' }}/>
        </div>
      ))}
      <div style={{ position:'absolute', bottom:6, left:8, background:'rgba(255,255,255,0.9)', borderRadius:6, padding:'2px 8px' }}>
        <span style={{ fontSize:10, fontWeight:600, color:C.ink2 }}>CDU Darwin Campus</span>
      </div>
    </div>
  );
}

// ── Progress Steps ───────────────────────────────────────────
function ProgressSteps({ steps, cur }) {
  return (
    <div style={{ display:'flex', alignItems:'center' }}>
      {steps.map((s,i)=>(
        <React.Fragment key={i}>
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:3 }}>
            <div style={{ width:30, height:30, borderRadius:15, background:i<cur?C.g100:i===cur?C.g80:C.bdr, display:'flex', alignItems:'center', justifyContent:'center' }}>
              {i<cur ? <span style={{ color:C.wht, fontSize:14 }}>✓</span> : <span style={{ fontSize:12, fontWeight:700, color:i===cur?C.wht:C.ink3 }}>{i+1}</span>}
            </div>
            <span style={{ fontSize:10, fontWeight:600, color:i<=cur?C.g80:C.ink3, textAlign:'center', width:60 }}>{s}</span>
          </div>
          {i<steps.length-1 && <div style={{ flex:1, height:2, background:i<cur?C.g100:C.bdr, marginBottom:16, minWidth:12 }}/>}
        </React.Fragment>
      ))}
    </div>
  );
}

// ── Info Row ─────────────────────────────────────────────────
function InfoRow({ icon, label, value, vc }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'8px 0', borderBottom:`1px solid ${C.bdr}` }}>
      <span style={{ fontSize:13, color:C.ink2 }}>{icon} {label}</span>
      <span style={{ fontSize:13, fontWeight:700, color:vc||C.ink }}>{value}</span>
    </div>
  );
}

// ── Option Row ───────────────────────────────────────────────
function OptionRow({ icon, label, sub, checked, accent }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 0', borderBottom:`1px solid ${C.bdr}` }}>
      <div style={{ width:36, height:36, borderRadius:10, background:C.m20, display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>{icon}</div>
      <div style={{ flex:1 }}>
        <div style={{ fontSize:15, fontWeight:600, color:C.ink }}>{label}</div>
        {sub && <div style={{ fontSize:12, color:C.ink3, marginTop:1 }}>{sub}</div>}
      </div>
      <div style={{ width:22, height:22, borderRadius:11, border:`2px solid ${checked?(accent||C.g100):C.bdr}`, background:checked?(accent||C.g100):'transparent', display:'flex', alignItems:'center', justifyContent:'center' }}>
        {checked && <div style={{ width:8, height:8, borderRadius:4, background:C.wht }}/>}
      </div>
    </div>
  );
}

// ── Style Tile ───────────────────────────────────────────────
function StyleTile({ icon, label, desc, selected, color }) {
  const bg = selected ? (color||C.g100) : C.wht;
  const tc = selected ? C.wht : C.ink;
  return (
    <div style={{ flex:1, border:`2px solid ${selected?(color||C.g100):C.bdr}`, borderRadius:14, padding:'14px 10px', display:'flex', flexDirection:'column', alignItems:'center', gap:6, background:bg, cursor:'pointer' }}>
      <span style={{ fontSize:24 }}>{icon}</span>
      <span style={{ fontSize:13, fontWeight:700, color:tc, textAlign:'center' }}>{label}</span>
      <span style={{ fontSize:11, color:selected?`${C.wht}cc`:C.ink3, textAlign:'center', lineHeight:1.3 }}>{desc}</span>
    </div>
  );
}

// ── Nature Prompt Block ──────────────────────────────────────
function NaturePrompt({ text, bg }) {
  return (
    <div style={{ background:bg||C.m20, borderRadius:14, padding:'16px', border:`1px solid ${C.m100}` }}>
      <div style={{ fontSize:11, fontWeight:800, color:C.g100, marginBottom:6, letterSpacing:1, textTransform:'uppercase' }}>Notice</div>
      <div style={{ fontSize:15, color:C.ink, fontWeight:650, lineHeight:1.5, fontStyle:'italic' }}>"{text}"</div>
    </div>
  );
}

// ── Anchor Chip ──────────────────────────────────────────────
function AnchorChip({ label, value }) {
  return (
    <div style={{ background:C.m20, borderRadius:12, padding:'10px 14px', border:`1px solid ${C.m100}` }}>
      <div style={{ fontSize:11, fontWeight:800, color:C.g100, marginBottom:3 }}>{label}</div>
      <div style={{ fontSize:14, fontWeight:600, color:C.ink }}>{value}</div>
    </div>
  );
}

// ── Spot Card ────────────────────────────────────────────────
function SpotCard({ name, label, totalTime, walk, tags, selected }) {
  return (
    <div style={{ background:selected?C.m20:C.wht, borderRadius:14, padding:'14px', border:`2px solid ${selected?C.g100:C.bdr}` }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
        <div>
          <div style={{ fontSize:15, fontWeight:700, color:C.ink }}>{name}</div>
          <div style={{ fontSize:12, color:C.ink3 }}>{label}</div>
        </div>
        <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:2 }}>
          <span style={{ fontSize:13, fontWeight:800, color:C.g100 }}>{totalTime}</span>
          <span style={{ fontSize:11, color:C.ink3 }}>total</span>
        </div>
      </div>
      <div style={{ display:'flex', gap:5, flexWrap:'wrap' }}>
        {tags.map((t,i)=><Tag key={i} bg={t.bg} color={t.c}>{t.l}</Tag>)}
      </div>
    </div>
  );
}

// ── Score Ring ───────────────────────────────────────────────
function ScoreRing({ score }) {
  const r = 38, circ = 2*Math.PI*r;
  const pct = score/100;
  return (
    <div style={{ position:'relative', width:92, height:92, display:'flex', alignItems:'center', justifyContent:'center' }}>
      <svg width="92" height="92" style={{ position:'absolute' }}>
        <circle cx="46" cy="46" r={r} fill="none" stroke={C.bdr} strokeWidth="8"/>
        <circle cx="46" cy="46" r={r} fill="none" stroke={C.g80} strokeWidth="8" strokeDasharray={`${pct*circ} ${circ}`} strokeLinecap="round" transform="rotate(-90 46 46)"/>
      </svg>
      <div style={{ textAlign:'center' }}>
        <div style={{ fontSize:24, fontWeight:800, color:C.g100 }}>{score}</div>
        <div style={{ fontSize:10, color:C.ink3, fontWeight:600 }}>/100</div>
      </div>
    </div>
  );
}

// ── Badge ────────────────────────────────────────────────────
function Badge({ children, color, bg }) {
  return (
    <div style={{ display:'inline-flex', alignItems:'center', gap:5, background:bg||C.m20, borderRadius:20, padding:'5px 12px 5px 10px', border:`1.5px solid ${color||C.g100}30` }}>
      <div style={{ width:6, height:6, borderRadius:3, background:color||C.g100 }}/>
      <span style={{ fontSize:12, fontWeight:700, color:color||C.g100 }}>{children}</span>
    </div>
  );
}

// ── Screen Scroll ────────────────────────────────────────────
function Scroll({ children, pad }) {
  return (
    <div style={{ flex:1, overflowY:'auto', padding:pad??'0 20px 20px', display:'flex', flexDirection:'column', gap:12 }}>
      {children}
    </div>
  );
}

// ── Stack ────────────────────────────────────────────────────
function Stack({ children, gap, pad, style }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:gap??12, padding:pad??'0 20px 20px', ...style }}>
      {children}
    </div>
  );
}

// ── Row ──────────────────────────────────────────────────────
function Row({ children, style }) {
  return <div style={{ display:'flex', alignItems:'center', gap:10, ...style }}>{children}</div>;
}

// Export all to window
Object.assign(window, {
  C, F,
  PhoneFrame, NavBar,
  GreenBtn, OutlineBtn, GhostBtn, AmberBtn,
  Tag, Card, AppLogo, StudyTimer, TimerCircle,
  MapPlaceholder, ProgressSteps, InfoRow, OptionRow,
  StyleTile, NaturePrompt, AnchorChip, SpotCard, ScoreRing,
  Badge, Scroll, Stack, Row,
});
