// ============================================================
// PROTOTYPE 2 — Study-Flow First Reset (V2)
// 12 screens: no map, plain labels (Good now/Warm), one rec
// ============================================================

// S1: Start Focus
function P2_StartFocus() {
  return (
    <PhoneFrame>
      <Stack pad="24px" gap={20} style={{ flex:1 }}>
        <AppLogo size={40}/>
        <div>
          <div style={{ fontSize:26, fontWeight:800, color:C.ink, lineHeight:1.2 }}>Study first,<br/>break when ready</div>
          <div style={{ fontSize:14, color:C.ink3, marginTop:8, lineHeight:1.5 }}>
            Canopy Pause protects your study flow. We suggest breaks — you decide when.
          </div>
        </div>
        <div style={{ background:C.m20, borderRadius:16, padding:'16px', border:`1px solid ${C.bdr}` }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.g80, marginBottom:6 }}>PRIVACY NOTE</div>
          <div style={{ fontSize:13, color:C.ink2, lineHeight:1.5 }}>
            🔒 Can be used without background location tracking. Location used only when you ask for a spot suggestion.
          </div>
        </div>
        <div style={{ flex:1 }}/>
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          <GreenBtn icon="▶">Start focus session</GreenBtn>
          <OutlineBtn>Plan a reset for later</OutlineBtn>
          <GhostBtn>Use without location</GhostBtn>
        </div>
      </Stack>
    </PhoneFrame>
  );
}

// S2: Study Session (no numeric score, no map)
function P2_StudySession() {
  return (
    <PhoneFrame>
      <NavBar title="Focus Session" right="Skip"/>
      <Scroll>
        {/* Timer */}
        <Card style={{ background:`linear-gradient(135deg,${C.g100},${C.g80})`, border:'none' }}>
          <div style={{ color:`${C.wht}88`, fontSize:11, fontWeight:700, letterSpacing:1, marginBottom:4 }}>FOCUS TIME</div>
          <div style={{ fontSize:42, fontWeight:800, color:C.wht, letterSpacing:-1 }}>1:47:23</div>
          <div style={{ marginTop:10, display:'flex', gap:8 }}>
            <div style={{ flex:1, background:'rgba(255,255,255,0.15)', borderRadius:8, padding:'8px 10px' }}>
              <div style={{ fontSize:11, color:`${C.wht}88` }}>TASK</div>
              <div style={{ fontSize:13, fontWeight:600, color:C.wht }}>Questions 1–10</div>
            </div>
            <div style={{ background:'rgba(255,255,255,0.15)', borderRadius:8, padding:'8px 10px' }}>
              <div style={{ fontSize:11, color:`${C.wht}88` }}>ENERGY</div>
              <div style={{ fontSize:13, fontWeight:600, color:C.wht }}>Low 😓</div>
            </div>
          </div>
        </Card>
        {/* Nearby status — plain label, no map */}
        <Card>
          <Row style={{ justifyContent:'space-between' }}>
            <div>
              <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>Outdoor conditions</div>
              <div style={{ fontSize:12, color:C.ink3 }}>Near library · Updated 3 min ago</div>
            </div>
            <Badge color={C.g80}>Good now</Badge>
          </Row>
          <div style={{ marginTop:10, display:'flex', gap:6, flexWrap:'wrap' }}>
            <Tag>🌿 Shaded spots free</Tag>
            <Tag bg={C.sky2} color={C.sky}>🌬 Light breeze</Tag>
            <Tag bg={C.amb2} color={C.amb}>🌡 28°C</Tag>
          </div>
        </Card>
        {/* Soft break suggestion */}
        <div style={{ background:C.m20, borderRadius:14, padding:'14px 16px', border:`1px solid ${C.m100}` }}>
          <div style={{ fontSize:15, fontWeight:700, color:C.ink, marginBottom:4 }}>Ready for a short reset?</div>
          <div style={{ fontSize:13, color:C.ink3, marginBottom:10, lineHeight:1.5 }}>A 7-min shaded break includes walking, reset, and return.</div>
          <Row style={{ gap:8 }}>
            <div style={{ flex:1, background:C.g100, borderRadius:10, padding:'11px', textAlign:'center' }}>
              <span style={{ fontSize:13, fontWeight:700, color:C.wht }}>Start reset</span>
            </div>
            <div style={{ flex:1, background:C.wht, borderRadius:10, padding:'11px', textAlign:'center', border:`1px solid ${C.bdr}` }}>
              <span style={{ fontSize:13, fontWeight:600, color:C.ink2 }}>After this task</span>
            </div>
          </Row>
        </div>
      </Scroll>
    </PhoneFrame>
  );
}

