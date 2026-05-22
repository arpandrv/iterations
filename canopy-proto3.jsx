// ============================================================
// PROTOTYPE 3 — One-Tap Smart Reset (V3)
// 10 screens: "Best reset right now", journey stages, trust tags
// ============================================================

// S1: Focus Session — "Pause after this task"
function P3_FocusSession() {
  return (
    <PhoneFrame>
      <Stack pad="0" gap={0} style={{ flex:1 }}>
        {/* Header card */}
        <div style={{ background:`linear-gradient(160deg,${C.g100},${C.g80})`, padding:'20px 20px 24px' }}>
          <AppLogo size={36}/>
          <div style={{ marginTop:16, display:'flex', alignItems:'baseline', gap:8 }}>
            <div style={{ fontSize:44, fontWeight:800, color:C.wht, letterSpacing:-2 }}>1:47</div>
            <div style={{ fontSize:14, color:`${C.wht}99` }}>hours focused</div>
          </div>
          <div style={{ background:'rgba(255,255,255,0.15)', borderRadius:10, padding:'8px 12px', marginTop:8 }}>
            <div style={{ fontSize:11, color:`${C.wht}88` }}>CURRENT TASK</div>
            <div style={{ fontSize:14, fontWeight:600, color:C.wht }}>Accounting — Questions 1–10</div>
          </div>
        </div>
        <Scroll pad="16px">
          {/* Smart suggestion */}
          <div style={{ background:C.m20, borderRadius:14, padding:'14px 16px', border:`1.5px solid ${C.g100}` }}>
            <Row style={{ justifyContent:'space-between', marginBottom:6 }}>
              <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>Pause after this task?</div>
              <Badge color={C.g80}>Good now</Badge>
            </Row>
            <div style={{ fontSize:13, color:C.ink3, marginBottom:10 }}>Reset spot ready nearby · 7 min total</div>
            <Row style={{ gap:8 }}>
              <div style={{ flex:1, background:C.g100, borderRadius:10, padding:'11px', textAlign:'center', cursor:'pointer' }}>
                <span style={{ fontSize:13, fontWeight:700, color:C.wht }}>Start reset</span>
              </div>
              <div style={{ flex:1, background:C.wht, borderRadius:10, padding:'11px', textAlign:'center', border:`1px solid ${C.bdr}`, cursor:'pointer' }}>
                <span style={{ fontSize:13, fontWeight:600, color:C.ink2 }}>Skip today</span>
              </div>
            </Row>
          </div>
          {/* Nearby info */}
          <Card>
            <div style={{ fontSize:13, fontWeight:700, color:C.ink, marginBottom:8 }}>Nearby: Library Entrance</div>
            <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
              <Tag>🌿 Shaded spots</Tag>
              <Tag bg={C.m20}>🌬 Light breeze</Tag>
              <Tag bg={C.amb2} color={C.amb}>🌡 28°C</Tag>
              <Tag bg={C.sky2} color={C.sky}>🚶 2 min walk</Tag>
            </div>
          </Card>
        </Scroll>
      </Stack>
    </PhoneFrame>
  );
}

// S2: Task Anchor — "Save your next step"
function P3_TaskAnchor() {
  return (
    <PhoneFrame>
      <NavBar title="Save your next step" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginBottom:4 }}>Before you go</div>
          <div style={{ fontSize:14, color:C.ink3, lineHeight:1.5 }}>Save one clear next step. We'll show it when you return so you don't lose your thread.</div>
        </div>
        <div style={{ border:`2px solid ${C.g100}`, borderRadius:14, padding:'16px', background:C.m20 }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.g80, marginBottom:8 }}>I WILL RESUME…</div>
          <div style={{ fontSize:16, color:C.ink, fontWeight:500 }}>Continue question 5</div>
        </div>
        <div>
          <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:8 }}>QUICK EXAMPLES</div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
            {['Continue q.5','Finish sect 2.3','Rerun test','Check formula','Write summary'].map((s,i)=>(
              <div key={i} style={{ background:C.m20, borderRadius:20, padding:'6px 12px', border:`1px solid ${C.bdr}`, fontSize:12, color:C.g80, fontWeight:500, cursor:'pointer' }}>{s}</div>
            ))}
          </div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>Save &amp; find reset</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S3: Smart Reset Recommendation — "Best reset right now" (KEY V3 SCREEN)
