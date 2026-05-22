// ============================================================
// PROTOTYPE 1 — Map-First Reset Finder (V1)
// 12 screens: complex map-led flow, numeric comfort scores
// ============================================================

// S1: Welcome / Start Study
function P1_Welcome() {
  return (
    <PhoneFrame>
      <Stack pad="24px 24px 20px" gap={20} style={{ flex:1 }}>
        <AppLogo size={44}/>
        <div>
          <div style={{ fontSize:28, fontWeight:800, color:C.ink, lineHeight:1.2, marginBottom:8 }}>
            Find your reset spot
          </div>
          <div style={{ fontSize:15, color:C.ink3, lineHeight:1.5 }}>
            Short shaded breaks near the library. Keep your study momentum.
          </div>
        </div>
        {/* Illustration placeholder */}
        <div style={{ height:160, background:`linear-gradient(145deg,${C.m60},${C.m20})`, borderRadius:20, display:'flex', alignItems:'center', justifyContent:'center', border:`1px solid ${C.bdr}` }}>
          <div style={{ textAlign:'center' }}>
            <div style={{ fontSize:52 }}>🌿</div>
            <div style={{ fontSize:12, color:C.g80, fontWeight:600, marginTop:4 }}>CDU Library → Shaded Courtyard</div>
          </div>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:10, marginTop:'auto' }}>
          <GreenBtn icon="🌿">Start study session</GreenBtn>
          <OutlineBtn>Plan a reset</OutlineBtn>
          <GhostBtn>Use without location</GhostBtn>
        </div>
      </Stack>
    </PhoneFrame>
  );
}

// S2: Study Session Dashboard
function P1_StudySession() {
  return (
    <PhoneFrame>
      <NavBar title="Session" right="End"/>
      <Scroll>
        <Card style={{ background:`linear-gradient(135deg,${C.g100},${C.g80})`, border:'none' }}>
          <div style={{ color:`${C.wht}99`, fontSize:12, fontWeight:600, marginBottom:4 }}>FOCUS TIME</div>
          <div style={{ fontSize:40, fontWeight:800, color:C.wht, letterSpacing:-1 }}>1:47:23</div>
          <div style={{ marginTop:8, background:'rgba(255,255,255,0.2)', borderRadius:8, padding:'8px 12px' }}>
            <div style={{ fontSize:11, color:`${C.wht}99` }}>CURRENT TASK</div>
            <div style={{ fontSize:14, fontWeight:600, color:C.wht }}>Accounting — Questions 1–10</div>
          </div>
        </Card>
        {/* Outdoor comfort preview */}
        <Card>
          <Row style={{ justifyContent:'space-between', marginBottom:8 }}>
            <div style={{ fontSize:13, fontWeight:700, color:C.ink }}>Outdoor Comfort</div>
            <Badge color={C.g80}>Good now</Badge>
          </Row>
          <MapPlaceholder h={90} pins={[{x:120,y:55,c:C.g100},{x:200,y:35,c:C.cor},{x:270,y:65,c:C.sky}]}/>
          <div style={{ fontSize:11, color:C.ink3, marginTop:6 }}>3 reset spots within 3 min walk</div>
        </Card>
        {/* Break suggestion */}
        <div style={{ background:C.amb2, borderRadius:14, padding:'14px', border:`1px solid ${C.amb}44` }}>
          <Row>
            <span style={{ fontSize:20 }}>⏰</span>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>Reset suggested</div>
              <div style={{ fontSize:12, color:C.ink3 }}>You've been studying for 1h 47m</div>
            </div>
          </Row>
          <div style={{ marginTop:10, display:'flex', gap:8 }}>
            <div style={{ flex:1, background:C.g100, borderRadius:10, padding:'10px', textAlign:'center' }}>
              <span style={{ fontSize:13, fontWeight:700, color:C.wht }}>Start reset</span>
            </div>
            <div style={{ flex:1, background:C.wht, borderRadius:10, padding:'10px', textAlign:'center', border:`1px solid ${C.bdr}` }}>
              <span style={{ fontSize:13, fontWeight:600, color:C.ink2 }}>After task</span>
            </div>
          </div>
        </div>
      </Scroll>
    </PhoneFrame>
  );
}