// S3: Gentle Break Prompt (softer wording than V1)
function P2_GentlePrompt() {
  return (
    <PhoneFrame>
      <NavBar title="Reset suggestion" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div style={{ background:C.m20, borderRadius:18, padding:'22px', textAlign:'center', border:`1px solid ${C.bdr}` }}>
          <div style={{ fontSize:36 }}>🌿</div>
          <div style={{ fontSize:21, fontWeight:800, color:C.ink, marginTop:8 }}>Ready for a short reset?</div>
          <div style={{ fontSize:14, color:C.ink3, marginTop:6, lineHeight:1.5 }}>
            You choose when to go. The app just shows you where and keeps it short.
          </div>
        </div>
        <div style={{ background:C.amb2, borderRadius:12, padding:'12px 16px' }}>
          <Row>
            <span style={{ fontSize:16 }}>⏱</span>
            <div>
              <div style={{ fontSize:13, fontWeight:700, color:C.ink }}>Total reset time: 7 minutes</div>
              <div style={{ fontSize:12, color:C.ink3 }}>Includes walking there and back</div>
            </div>
          </Row>
        </div>
        <div style={{ flex:1 }}/>
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          <GreenBtn>Start reset</GreenBtn>
          <OutlineBtn>After this task</OutlineBtn>
          <GhostBtn color={C.sky}>Remind me in 15 min</GhostBtn>
          <GhostBtn>Skip today</GhostBtn>
        </div>
      </Stack>
    </PhoneFrame>
  );
}

// S4: Task Anchor — "My next step is..."
function P2_TaskAnchor() {
  return (
    <PhoneFrame>
      <NavBar title="Save your next step" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginBottom:4 }}>My next step is…</div>
          <div style={{ fontSize:14, color:C.ink3, lineHeight:1.5 }}>This shows on your return so you can restart quickly.</div>
        </div>
        {/* Input */}
        <div style={{ border:`2px solid ${C.g100}`, borderRadius:14, padding:'16px', background:C.m20 }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.g80, marginBottom:6 }}>MY NEXT STEP IS…</div>
          <div style={{ fontSize:15, color:C.ink }}>Continue question 5</div>
        </div>
        {/* Use last */}
        <div style={{ background:C.wht, borderRadius:12, padding:'12px 14px', border:`1px solid ${C.bdr}` }}>
          <div style={{ fontSize:12, color:C.ink3 }}>Last used: <span style={{ fontWeight:600, color:C.g80 }}>Finish article summary</span></div>
          <div style={{ fontSize:12, color:C.sky, fontWeight:600, marginTop:4, cursor:'pointer' }}>Use last anchor →</div>
        </div>
        <div>
          <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:8 }}>EXAMPLES</div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
            {['Continue question 5','Finish section 2.3','Rerun login test','Check formula','Write summary'].map((s,i)=>(
              <div key={i} style={{ background:C.m20, borderRadius:20, padding:'6px 12px', border:`1px solid ${C.bdr}`, fontSize:12, color:C.g80, cursor:'pointer', fontWeight:500 }}>{s}</div>
            ))}
          </div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>Save &amp; find reset</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S5: Start Point + Privacy
function P2_StartPoint() {
  return (
    <PhoneFrame>
      <NavBar title="Start point" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:18, fontWeight:800, color:C.ink, marginBottom:4 }}>Where are you?</div>
          <div style={{ fontSize:13, color:C.ink3 }}>Select once to estimate walk time</div>
        </div>
        {[
          { icon:'🏛', label:'Library Entrance', sub:'Ground floor, main doors', checked:true },
          { icon:'📚', label:'Level 1 Study Area', sub:'Near the quiet zone', checked:false },
          { icon:'☕', label:'Cafe Side Entrance', sub:'West side', checked:false },
          { icon:'📍', label:'Use location once', sub:'Temporary, for this session only', checked:false },
        ].map((o,i)=><OptionRow key={i} icon={o.icon} label={o.label} sub={o.sub} checked={o.checked}/>)}
        <div style={{ background:C.sky2, borderRadius:12, padding:'12px 14px' }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.sky, marginBottom:4 }}>🔒 Privacy</div>
          <div style={{ fontSize:12, color:C.ink2, lineHeight:1.5 }}>Location is used only to find nearby spots. No background tracking. No data stored.</div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>Find my reset</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S6: One Recommended Reset (key V2 change: ONE card, no map, plain labels)