function P3_SmartRec() {
  return (
    <PhoneFrame>
      <NavBar title="Your reset" back=""/>
      <Stack pad="20px" gap={12} style={{ flex:1 }}>
        {/* Smart badge */}
        <Row>
          <div style={{ background:C.g100, borderRadius:20, padding:'6px 14px 6px 10px', display:'flex', gap:6, alignItems:'center' }}>
            <span style={{ fontSize:14 }}>✨</span>
            <span style={{ fontSize:13, fontWeight:700, color:C.wht }}>Best reset right now</span>
          </div>
        </Row>
        {/* Main card */}
        <Card style={{ border:`2px solid ${C.g100}`, padding:'18px' }}>
          <Row style={{ justifyContent:'space-between', marginBottom:10 }}>
            <div>
              <div style={{ fontSize:20, fontWeight:800, color:C.ink }}>Library Courtyard</div>
              <div style={{ fontSize:13, color:C.ink3 }}>Shaded benches · South side</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize:24, fontWeight:800, color:C.g100 }}>7 min</div>
              <div style={{ fontSize:11, color:C.ink3 }}>total</div>
            </div>
          </Row>
          {/* Time breakdown */}
          <div style={{ background:C.m20, borderRadius:10, padding:'10px 12px', marginBottom:10 }}>
            <Row style={{ justifyContent:'space-between' }}>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize:16, fontWeight:800, color:C.sky }}>2m</div>
                <div style={{ fontSize:11, color:C.ink3 }}>walk</div>
              </div>
              <div style={{ fontSize:14, color:C.bdr }}>→</div>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize:16, fontWeight:800, color:C.g100 }}>3m</div>
                <div style={{ fontSize:11, color:C.ink3 }}>reset</div>
              </div>
              <div style={{ fontSize:14, color:C.bdr }}>→</div>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize:16, fontWeight:800, color:C.sky }}>2m</div>
                <div style={{ fontSize:11, color:C.ink3 }}>return</div>
              </div>
            </Row>
          </div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
            <Tag>🌿 Shade confirmed</Tag>
            <Tag bg={C.m20}>🪑 Seating likely</Tag>
            <Tag bg={C.sky2} color={C.sky}>🌬 Light breeze</Tag>
            <Tag bg={C.amb2} color={C.amb}>👥 Medium crowd</Tag>
            <Tag bg={C.wht} color={C.ink3}>🔇 Low noise</Tag>
          </div>
          <div style={{ marginTop:10, borderTop:`1px solid ${C.bdr}`, paddingTop:8 }}>
            <div style={{ fontSize:12, color:C.ink3 }}>
              ✓ <span style={{ fontWeight:600 }}>Checked recently</span> · Prototype estimate
            </div>
          </div>
        </Card>
        <AnchorChip label="When I return:" value="Continue question 5"/>
        <div style={{ display:'flex', gap:8 }}>
          {['Why this spot?','🪟 Window reset','📍 Change start'].map((a,i)=>(
            <div key={i} style={{ flex:1, borderRadius:10, padding:'9px 6px', border:`1px solid ${C.bdr}`, textAlign:'center', cursor:'pointer', background:C.wht }}>
              <span style={{ fontSize:11, fontWeight:600, color:C.ink3 }}>{a}</span>
            </div>
          ))}
        </div>
        <GreenBtn>Start reset journey →</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S4: Why This Spot?
function P3_WhyThisSpot() {
  return (
    <PhoneFrame>
      <NavBar title="Why this spot?" back="Reset"/>
      <Scroll>
        <div style={{ background:C.m20, borderRadius:14, padding:'14px 16px', border:`1px solid ${C.bdr}` }}>
          <div style={{ fontSize:14, fontWeight:700, color:C.ink, marginBottom:4 }}>Library Courtyard Shade</div>
          <div style={{ fontSize:13, color:C.ink3 }}>Recommended because it best matches your current conditions</div>
        </div>
        <Card>
          <div style={{ fontSize:14, fontWeight:700, color:C.ink, marginBottom:10 }}>Comfort factors</div>
          <InfoRow icon="🌿" label="Shade" value="Strong — confirmed ✓" vc={C.g100}/>
          <InfoRow icon="🪑" label="Seating" value="Likely available" vc={C.g80}/>
          <InfoRow icon="🌡" label="Temperature" value="28°C — manageable" vc={C.ink}/>
          <InfoRow icon="🌬" label="Breeze" value="Light breeze ✓" vc={C.sky}/>
          <InfoRow icon="👥" label="Crowd" value="Medium" vc={C.ink}/>
          <InfoRow icon="🔇" label="Noise" value="Low" vc={C.sky}/>
          <InfoRow icon="👁" label="Visibility" value="Safe, open space" vc={C.ink}/>
          <InfoRow icon="🚶" label="Walk time" value="~2 min" vc={C.ink}/>
          <InfoRow icon="⏱" label="Total time" value="7 min" vc={C.g100}/>
        </Card>
        <div style={{ background:C.sky2, borderRadius:12, padding:'12px 14px' }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.sky, marginBottom:4 }}>Data note</div>
          <div style={{ fontSize:12, color:C.ink2, lineHeight:1.5 }}>Shade, seating and crowd information is a <strong>prototype estimate</strong> based on campus shade maps and recent spot feedback. Not live sensor data.</div>
        </div>
        <GreenBtn>Start reset journey</GreenBtn>
      </Scroll>
    </PhoneFrame>
  );
}