// S3: Break Prompt
function P1_BreakPrompt() {
  return (
    <PhoneFrame>
      <NavBar title="Break Suggestion" back=""/>
      <Stack pad="20px 20px 20px" gap={14} style={{ flex:1 }}>
        <div style={{ background:C.m20, borderRadius:16, padding:'20px', textAlign:'center', border:`1px solid ${C.m100}` }}>
          <div style={{ fontSize:32 }}>🌿</div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginTop:8 }}>Time for a reset?</div>
          <div style={{ fontSize:14, color:C.ink3, marginTop:6, lineHeight:1.5 }}>
            You've been focused for 1h 47m. A short outdoor break can help you study longer.
          </div>
        </div>
        <div style={{ background:C.amb2, borderRadius:12, padding:'12px 16px' }}>
          <Row>
            <span style={{ fontSize:16 }}>⏱</span>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:700, color:C.ink }}>Total time: 7 minutes</div>
              <div style={{ fontSize:12, color:C.ink3 }}>2 min walk · 3 min reset · 2 min return</div>
            </div>
          </Row>
        </div>
        <div style={{ flex:1 }}/>
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          <GreenBtn>Start reset now</GreenBtn>
          <OutlineBtn>After this task</OutlineBtn>
          <GhostBtn color={C.sky}>Remind me in 15 min</GhostBtn>
          <GhostBtn>Skip today</GhostBtn>
        </div>
      </Stack>
    </PhoneFrame>
  );
}

// S4: Task Anchor
function P1_TaskAnchor() {
  return (
    <PhoneFrame>
      <NavBar title="Anchor your task" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginBottom:4 }}>What will you resume?</div>
          <div style={{ fontSize:14, color:C.ink3, lineHeight:1.5 }}>Save your place before you go — we'll show it when you return.</div>
        </div>
        <div style={{ border:`2px solid ${C.g100}`, borderRadius:14, padding:'16px', background:C.m20 }}>
          <div style={{ fontSize:12, fontWeight:600, color:C.g80, marginBottom:6 }}>I WILL RESUME…</div>
          <div style={{ fontSize:15, color:C.ink }}>Continue question 5 — double entry journal</div>
        </div>
        <div>
          <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:8 }}>SUGGESTIONS</div>
          {['Continue question 5','Finish section 2.3','Check formula mistake','Write summary paragraph'].map((s,i)=>(
            <div key={i} style={{ padding:'10px 12px', borderRadius:10, background:i===0?C.m20:C.wht, border:`1px solid ${i===0?C.g100:C.bdr}`, marginBottom:6, fontSize:14, color:C.ink, cursor:'pointer' }}>
              {s}
            </div>
          ))}
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>Save &amp; find reset spots</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S5: Location / Start Point
function P1_StartPoint() {
  return (
    <PhoneFrame>
      <NavBar title="Start point" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:18, fontWeight:800, color:C.ink, marginBottom:4 }}>Where are you starting from?</div>
          <div style={{ fontSize:13, color:C.ink3 }}>Used to estimate walk time to reset spots</div>
        </div>
        {[
          { icon:'🏛', label:'Library Entrance', sub:'Ground floor, main doors', checked:true },
          { icon:'📚', label:'Level 1 Study Area', sub:'Near the quiet zone', checked:false },
          { icon:'☕', label:'Cafe Side Entrance', sub:'West side of building', checked:false },
          { icon:'📍', label:'Use my location once', sub:'Location used for this session only', checked:false },
          { icon:'🗺', label:'Choose on map', sub:'Tap a start point', checked:false },
        ].map((o,i)=><OptionRow key={i} icon={o.icon} label={o.label} sub={o.sub} checked={o.checked}/>)}
        <div style={{ background:C.sky2, borderRadius:10, padding:'10px 14px', marginTop:4 }}>
          <div style={{ fontSize:12, color:C.sky, fontWeight:600 }}>🔒 Location is used only to find reset spots nearby. No background tracking.</div>
        </div>
        <GreenBtn>Find reset spots</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S6: Map + Spot Suggestions (KEY V1 SCREEN)