function P2_Recommendation() {
  return (
    <PhoneFrame>
      <NavBar title="Your reset" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <Row style={{ justifyContent:'space-between' }}>
          <div style={{ fontSize:18, fontWeight:800, color:C.ink }}>Recommended reset</div>
          <Badge color={C.g80}>Good now</Badge>
        </Row>
        {/* SINGLE recommendation card — V2 key change */}
        <Card style={{ border:`2px solid ${C.g100}` }}>
          <Row style={{ justifyContent:'space-between', marginBottom:10 }}>
            <div>
              <div style={{ fontSize:18, fontWeight:800, color:C.ink }}>Library Courtyard Shade</div>
              <div style={{ fontSize:13, color:C.ink3, marginTop:2 }}>Near main entrance · South side</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize:20, fontWeight:800, color:C.g100 }}>7 min</div>
              <div style={{ fontSize:11, color:C.ink3 }}>total</div>
            </div>
          </Row>
          <div style={{ background:C.m20, borderRadius:8, padding:'8px 12px', marginBottom:10 }}>
            <div style={{ fontSize:12, color:C.ink2 }}>⏱ 2 min walk · 3 min reset · 2 min return</div>
          </div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
            <Tag>🌿 Shade confirmed</Tag>
            <Tag bg={C.m20}>🪑 Seating likely</Tag>
            <Tag bg={C.sky2} color={C.sky}>🌬 Light breeze</Tag>
            <Tag bg={C.amb2} color={C.amb}>👥 Medium crowd</Tag>
          </div>
        </Card>
        <AnchorChip label="When I return:" value="Continue question 5"/>
        <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
          <div style={{ fontSize:12, color:C.ink3, textAlign:'center' }}>More options</div>
          <Row style={{ gap:8 }}>
            <div style={{ flex:1, borderRadius:10, padding:'10px', border:`1px solid ${C.bdr}`, textAlign:'center', cursor:'pointer' }}>
              <div style={{ fontSize:12, fontWeight:600, color:C.ink2 }}>🗺 View route</div>
            </div>
            <div style={{ flex:1, borderRadius:10, padding:'10px', border:`1px solid ${C.bdr}`, textAlign:'center', cursor:'pointer' }}>
              <div style={{ fontSize:12, fontWeight:600, color:C.ink2 }}>📍 More spots</div>
            </div>
            <div style={{ flex:1, borderRadius:10, padding:'10px', border:`1px solid ${C.bdr}`, textAlign:'center', cursor:'pointer' }}>
              <div style={{ fontSize:12, fontWeight:600, color:C.sky }}>🪟 Window reset</div>
            </div>
          </Row>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>Start reset → 7 min</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S7: Simple Route (landmark directions, no map)