// S5: Reset Journey — Walk → Notice → Return stages
function P3_ResetJourney() {
  return (
    <PhoneFrame>
      <NavBar title="Reset Journey" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <ProgressSteps steps={['Walk','Notice','Return']} cur={0}/>
        <Card style={{ border:`2px solid ${C.sky}`, background:C.sky2 }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.sky, marginBottom:8 }}>NOW → WALK</div>
          <div style={{ fontSize:18, fontWeight:800, color:C.ink, marginBottom:4 }}>Head to Library Courtyard</div>
          <div style={{ fontSize:13, color:C.ink2, lineHeight:1.5, marginBottom:10 }}>
            Leave library main entrance → Right along covered walkway → Past the cafe → Shaded courtyard benches
          </div>
          <Tag bg={C.sky2} color={C.sky}>🚶 ~2 min walk</Tag>
        </Card>
        <Card>
          <div style={{ fontSize:12, fontWeight:600, color:C.ink3, marginBottom:4 }}>NEXT → NATURE RESET</div>
          <Row>
            <span style={{ fontSize:16 }}>🌿</span>
            <div>
              <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>3 min nature reset</div>
              <div style={{ fontSize:12, color:C.ink3 }}>At the shaded courtyard benches</div>
            </div>
          </Row>
        </Card>
        <Card>
          <div style={{ fontSize:12, fontWeight:600, color:C.ink3, marginBottom:4 }}>THEN → RETURN</div>
          <Row>
            <span style={{ fontSize:16 }}>🏃</span>
            <div>
              <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>2 min return walk</div>
              <div style={{ fontSize:12, color:C.ink3 }}>Back to library entrance</div>
            </div>
          </Row>
        </Card>
        <div style={{ background:C.sky2, borderRadius:12, padding:'10px 14px' }}>
          <div style={{ fontSize:12, color:C.sky, fontWeight:600 }}>🪟 Switch to Indoor Nature Reset →</div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>I'm at the spot ✓</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S6: Nature Reset Timer
function P3_Timer() {
  return (
    <PhoneFrame>
      <div style={{ background:`linear-gradient(135deg,${C.g100},${C.g80})`, padding:'16px 20px 20px', flexShrink:0 }}>
        <ProgressSteps steps={['Walk','Notice','Return']} cur={1}/>
        <div style={{ marginTop:10 }}>
          <Tag bg="rgba(255,255,255,0.22)" color={C.wht}>Library Courtyard</Tag>
        </div>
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

// S7: Return Cue
function P3_ReturnCue() {
  return (
    <PhoneFrame>
      <Stack pad="0" gap={0} style={{ flex:1 }}>
        <div style={{ background:`linear-gradient(160deg,${C.g80},${C.g60})`, padding:'28px 24px 24px', textAlign:'center' }}>
          <ProgressSteps steps={['Walk','Notice','Return']} cur={2}/>
          <div style={{ fontSize:28, fontWeight:800, color:C.wht, marginTop:12 }}>Time to head back</div>
          <div style={{ fontSize:14, color:`${C.wht}bb`, marginTop:4 }}>About 2 min back to the library</div>
        </div>
        <Stack pad="20px" gap={12} style={{ flex:1 }}>
          <Card>
            <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:6 }}>RETURN ROUTE</div>
            <div style={{ fontSize:14, color:C.ink }}>← Reverse route · Past cafe · Library entrance</div>
          </Card>
          <AnchorChip label="Start here when you're back:" value="Continue question 5"/>
          <div style={{ flex:1 }}/>
          <GreenBtn>I'm back — resume study</GreenBtn>
          <div style={{ textAlign:'center' }}>
            <span style={{ fontSize:13, color:C.ink3 }}>Need 2 more minutes?</span>
          </div>
        </Stack>
      </Stack>
    </PhoneFrame>
  );
}

// S8: Resume Focus
function P3_ResumeFocus() {
  return (
    <PhoneFrame>
      <Stack pad="24px" gap={18} style={{ flex:1, alignItems:'center' }}>
        <div style={{ textAlign:'center' }}>
          <div style={{ fontSize:36 }}>🌿</div>
          <div style={{ fontSize:24, fontWeight:800, color:C.ink, marginTop:10 }}>Welcome back</div>
          <div style={{ fontSize:14, color:C.ink3, marginTop:4 }}>Reset complete · 7 min</div>
        </div>
        <div style={{ background:`linear-gradient(135deg,${C.m20},${C.m60})`, borderRadius:20, padding:'22px', width:'100%', border:`2px solid ${C.g100}`, textAlign:'center' }}>
          <div style={{ fontSize:11, fontWeight:700, color:C.g80, letterSpacing:1.5, marginBottom:8 }}>START HERE</div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink }}>Continue question 5</div>
          <div style={{ fontSize:13, color:C.ink3, marginTop:4 }}>Double entry journal</div>
        </div>
        <div style={{ flex:1 }}/>
        <div style={{ width:'100%', display:'flex', flexDirection:'column', gap:10 }}>
          <GreenBtn icon="⏱">Start 25-min focus</GreenBtn>
          <GhostBtn>Continue without timer</GhostBtn>
        </div>
      </Stack>
    </PhoneFrame>
  );
}