function P1_MapSpots() {
  return (
    <PhoneFrame>
      <NavBar title="Reset spots nearby" back=""/>
      <div style={{ padding:'0 16px', marginTop:12 }}>
        <MapPlaceholder h={160} pins={[{x:120,y:75,c:C.g100},{x:200,y:45,c:C.cor},{x:280,y:100,c:C.sky}]}/>
        <div style={{ display:'flex', gap:8, marginTop:8, justifyContent:'center' }}>
          <Tag bg={C.m20} color={C.g80}>🟢 Library Courtyard</Tag>
          <Tag bg={C.cor2} color={C.cor}>🔴 Garden Edge</Tag>
          <Tag bg={C.sky2} color={C.sky}>🔵 Covered Walkway</Tag>
        </div>
      </div>
      <Scroll pad="12px 16px 16px">
        {[
          { name:'Library Courtyard Shade', score:82, walk:'2 min', time:'7 min', tags:[{l:'Shade ✓',bg:C.m20,c:C.g100},{l:'Seating ✓',bg:C.m20,c:C.g80},{l:'Quiet',bg:C.sky2,c:C.sky}], selected:true },
          { name:'Garden Edge', score:71, walk:'3 min', time:'9 min', tags:[{l:'Part shade',bg:C.amb2,c:C.amb},{l:'Seating ✓',bg:C.m20,c:C.g80},{l:'Breezy',bg:C.sky2,c:C.sky}], selected:false },
          { name:'Covered Walkway Reset', score:65, walk:'1 min', time:'5 min', tags:[{l:'Covered ✓',bg:C.m20,c:C.g100},{l:'Standing only',bg:C.amb2,c:C.amb},{l:'Busy',bg:C.cor2,c:C.cor}], selected:false },
        ].map((s,i)=>(
          <div key={i} style={{ background:s.selected?C.m20:C.wht, borderRadius:14, padding:'14px', border:`2px solid ${s.selected?C.g100:C.bdr}`, marginBottom:8 }}>
            <Row style={{ justifyContent:'space-between', marginBottom:8 }}>
              <div>
                <div style={{ fontSize:15, fontWeight:700, color:C.ink }}>{s.name}</div>
                <div style={{ fontSize:12, color:C.ink3 }}>🚶 {s.walk} · ⏱ {s.time} total</div>
              </div>
              <ScoreRing score={s.score}/>
            </Row>
            <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
              {s.tags.map((t,j)=><Tag key={j} bg={t.bg} color={t.c}>{t.l}</Tag>)}
            </div>
          </div>
        ))}
      </Scroll>
    </PhoneFrame>
  );
}

// S7: Spot Detail (shows numeric score — key V1 issue identified in feedback)
function P1_SpotDetail() {
  return (
    <PhoneFrame>
      <NavBar title="Spot Detail" back="Spots"/>
      <Scroll>
        <div style={{ background:`linear-gradient(145deg,${C.m20},${C.m60})`, borderRadius:14, padding:'20px', textAlign:'center', border:`1px solid ${C.bdr}` }}>
          <div style={{ fontSize:22, fontWeight:800, color:C.ink }}>Library Courtyard Shade</div>
          <div style={{ fontSize:13, color:C.ink3, marginTop:2 }}>Near library entrance, courtyard benches</div>
          <div style={{ marginTop:14, display:'flex', justifyContent:'center' }}>
            <ScoreRing score={82}/>
          </div>
          <div style={{ fontSize:12, color:C.ink3, marginTop:8 }}>Comfort Score</div>
        </div>
        <Card>
          <div style={{ fontSize:14, fontWeight:700, color:C.ink, marginBottom:10 }}>Comfort details</div>
          <InfoRow icon="🌿" label="Shade" value="Confirmed ✓" vc={C.g100}/>
          <InfoRow icon="🪑" label="Seating" value="Available ✓" vc={C.g100}/>
          <InfoRow icon="🌬" label="Breeze" value="Light breeze"/>
          <InfoRow icon="🌡" label="Temperature" value="28°C" vc={C.amb}/>
          <InfoRow icon="👥" label="Crowd" value="Medium"/>
          <InfoRow icon="🔇" label="Noise" value="Quiet" vc={C.sky}/>
          <InfoRow icon="🚶" label="Walk time" value="2 min"/>
          <InfoRow icon="⏱" label="Total time" value="7 min" vc={C.g100}/>
        </Card>
        <div style={{ background:C.sky2, borderRadius:10, padding:'10px 14px' }}>
          <div style={{ fontSize:12, color:C.sky, fontWeight:600 }}>ℹ Sensor confidence: 74% — estimated from shade map and recent check-in</div>
        </div>
        <GreenBtn>Start reset here</GreenBtn>
      </Scroll>
    </PhoneFrame>
  );
}