function P2_SimpleRoute() {
  return (
    <PhoneFrame>
      <NavBar title="Get there" back="Reset"/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div style={{ background:C.m20, borderRadius:14, padding:'14px', border:`1px solid ${C.bdr}` }}>
          <Row style={{ gap:10 }}>
            <span style={{ fontSize:24 }}>🚶</span>
            <div>
              <div style={{ fontSize:16, fontWeight:700, color:C.ink }}>~2 min walk</div>
              <div style={{ fontSize:13, color:C.ink3 }}>Library Entrance → Courtyard</div>
            </div>
          </Row>
        </div>
        <Card>
          <div style={{ fontSize:14, fontWeight:700, color:C.ink, marginBottom:12 }}>Route</div>
          {[
            { n:'Start', icon:'🏛', text:'Exit library main entrance' },
            { n:'1', icon:'➡', text:'Turn right along covered walkway' },
            { n:'2', icon:'☕', text:'Past the cafe (left side)' },
            { n:'3', icon:'🌿', text:'You\'re at the courtyard benches' },
          ].map((s,i)=>(
            <Row key={i} style={{ gap:12, marginBottom:i<3?10:0, paddingBottom:i<3?10:0, borderBottom:i<3?`1px solid ${C.bdr}`:'none' }}>
              <div style={{ width:28, height:28, borderRadius:14, background:i===0?C.g100:C.m60, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <span style={{ fontSize:11, fontWeight:700, color:i===0?C.wht:C.g100 }}>{s.n}</span>
              </div>
              <span style={{ fontSize:14, color:C.ink }}>{s.icon} {s.text}</span>
            </Row>
          ))}
        </Card>
        <div style={{ background:C.sky2, borderRadius:12, padding:'10px 14px' }}>
          <div style={{ fontSize:12, color:C.sky, fontWeight:600 }}>🪟 Use indoor reset instead →</div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>I'm heading out now</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S8: Nature Reset Timer
function P2_Timer() {
  return (
    <PhoneFrame>
      <div style={{ background:`linear-gradient(135deg,${C.g100},${C.g80})`, padding:'16px 20px 20px', flexShrink:0 }}>
        <Row style={{ justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontSize:13, fontWeight:700, color:`${C.wht}cc` }}>Canopy Pause</span>
          <Tag bg="rgba(255,255,255,0.22)" color={C.wht}>Library Courtyard</Tag>
        </Row>
        <div style={{ marginTop:10, fontSize:12, color:`${C.wht}99` }}>Walk → <strong style={{ color:C.wht }}>Notice</strong> → Return</div>
      </div>
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'20px', gap:16 }}>
        <TimerCircle time="03:00" color={C.g80}/>
        <NaturePrompt text="Notice the breeze moving through the trees." bg={C.m20}/>
        <AnchorChip label="When I return:" value="Continue question 5"/>
      </div>
      <div style={{ padding:'0 20px 20px', display:'flex', flexDirection:'column', gap:10 }}>
        <GreenBtn>Heading back early</GreenBtn>
        <GhostBtn>Need 2 more minutes?</GhostBtn>
      </div>
    </PhoneFrame>
  );
}

// S9: Return Cue
function P2_ReturnCue() {
  return (
    <PhoneFrame>
      <NavBar title="Time to head back" back=""/>
      <Stack pad="24px" gap={16} style={{ flex:1 }}>
        <div style={{ background:C.m20, borderRadius:18, padding:'20px', textAlign:'center', border:`1px solid ${C.m100}` }}>
          <div style={{ fontSize:32 }}>🏃</div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginTop:8 }}>Reset complete</div>
          <div style={{ fontSize:14, color:C.ink3, marginTop:4 }}>About 2 min back to the library</div>
        </div>
        <Card>
          <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:6 }}>RETURN ROUTE</div>
          <div style={{ fontSize:14, color:C.ink }}>← Reverse route · Past cafe · Library entrance</div>
          <div style={{ fontSize:12, color:C.ink3, marginTop:4 }}>~2 min walk</div>
        </Card>
        <AnchorChip label="Start here when you're back:" value="Continue question 5"/>
        <div style={{ flex:1 }}/>
        <GreenBtn>I'm back — resume study</GreenBtn>
        <div style={{ textAlign:'center' }}>
          <span style={{ fontSize:13, color:C.ink3 }}>Need 2 more minutes? →</span>
        </div>
      </Stack>
    </PhoneFrame>
  );
}

// S10: Resume Study
function P2_ResumeStudy() {
  return (
    <PhoneFrame>
      <Stack pad="24px" gap={18} style={{ flex:1, alignItems:'center' }}>
        <div style={{ textAlign:'center', paddingTop:8 }}>
          <div style={{ fontSize:36 }}>✅</div>
          <div style={{ fontSize:24, fontWeight:800, color:C.ink, marginTop:10 }}>Welcome back!</div>
          <div style={{ fontSize:14, color:C.ink3, marginTop:4 }}>7 min reset complete</div>
        </div>
        <div style={{ background:`linear-gradient(135deg,${C.m20},${C.m60})`, borderRadius:20, padding:'22px', width:'100%', border:`2px solid ${C.g100}`, textAlign:'center' }}>
          <div style={{ fontSize:11, fontWeight:700, color:C.g80, letterSpacing:1.5, marginBottom:8 }}>RESUME NOW</div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink }}>Continue question 5</div>
          <div style={{ fontSize:13, color:C.ink3, marginTop:4 }}>Double entry journal</div>
        </div>
        <div style={{ flex:1 }}/>
        <div style={{ width:'100%', display:'flex', flexDirection:'column', gap:10 }}>
          <GreenBtn icon="⏱">Start 25-min focus session</GreenBtn>
          <GhostBtn>Continue without timer</GhostBtn>
        </div>
      </Stack>
    </PhoneFrame>
  );
}