// S9: Window / Indoor Reset
function P3_IndoorReset() {
  return (
    <PhoneFrame>
      <NavBar title="Indoor Reset" back="Reset"/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div style={{ background:C.amb2, borderRadius:14, padding:'12px 16px', border:`1px solid ${C.amb}44` }}>
          <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>Better option right now</div>
          <div style={{ fontSize:13, color:C.ink3, marginTop:2 }}>Heat is high outside. Stay comfortable inside.</div>
        </div>
        <Card style={{ border:`2px solid ${C.sky}` }}>
          <Row style={{ gap:12, marginBottom:12 }}>
            <div style={{ width:48, height:48, borderRadius:14, background:C.sky2, display:'flex', alignItems:'center', justifyContent:'center', fontSize:24 }}>🪟</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:16, fontWeight:700, color:C.ink }}>Window Reset</div>
              <div style={{ fontSize:12, color:C.ink3 }}>Level 1, north window seats</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize:18, fontWeight:800, color:C.g100 }}>5 min</div>
              <div style={{ fontSize:11, color:C.ink3 }}>total</div>
            </div>
          </Row>
          <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
            <Tag bg={C.sky2} color={C.sky}>🪑 Indoor seating</Tag>
            <Tag bg={C.m20} color={C.g80}>🌿 Nature view</Tag>
            <Tag>❄️ Air-conditioned</Tag>
          </div>
        </Card>
        <NaturePrompt text="Look outside and notice one tree, cloud, or patch of shade." bg={C.m20}/>
        <AnchorChip label="When I return:" value="Continue question 5"/>
        <div style={{ flex:1 }}/>
        <GreenBtn>Start indoor reset</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S10: Change Start Point
function P3_ChangeStart() {
  return (
    <PhoneFrame>
      <NavBar title="Change start point" back="Reset"/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:18, fontWeight:800, color:C.ink, marginBottom:4 }}>Where are you starting?</div>
          <div style={{ fontSize:13, color:C.ink3 }}>Your usual start: Library Entrance</div>
        </div>
        {[
          { icon:'🏛', label:'Library Entrance', sub:'Ground floor, main doors', checked:true },
          { icon:'📚', label:'Level 1 Study Area', sub:'Near the quiet zone', checked:false },
          { icon:'☕', label:'Cafe Side Entrance', sub:'West side', checked:false },
          { icon:'📍', label:'Use location once', sub:'One-time · No background tracking', checked:false },
          { icon:'🗺', label:'Choose on map', sub:'Tap to mark start point', checked:false },
        ].map((o,i)=><OptionRow key={i} icon={o.icon} label={o.label} sub={o.sub} checked={o.checked}/>)}
        <div style={{ background:C.sky2, borderRadius:10, padding:'10px 14px' }}>
          <div style={{ fontSize:12, color:C.sky, fontWeight:600 }}>🔒 No background tracking. Location used only for this session.</div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>Update start point</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

Object.assign(window, {
  P3_FocusSession, P3_TaskAnchor, P3_SmartRec, P3_WhyThisSpot,
  P3_ResetJourney, P3_Timer, P3_ReturnCue, P3_ResumeFocus,
  P3_IndoorReset, P3_ChangeStart,
});