// S8: Route Preview
function P1_RoutePreview() {
  return (
    <PhoneFrame>
      <NavBar title="Route" back="Spot"/>
      <Stack pad="16px" gap={14} style={{ flex:1 }}>
        <MapPlaceholder h={150} pins={[{x:60,y:110,c:C.g100},{x:250,y:40,c:C.cor}]}/>
        <Card>
          <div style={{ fontSize:14, fontWeight:700, color:C.ink, marginBottom:10 }}>Directions</div>
          {[
            { step:1, icon:'🚪', text:'Leave from library main entrance' },
            { step:2, icon:'➡️', text:'Turn right along the covered walkway' },
            { step:3, icon:'☕', text:'Pass the cafe on your left' },
            { step:4, icon:'🌿', text:'Shaded courtyard benches ahead' },
          ].map((s,i)=>(
            <Row key={i} style={{ gap:12, marginBottom:10 }}>
              <div style={{ width:28, height:28, borderRadius:14, background:i===0?C.g100:C.bdr, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <span style={{ fontSize:12, fontWeight:700, color:i===0?C.wht:C.ink3 }}>{s.step}</span>
              </div>
              <span style={{ fontSize:14, color:C.ink }}>{s.icon} {s.text}</span>
            </Row>
          ))}
        </Card>
        <div style={{ background:C.amb2, borderRadius:10, padding:'10px 14px' }}>
          <Row style={{ gap:8 }}>
            <span>⏱</span>
            <span style={{ fontSize:13, fontWeight:600, color:C.ink }}>~2 min walk · 3 min reset · 2 min back = 7 min total</span>
          </Row>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>I'm heading out now →</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S9: Nature Reset Timer
function P1_Timer() {
  return (
    <PhoneFrame>
      <div style={{ background:`linear-gradient(135deg,${C.g100},${C.g80})`, padding:'16px 20px 20px', flexShrink:0 }}>
        <Row style={{ justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontSize:13, fontWeight:700, color:`${C.wht}cc` }}>Nature Reset</span>
          <Tag bg="rgba(255,255,255,0.22)" color={C.wht}>Library Courtyard</Tag>
        </Row>
        <div style={{ marginTop:10, fontSize:12, color:`${C.wht}99` }}>Walk → <strong style={{ color:C.wht }}>Notice</strong> → Return</div>
      </div>
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'20px', gap:16 }}>
        <TimerCircle time="05:00" color={C.g80}/>
        <NaturePrompt text="Notice the breeze moving through the trees." bg={C.m20}/>
        <AnchorChip label="When I return:" value="Continue question 5 — double entry journal"/>
      </div>
      <div style={{ padding:'0 20px 20px', display:'flex', flexDirection:'column', gap:10 }}>
        <GreenBtn>Heading back early</GreenBtn>
        <GhostBtn>Need 2 more minutes?</GhostBtn>
      </div>
    </PhoneFrame>
  );
}

// S10: Return Cue
function P1_ReturnCue() {
  return (
    <PhoneFrame>
      <div style={{ background:`linear-gradient(135deg,${C.g100},${C.g80})`, padding:'24px 24px 22px', textAlign:'center', flexShrink:0 }}>
        <div style={{ fontSize:28 }}>🏃</div>
        <div style={{ fontSize:22, fontWeight:800, color:C.wht, marginTop:8 }}>Time to head back</div>
        <div style={{ fontSize:13, color:`${C.wht}bb`, marginTop:4 }}>Your reset is complete</div>
      </div>
      <Stack pad="20px" gap={12} style={{ flex:1 }}>
        <Card>
          <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:6 }}>RETURN ROUTE</div>
          <div style={{ fontSize:14, color:C.ink }}>🚶 About 2 min back to the library</div>
          <div style={{ fontSize:13, color:C.ink3, marginTop:4 }}>← Reverse route past the cafe, through main entrance</div>
        </Card>
        <AnchorChip label="Start here when you sit down:" value="Continue question 5 — double entry journal"/>
        <div style={{ flex:1 }}/>
        <GreenBtn>I'm back — resume study</GreenBtn>
        <div style={{ textAlign:'center' }}>
          <span style={{ fontSize:13, color:C.ink3 }}>Need 2 more minutes?</span>
        </div>
      </Stack>
    </PhoneFrame>
  );
}