// S11: Indoor / Window Reset
function P2_IndoorReset() {
  return (
    <PhoneFrame>
      <NavBar title="Indoor Reset" back="Options"/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div style={{ background:C.amb2, borderRadius:14, padding:'14px', border:`1px solid ${C.amb}44` }}>
          <Row style={{ gap:8 }}>
            <span style={{ fontSize:20 }}>☀️</span>
            <div>
              <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>Outdoor is warm right now</div>
              <div style={{ fontSize:13, color:C.ink3 }}>34°C · Limited shade outside</div>
            </div>
          </Row>
        </div>
        <Card style={{ border:`2px solid ${C.sky}` }}>
          <Row style={{ gap:12, marginBottom:10 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:C.sky2, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>🪟</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:16, fontWeight:700, color:C.ink }}>Window Reset</div>
              <div style={{ fontSize:12, color:C.ink3 }}>Level 1 north-facing window seats</div>
            </div>
            <div>
              <div style={{ fontSize:16, fontWeight:800, color:C.g100 }}>5 min</div>
              <div style={{ fontSize:11, color:C.ink3 }}>total</div>
            </div>
          </Row>
          <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
            <Tag bg={C.sky2} color={C.sky}>🪑 Indoor seating</Tag>
            <Tag bg={C.m20} color={C.g80}>🌿 Nature view</Tag>
            <Tag bg={C.wht}>🌡 Air-conditioned</Tag>
          </div>
        </Card>
        <NaturePrompt text="Look outside and notice one tree, cloud, or patch of shade." bg={C.m20}/>
        <AnchorChip label="When I return:" value="Continue question 5"/>
        <div style={{ flex:1 }}/>
        <GreenBtn>Start indoor reset</GreenBtn>
        <GhostBtn color={C.sky}>Try an outdoor spot instead</GhostBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S12: Group Entry (basic, secondary flow in V2)
function P2_GroupEntry() {
  return (
    <PhoneFrame>
      <NavBar title="Group Reset" back="Session"/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginBottom:4 }}>Group study break</div>
          <div style={{ fontSize:14, color:C.ink3, lineHeight:1.5 }}>Find a spot that works for everyone and share the return timer.</div>
        </div>
        <Card>
          <div style={{ fontSize:14, fontWeight:700, color:C.ink, marginBottom:12 }}>Group setup</div>
          <div style={{ marginBottom:12 }}>
            <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:6 }}>GROUP SIZE</div>
            <Row style={{ gap:8 }}>
              {[2,3,4,'5+'].map((n,i)=>(
                <div key={i} style={{ flex:1, borderRadius:10, padding:'10px', border:`2px solid ${i===1?C.g100:C.bdr}`, textAlign:'center', background:i===1?C.m20:C.wht, cursor:'pointer' }}>
                  <span style={{ fontSize:14, fontWeight:700, color:i===1?C.g100:C.ink }}>{n}</span>
                </div>
              ))}
            </Row>
          </div>
          <div>
            <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:6 }}>BREAK LENGTH</div>
            <Row style={{ gap:8 }}>
              {['5 min','7 min','10 min'].map((n,i)=>(
                <div key={i} style={{ flex:1, borderRadius:10, padding:'10px', border:`2px solid ${i===1?C.g100:C.bdr}`, textAlign:'center', background:i===1?C.m20:C.wht, cursor:'pointer' }}>
                  <span style={{ fontSize:13, fontWeight:600, color:i===1?C.g100:C.ink }}>{n}</span>
                </div>
              ))}
            </Row>
          </div>
        </Card>
        <div style={{ border:`1.5px solid ${C.bdr}`, borderRadius:12, padding:'12px 14px', background:C.wht }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:4 }}>GROUP NEXT TASK</div>
          <div style={{ fontSize:14, color:C.ink }}>Review slides 12–15 together</div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>Find group spot</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

Object.assign(window, {
  P2_StartFocus, P2_StudySession, P2_GentlePrompt, P2_TaskAnchor,
  P2_StartPoint, P2_Recommendation, P2_SimpleRoute, P2_Timer,
  P2_ReturnCue, P2_ResumeStudy, P2_IndoorReset, P2_GroupEntry,
});