// S11: Resume Focus
function P1_ResumeFocus() {
  return (
    <PhoneFrame>
      <Stack pad="24px" gap={18} style={{ flex:1, alignItems:'center' }}>
        <div style={{ textAlign:'center', paddingTop:8 }}>
          <div style={{ fontSize:36 }}>✅</div>
          <div style={{ fontSize:24, fontWeight:800, color:C.ink, marginTop:10 }}>Welcome back!</div>
          <div style={{ fontSize:14, color:C.ink3, marginTop:4 }}>Reset complete · 7 min total</div>
        </div>
        <div style={{ background:`linear-gradient(135deg,${C.m20},${C.m60})`, borderRadius:20, padding:'20px', width:'100%', border:`1.5px solid ${C.g100}`, textAlign:'center' }}>
          <div style={{ fontSize:11, fontWeight:700, color:C.g80, letterSpacing:1, marginBottom:10 }}>START HERE</div>
          <div style={{ fontSize:18, fontWeight:800, color:C.ink }}>Continue question 5</div>
          <div style={{ fontSize:14, color:C.ink3, marginTop:4 }}>Double entry journal exercise</div>
        </div>
        <div style={{ flex:1 }}/>
        <div style={{ width:'100%', display:'flex', flexDirection:'column', gap:10 }}>
          <GreenBtn icon="⏱">Start 25-min focus session</GreenBtn>
          <GhostBtn color={C.ink3}>Continue without timer</GhostBtn>
        </div>
      </Stack>
    </PhoneFrame>
  );
}

// S12: Indoor Fallback
function P1_IndoorFallback() {
  return (
    <PhoneFrame>
      <NavBar title="Indoor Reset" back="Spots"/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div style={{ background:C.cor2, borderRadius:14, padding:'14px 16px', border:`1px solid ${C.cor}44` }}>
          <Row style={{ gap:10, marginBottom:4 }}>
            <span>☀️</span>
            <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>Outdoor conditions are warm</div>
          </Row>
          <div style={{ fontSize:13, color:C.ink3 }}>Heat: 34°C · Limited shade · Low seating availability</div>
        </div>
        <div>
          <div style={{ fontSize:18, fontWeight:800, color:C.ink, marginBottom:4 }}>Stay inside reset</div>
          <div style={{ fontSize:14, color:C.ink3 }}>Still connect with nature from inside the library.</div>
        </div>
        <Card>
          <Row style={{ marginBottom:10 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:C.sky2, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>🪟</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:15, fontWeight:700, color:C.ink }}>Window Reset</div>
              <div style={{ fontSize:12, color:C.ink3 }}>Library Level 1 — North window seats</div>
            </div>
            <div style={{ fontSize:13, fontWeight:700, color:C.g100 }}>5 min</div>
          </Row>
          <Tag bg={C.sky2} color={C.sky}>Indoor seating</Tag>
          {'  '}
          <Tag bg={C.m20} color={C.g80}>Nature view</Tag>
        </Card>
        <NaturePrompt text="Look outside and notice one tree, cloud, or patch of shade." bg={C.m20}/>
        <div style={{ flex:1 }}/>
        <GreenBtn>Start indoor reset</GreenBtn>
        <GhostBtn color={C.sky}>Try outdoor spots again</GhostBtn>
      </Stack>
    </PhoneFrame>
  );
}

Object.assign(window, {
  P1_Welcome, P1_StudySession, P1_BreakPrompt, P1_TaskAnchor,
  P1_StartPoint, P1_MapSpots, P1_SpotDetail, P1_RoutePreview,
  P1_Timer, P1_ReturnCue, P1_ResumeFocus, P1_IndoorFallback,
});
