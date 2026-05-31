// ============================================================
// PROTOTYPE 6 — Final Study-Safe Nature Reset (V6)
// 16 screens: Study Handoff, fully polished flow
// ============================================================

// S1: Focus Session (polished final)
function P6_FocusSession() {
  return (
    <PhoneFrame>
      <Stack pad="0" gap={0} style={{ flex:1 }}>
        <div style={{ background:`linear-gradient(160deg,${C.g100},${C.g80})`, padding:'18px 20px 22px' }}>
          <AppLogo size={36}/>
          <Row style={{ marginTop:14, justifyContent:'space-between', alignItems:'flex-end' }}>
            <div>
              <div style={{ fontSize:11, color:`${C.wht}dd`, fontWeight:700, letterSpacing:1, marginBottom:2 }}>FOCUS TIME</div>
              <div style={{ fontSize:40, fontWeight:800, color:C.wht, letterSpacing:-2 }}>1:47</div>
              <div style={{ fontSize:12, color:`${C.wht}d6` }}>Accounting — Questions 1–10</div>
            </div>
            <Badge color={C.m100}>Good now</Badge>
          </Row>
          <div style={{ marginTop:10, background:'rgba(255,255,255,0.12)', borderRadius:10, padding:'8px 12px' }}>
            <Row style={{ justifyContent:'space-between' }}>
              <div>
                <div style={{ fontSize:11, color:`${C.wht}d6` }}>USUAL RESET</div>
                <div style={{ fontSize:13, fontWeight:700, color:C.wht }}>🌿 Coolest · Library Courtyard</div>
                <div style={{ fontSize:11, color:`${C.wht}cc` }}>Based on your last reset. Change anytime.</div>
              </div>
              <span style={{ fontSize:12, color:`${C.wht}d6`, cursor:'pointer' }}>Change</span>
            </Row>
          </div>
        </div>
        <Stack pad="16px" gap={10} style={{ flex:1 }}>
          {/* PRIMARY */}
          <div style={{ background:C.g100, borderRadius:16, padding:'18px 20px', cursor:'pointer', boxShadow:`0 4px 16px ${C.g100}44` }}>
            <div style={{ fontSize:17, fontWeight:800, color:C.wht }}>Use my usual reset</div>
            <div style={{ fontSize:13, color:`${C.wht}e5`, marginTop:2 }}>Pause after your current task? · ~7 min total</div>
          </div>
          {/* Secondary */}
          <Row style={{ gap:8 }}>
            <div style={{ flex:1, background:C.wht, borderRadius:12, padding:'12px 10px', border:`1.5px solid ${C.bdr}`, textAlign:'center', cursor:'pointer' }}>
              <div style={{ fontSize:12, fontWeight:700, color:C.ink }}>Choose style</div>
              <div style={{ fontSize:11, color:C.ink3, marginTop:2 }}>Closest · Quietest · Coolest · Indoor</div>
            </div>
            <div style={{ flex:1, background:C.wht, borderRadius:12, padding:'12px 10px', border:`1.5px solid ${C.bdr}`, textAlign:'center', cursor:'pointer' }}>
              <div style={{ fontSize:18, marginBottom:2 }}>👥</div>
              <div style={{ fontSize:12, fontWeight:700, color:C.ink }}>Group reset</div>
            </div>
          </Row>
          <GhostBtn>Skip today</GhostBtn>
        </Stack>
      </Stack>
    </PhoneFrame>
  );
}

// S2: Study Handoff — KEY V6 NEW SCREEN
function P6_StudyHandoff() {
  return (
    <PhoneFrame>
      <NavBar title="Study handoff" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginBottom:6 }}>Before you go</div>
          <div style={{ fontSize:14, color:C.ink3, lineHeight:1.5 }}>
            Two quick steps protect your study thread — so you stop cleanly and restart instantly.
          </div>
        </div>
        {/* Field 1: Before I leave */}
        <div>
          <div style={{ fontSize:13, fontWeight:700, color:C.g80, marginBottom:6 }}>BEFORE I LEAVE, I WILL FINISH…</div>
          <div style={{ border:`2px solid ${C.g100}`, borderRadius:14, padding:'14px 16px', background:C.m20 }}>
            <div style={{ fontSize:15, color:C.ink }}>This practice question (q.5)</div>
          </div>
          <div style={{ marginTop:6, display:'flex', flexWrap:'wrap', gap:5 }}>
            {['This question','This paragraph','This section','This step'].map((s,i)=>(
              <div key={i} style={{ background:C.m20, borderRadius:16, padding:'4px 10px', border:`1px solid ${C.bdr}`, fontSize:11, color:C.g80, cursor:'pointer' }}>{s}</div>
            ))}
          </div>
        </div>
        {/* Field 2: When I return */}
        <div>
          <div style={{ fontSize:13, fontWeight:700, color:C.g80, marginBottom:6 }}>WHEN I RETURN, I WILL RESUME…</div>
          <div style={{ border:`2px solid ${C.g100}`, borderRadius:14, padding:'14px 16px', background:C.m20 }}>
            <div style={{ fontSize:15, color:C.ink }}>Continue question 5 — double entry</div>
          </div>
          <div style={{ marginTop:6, display:'flex', flexWrap:'wrap', gap:5 }}>
            {['Continue q.5','Finish section','Check formula','Next reading'].map((s,i)=>(
              <div key={i} style={{ background:C.m20, borderRadius:16, padding:'4px 10px', border:`1px solid ${C.bdr}`, fontSize:11, color:C.g80, cursor:'pointer' }}>{s}</div>
            ))}
          </div>
        </div>
        <div style={{ background:C.m20, borderRadius:10, padding:'10px 14px', border:`1px solid ${C.bdr}` }}>
          <div style={{ fontSize:12, color:C.ink2 }}>💡 These show on your return so you never lose your study thread.</div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>Save &amp; continue</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S3: Usual Reset Recommendation (polished)
function P6_UsualRec() {
  return (
    <PhoneFrame>
      <NavBar title="Your reset" back=""/>
      <Stack pad="20px" gap={12} style={{ flex:1 }}>
        <Row style={{ justifyContent:'space-between' }}>
          <div style={{ fontSize:11, fontWeight:700, color:C.ink3, letterSpacing:1 }}>USUAL: COOLEST</div>
          <span style={{ fontSize:12, color:C.sky, fontWeight:600, cursor:'pointer' }}>Change style</span>
        </Row>
        <Card style={{ border:`2px solid ${C.g100}` }}>
          <Row style={{ justifyContent:'space-between', marginBottom:10 }}>
            <div>
              <div style={{ fontSize:20, fontWeight:800, color:C.ink }}>Library Courtyard Shade</div>
              <div style={{ fontSize:13, color:C.g80, fontWeight:600 }}>Coolest nearby option</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize:26, fontWeight:800, color:C.g100 }}>7 min</div>
              <div style={{ fontSize:11, color:C.ink3 }}>total</div>
            </div>
          </Row>
          <div style={{ background:C.m20, borderRadius:10, padding:'10px 12px', marginBottom:10 }}>
            <Row style={{ justifyContent:'space-around' }}>
              {[['2m','walk',C.sky],['3m','reset',C.g100],['2m','return',C.sky]].map(([t,l,c],i)=>(
                <React.Fragment key={i}>
                  <div style={{ textAlign:'center' }}>
                    <div style={{ fontSize:16, fontWeight:800, color:c }}>{t}</div>
                    <div style={{ fontSize:10, color:C.ink3 }}>{l}</div>
                  </div>
                  {i<2 && <div style={{ color:C.bdr, fontSize:16 }}>→</div>}
                </React.Fragment>
              ))}
            </Row>
          </div>
          <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
            <Tag>🌿 Strong shade</Tag>
            <Tag bg={C.sky2} color={C.sky}>🌬 Light breeze</Tag>
            <Tag bg={C.m20}>🪑 Seating likely</Tag>
            <Tag bg={C.amb2} color={C.amb}>👥 Medium crowd</Tag>
            <Tag bg={C.wht} color={C.ink3}>✓ Checked recently</Tag>
          </div>
          <div style={{ marginTop:8, borderTop:`1px solid ${C.bdr}`, paddingTop:8 }}>
            <div style={{ fontSize:11, color:C.ink3 }}>Prototype estimate based on shade, weather, and recent spot feedback.</div>
          </div>
        </Card>
        <AnchorChip label="When I return:" value="Continue question 5 — double entry"/>
        <Row style={{ gap:8 }}>
          {['Change style','Indoor Nature','Why this spot?'].map((a,i)=>(
            <div key={i} style={{ flex:1, borderRadius:10, padding:'9px 4px', border:`1px solid ${C.bdr}`, textAlign:'center', cursor:'pointer' }}>
              <span style={{ fontSize:11, fontWeight:600, color:C.ink3 }}>{a}</span>
            </div>
          ))}
        </Row>
        <GreenBtn>Start reset →</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S4: Change Reset Style
function P6_ChangeStyle() {
  return (
    <PhoneFrame>
      <NavBar title="Change style" back="Reset"/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:18, fontWeight:800, color:C.ink, marginBottom:4 }}>Reset style</div>
          <div style={{ fontSize:14, color:C.ink3 }}>Saved as your new usual reset.</div>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
          <StyleTile icon="⚡" label="Closest" desc="Shortest walk, quickest break" selected={false}/>
          <StyleTile icon="🤫" label="Quietest" desc="Lower crowd & noise" selected={false} color={C.sky}/>
          <StyleTile icon="🌿" label="Coolest" desc="Shade-first for heat" selected={true} color={C.g100}/>
          <StyleTile icon="🪟" label="Indoor Nature" desc="Window reset, stay inside" selected={false} color={C.sky}/>
        </div>
        <Card>
          <div style={{ fontSize:13, color:C.ink2, lineHeight:1.5 }}>
            <strong>Closest</strong> — quick standing reset, lowest effort, may have no seating.<br/>
            <strong>Quietest</strong> — calm, lower crowd and noise.<br/>
            <strong>Coolest</strong> — shade-first for Darwin heat.<br/>
            <strong>Indoor Nature</strong> — window reset, stay inside.
          </div>
        </Card>
        <div style={{ flex:1 }}/>
        <GreenBtn>Use Coolest reset</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S5: Why This Spot
function P6_WhyThisSpot() {
  return (
    <PhoneFrame>
      <NavBar title="Why this spot?" back="Reset"/>
      <Scroll>
        <div style={{ background:C.m20, borderRadius:14, padding:'14px', border:`1px solid ${C.bdr}` }}>
          <div style={{ fontSize:14, fontWeight:700, color:C.ink, marginBottom:2 }}>Usual style: Coolest</div>
          <div style={{ fontSize:13, color:C.ink3, lineHeight:1.4 }}>Library Courtyard scores highest for shade and coolness near the library right now.</div>
        </div>
        <Card>
          <div style={{ fontSize:14, fontWeight:700, color:C.ink, marginBottom:10 }}>Comfort factors</div>
          <InfoRow icon="🌿" label="Shade" value="Strong — confirmed" vc={C.g100}/>
          <InfoRow icon="🪑" label="Seating" value="Likely free" vc={C.g80}/>
          <InfoRow icon="🌬" label="Breeze" value="Light breeze" vc={C.sky}/>
          <InfoRow icon="🌡" label="Temperature" value="28°C" vc={C.amb}/>
          <InfoRow icon="👥" label="Crowd" value="Medium"/>
          <InfoRow icon="🚶" label="Walk time" value="~2 min"/>
          <InfoRow icon="⏱" label="Total time" value="7 min" vc={C.g100}/>
          <InfoRow icon="📅" label="Data source" value="Prototype estimate"/>
        </Card>
        <div style={{ background:C.sky2, borderRadius:12, padding:'12px 14px' }}>
          <div style={{ fontSize:12, color:C.sky, fontWeight:600, marginBottom:4 }}>ℹ About this data</div>
          <div style={{ fontSize:12, color:C.ink2, lineHeight:1.5 }}>Comfort is a <strong>prototype estimate</strong> using shade maps, weather, and recent spot feedback. Not guaranteed or live sensor data.</div>
        </div>
        <GreenBtn>Start reset journey</GreenBtn>
      </Scroll>
    </PhoneFrame>
  );
}

// S6: Reset Journey
function P6_ResetJourney() {
  return (
    <PhoneFrame>
      <NavBar title="Reset Journey" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <ProgressSteps steps={['Walk','Notice','Return']} cur={0}/>
        <Card style={{ border:`2px solid ${C.sky}`, background:C.sky2 }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.sky, marginBottom:6 }}>NOW → WALK (2 min)</div>
          <div style={{ fontSize:18, fontWeight:800, color:C.ink, marginBottom:6 }}>Library Courtyard Shade</div>
          <div style={{ fontSize:13, color:C.ink2, lineHeight:1.5 }}>
            Leave library entrance → Turn right along covered walkway → Past cafe on left → Shaded courtyard benches
          </div>
          <div style={{ marginTop:10, display:'flex', gap:6, flexWrap:'wrap' }}>
            <Tag bg={C.sky2} color={C.sky}>🚶 ~2 min walk</Tag>
            <Tag bg={C.m20}>🌿 Shaded spot ahead</Tag>
          </div>
        </Card>
        <Row style={{ gap:8 }}>
          <Card style={{ flex:1, padding:'12px' }}>
            <div style={{ fontSize:11, color:C.ink3, marginBottom:2 }}>NEXT</div>
            <div style={{ fontSize:14, fontWeight:700, color:C.g100 }}>3 min reset</div>
          </Card>
          <Card style={{ flex:1, padding:'12px' }}>
            <div style={{ fontSize:11, color:C.ink3, marginBottom:2 }}>THEN</div>
            <div style={{ fontSize:14, fontWeight:700, color:C.sky }}>2 min return</div>
          </Card>
        </Row>
        <div style={{ background:C.sky2, borderRadius:10, padding:'10px 14px', cursor:'pointer' }}>
          <div style={{ fontSize:12, color:C.sky, fontWeight:600 }}>🪟 Switch to Indoor Nature Reset</div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>I'm at the spot ✓</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S7: Nature Reset Timer
function P6_Timer() {
  return (
    <PhoneFrame>
      <div style={{ background:`linear-gradient(135deg,${C.g100},${C.g80})`, padding:'16px 20px 20px', flexShrink:0 }}>
        <ProgressSteps steps={['Walk','Notice','Return']} cur={1}/>
        <div style={{ marginTop:10 }}>
          <Tag bg="rgba(255,255,255,0.22)" color={C.wht}>Library Courtyard Shade</Tag>
        </div>
      </div>
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'20px', gap:16 }}>
        <TimerCircle time="03:00" color={C.g80}/>
        <NaturePrompt text="Notice the breeze moving through the trees." bg={C.m20}/>
        <AnchorChip label="When I return:" value="Continue question 5 — double entry"/>
      </div>
      <div style={{ padding:'0 20px 20px', display:'flex', flexDirection:'column', gap:10 }}>
        <GreenBtn>Heading back early</GreenBtn>
        <GhostBtn>Need 2 more minutes?</GhostBtn>
      </div>
    </PhoneFrame>
  );
}

// S8: Return Cue
function P6_ReturnCue() {
  return (
    <PhoneFrame>
      <Stack pad="0" gap={0} style={{ flex:1 }}>
        <div style={{ background:`linear-gradient(160deg,${C.g80},${C.g60})`, padding:'24px 20px 20px' }}>
          <ProgressSteps steps={['Walk','Notice','Return']} cur={2}/>
          <div style={{ textAlign:'center', marginTop:10 }}>
            <div style={{ fontSize:26, fontWeight:800, color:C.wht }}>Time to head back</div>
            <div style={{ fontSize:14, color:`${C.wht}e5`, marginTop:4 }}>About 2 min back to the library</div>
          </div>
        </div>
        <Stack pad="18px" gap={12} style={{ flex:1 }}>
          <Card>
            <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:4 }}>RETURN ROUTE</div>
            <div style={{ fontSize:14, color:C.ink }}>← Reverse · Past cafe · Library entrance</div>
            <div style={{ fontSize:12, color:C.ink3, marginTop:2 }}>~2 min walk</div>
          </Card>
          <AnchorChip label="Start here when you're back:" value="Continue question 5 — double entry"/>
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

// S9: Resume Focus
function P6_ResumeFocus() {
  return (
    <PhoneFrame>
      <Stack pad="24px" gap={16} style={{ flex:1, alignItems:'center' }}>
        <div style={{ textAlign:'center', paddingTop:8 }}>
          <div style={{ fontSize:36 }}>🌿</div>
          <div style={{ fontSize:24, fontWeight:800, color:C.ink, marginTop:10 }}>Welcome back</div>
          <div style={{ fontSize:14, color:C.ink3, marginTop:4 }}>Coolest reset · 7 min</div>
        </div>
        <div style={{ background:`linear-gradient(135deg,${C.m20},${C.m60})`, borderRadius:20, padding:'22px', width:'100%', border:`2px solid ${C.g100}`, textAlign:'center' }}>
          <div style={{ fontSize:11, fontWeight:700, color:C.g80, letterSpacing:1.5, marginBottom:8 }}>START HERE</div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink }}>Continue question 5</div>
          <div style={{ fontSize:14, color:C.ink3, marginTop:4 }}>Double entry journal</div>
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

// S10: Indoor Nature Recommendation
function P6_IndoorRec() {
  return (
    <PhoneFrame>
      <NavBar title="Indoor Nature Reset" back="Reset"/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div style={{ background:C.amb2, borderRadius:14, padding:'12px 14px', border:`1px solid ${C.amb}44` }}>
          <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>Better option right now</div>
          <div style={{ fontSize:13, color:C.ink3, marginTop:2 }}>Heat is high outside. Indoor Nature Reset recommended.</div>
        </div>
        <div>
          <div style={{ fontSize:18, fontWeight:800, color:C.ink, marginBottom:4 }}>Indoor Nature Reset</div>
          <div style={{ fontSize:14, color:C.ink3, lineHeight:1.5 }}>A valid reset — nature connection without leaving the building.</div>
        </div>
        <Card style={{ border:`2px solid ${C.sky}` }}>
          <Row style={{ gap:12, marginBottom:12 }}>
            <div style={{ width:48, height:48, borderRadius:14, background:C.sky2, display:'flex', alignItems:'center', justifyContent:'center', fontSize:24 }}>🪟</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:16, fontWeight:700, color:C.ink }}>Window reset</div>
              <div style={{ fontSize:12, color:C.ink3 }}>Near library entrance window seats</div>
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
        <AnchorChip label="When I return:" value="Continue question 5 — double entry"/>
        <div style={{ flex:1 }}/>
        <GreenBtn>Start indoor reset · 5 min</GreenBtn>
        <GhostBtn color={C.sky}>Try outdoor instead</GhostBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S11: Indoor Nature Timer
function P6_IndoorTimer() {
  return (
    <PhoneFrame>
      <div style={{ background:`linear-gradient(135deg,${C.sky},#3498B8)`, padding:'16px 20px 20px', flexShrink:0 }}>
        <Row style={{ justifyContent:'space-between', alignItems:'center' }}>
          <Tag bg="rgba(255,255,255,0.22)" color={C.wht}>🪟 Indoor Nature Reset</Tag>
          <span style={{ fontSize:12, color:`${C.wht}e5`, fontWeight:700 }}>5 min</span>
        </Row>
        <div style={{ marginTop:8, fontSize:12, color:`${C.wht}dc` }}>Library entrance window seats</div>
      </div>
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'20px', gap:16 }}>
        <TimerCircle time="05:00" color={C.sky} sub="remaining"/>
        <NaturePrompt text="Rest your eyes on something green outside the window." bg={C.sky2}/>
        <AnchorChip label="When I return:" value="Continue question 5 — double entry"/>
      </div>
      <div style={{ padding:'0 20px 20px', display:'flex', flexDirection:'column', gap:10 }}>
        <div style={{ background:C.sky, borderRadius:14, padding:'14px', textAlign:'center', cursor:'pointer' }}>
          <span style={{ fontSize:15, fontWeight:700, color:C.wht }}>End reset early</span>
        </div>
        <GhostBtn>Need 2 more minutes?</GhostBtn>
      </div>
    </PhoneFrame>
  );
}

// S12: Group Setup
function P6_GroupSetup() {
  return (
    <PhoneFrame>
      <NavBar title="Group Reset" back="Session"/>
      <Stack pad="20px" gap={12} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginBottom:4 }}>Group setup</div>
          <div style={{ fontSize:14, color:C.ink3 }}>Shared timer, group spot, group handoff.</div>
        </div>
        <Row style={{ gap:8 }}>
          <Card style={{ flex:1, padding:'12px' }}>
            <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:8 }}>GROUP SIZE</div>
            <Row style={{ gap:5, justifyContent:'center' }}>
              {[2,3,4].map((n,i)=>(
                <div key={i} style={{ width:36, height:36, borderRadius:10, border:`2px solid ${i===1?C.g100:C.bdr}`, display:'flex', alignItems:'center', justifyContent:'center', background:i===1?C.m20:C.wht }}>
                  <span style={{ fontSize:14, fontWeight:800, color:i===1?C.g100:C.ink }}>{n}</span>
                </div>
              ))}
            </Row>
          </Card>
          <Card style={{ flex:1, padding:'12px' }}>
            <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:8 }}>BREAK LENGTH</div>
            <Row style={{ gap:5 }}>
              {['5m','7m','10m'].map((n,i)=>(
                <div key={i} style={{ flex:1, borderRadius:8, padding:'8px 0', border:`2px solid ${i===1?C.g100:C.bdr}`, textAlign:'center', background:i===1?C.m20:C.wht }}>
                  <span style={{ fontSize:12, fontWeight:700, color:i===1?C.g100:C.ink }}>{n}</span>
                </div>
              ))}
            </Row>
          </Card>
        </Row>
        {/* Group handoff fields */}
        <div>
          <div style={{ fontSize:13, fontWeight:700, color:C.g80, marginBottom:6 }}>BEFORE WE LEAVE, WE WILL FINISH…</div>
          <div style={{ border:`1.5px solid ${C.bdr}`, borderRadius:12, padding:'12px 14px', background:C.wht }}>
            <div style={{ fontSize:14, color:C.ink }}>Questions 20–25</div>
          </div>
        </div>
        <div>
          <div style={{ fontSize:13, fontWeight:700, color:C.g80, marginBottom:6 }}>WHEN WE RETURN, WE WILL RESUME…</div>
          <div style={{ border:`2px solid ${C.g100}`, borderRadius:12, padding:'12px 14px', background:C.m20 }}>
            <div style={{ fontSize:14, color:C.ink }}>Review slides 12–15 together</div>
          </div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn icon="👥">Find group spot</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S13: Group Recommendation
function P6_GroupRec() {
  return (
    <PhoneFrame>
      <NavBar title="Group spot" back="Setup"/>
      <Stack pad="20px" gap={12} style={{ flex:1 }}>
        <Row>
          <div style={{ background:C.g100, borderRadius:20, padding:'5px 14px 5px 10px', display:'flex', gap:6, alignItems:'center' }}>
            <span>👥</span>
            <span style={{ fontSize:13, fontWeight:700, color:C.wht }}>Group-friendly spot · 3 people</span>
          </div>
        </Row>
        <Card style={{ border:`2px solid ${C.g100}` }}>
          <Row style={{ justifyContent:'space-between', marginBottom:10 }}>
            <div>
              <div style={{ fontSize:18, fontWeight:800, color:C.ink }}>Library Courtyard</div>
              <div style={{ fontSize:12, color:C.ink3 }}>Open area · Shaded benches</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize:20, fontWeight:800, color:C.g100 }}>9 min</div>
              <div style={{ fontSize:11, color:C.ink3 }}>total</div>
            </div>
          </Row>
          <div style={{ background:C.m20, borderRadius:10, padding:'10px 12px', marginBottom:10 }}>
            <div style={{ fontSize:12, fontWeight:700, color:C.g80, marginBottom:4 }}>CAPACITY</div>
            <Row style={{ gap:14 }}>
              <div style={{ fontSize:13, fontWeight:600, color:C.ink }}>🪑 Seats 2</div>
              <div style={{ fontSize:13, fontWeight:600, color:C.ink }}>🧍 Space for 4 standing</div>
            </Row>
          </div>
          <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
            <Tag>🌿 Shade ✓</Tag>
            <Tag bg={C.sky2} color={C.sky}>🔇 Keep voices low</Tag>
            <Tag bg={C.amb2} color={C.amb}>👥 Medium crowd</Tag>
            <Tag bg={C.m20}>🚶 2 min walk</Tag>
            <Tag bg={C.wht} color={C.ink3}>✓ Checked recently</Tag>
          </div>
        </Card>
        <AnchorChip label="Group returns to:" value="Review slides 12–15 together"/>
        <div style={{ flex:1 }}/>
        <GreenBtn icon="👥">Set up group timer →</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S14: Share Group Timer
function P6_ShareTimer() {
  return (
    <PhoneFrame>
      <NavBar title="Share group timer" back="Group spot"/>
      <Stack pad="20px" gap={12} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginBottom:6 }}>Share the timer</div>
          <div style={{ fontSize:14, color:C.ink3, lineHeight:1.5 }}>Everyone sees the same countdown. No app download needed.</div>
        </div>
        <Card style={{ border:`2px solid ${C.g100}` }}>
          <Row style={{ gap:12 }}>
            <div style={{ width:56, height:56, background:C.ink, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <div style={{ width:40, height:40, background:C.wht, borderRadius:3, display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:1.5, padding:4 }}>
                {Array(25).fill(0).map((_,i)=>(
                  <div key={i} style={{ background:[0,1,2,5,10,12,14,20,22,23,24,6,11,13,18].includes(i)?C.ink:'transparent', borderRadius:0.5 }}/>
                ))}
              </div>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:15, fontWeight:700, color:C.ink }}>Show QR code</div>
              <div style={{ fontSize:12, color:C.ink3, marginTop:2, lineHeight:1.4 }}>Others scan with phone camera to join timer</div>
            </div>
            <div style={{ width:24, height:24, borderRadius:12, border:`2px solid ${C.g100}`, background:C.g100, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <div style={{ width:8, height:8, borderRadius:4, background:C.wht }}/>
            </div>
          </Row>
        </Card>
        <Card>
          <Row style={{ gap:12 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:C.sky2, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>🔗</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>Copy timer link</div>
              <div style={{ fontSize:12, color:C.ink3 }}>Share via WhatsApp or Messages</div>
            </div>
            <div style={{ width:24, height:24, borderRadius:12, border:`2px solid ${C.bdr}` }}/>
          </Row>
        </Card>
        <Card>
          <Row style={{ gap:12 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:C.m20, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>📱</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>Start on this phone only</div>
              <div style={{ fontSize:12, color:C.ink3 }}>Pass around to show timer</div>
            </div>
            <div style={{ width:24, height:24, borderRadius:12, border:`2px solid ${C.bdr}` }}/>
          </Row>
        </Card>
        <div style={{ flex:1 }}/>
        <GreenBtn icon="👥">Start group timer · 7 min</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S15: Shared Group Timer
function P6_GroupTimer() {
  return (
    <PhoneFrame>
      <div style={{ background:`linear-gradient(135deg,${C.g100},${C.g80})`, padding:'16px 20px 20px', flexShrink:0 }}>
        <Row style={{ justifyContent:'space-between' }}>
          <Tag bg="rgba(255,255,255,0.22)" color={C.wht}>👥 Group Reset</Tag>
          <Tag bg="rgba(255,255,255,0.15)" color={C.wht}>3 people</Tag>
        </Row>
        <div style={{ marginTop:8, fontSize:12, color:`${C.wht}dc` }}>Library Courtyard · Shared timer</div>
      </div>
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'20px', gap:14 }}>
        <TimerCircle time="07:00" color={C.g80}/>
        <NaturePrompt text="Notice the shade and breeze all around. Take one calm moment before heading back." bg={C.m20}/>
        <div style={{ background:C.amb2, borderRadius:12, padding:'10px 14px', width:'100%', border:`1px solid ${C.amb}44` }}>
          <Row style={{ gap:6 }}>
            <span style={{ fontSize:14 }}>🔇</span>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:12, fontWeight:700, color:C.ink }}>Keep voices low</div>
              <div style={{ fontSize:11, color:C.ink3 }}>This is a shared campus space</div>
            </div>
          </Row>
        </div>
        <AnchorChip label="Group returns to:" value="Review slides 12–15 together"/>
      </div>
      <div style={{ padding:'0 20px 20px' }}>
        <GreenBtn>Heading back now</GreenBtn>
      </div>
    </PhoneFrame>
  );
}

// S16: Group Return Cue
function P6_GroupReturn() {
  return (
    <PhoneFrame>
      <div style={{ background:`linear-gradient(135deg,${C.g100},${C.g80})`, padding:'24px 24px 22px', textAlign:'center', flexShrink:0 }}>
        <div style={{ fontSize:36 }}>🌿</div>
        <div style={{ fontSize:22, fontWeight:800, color:C.wht, marginTop:10 }}>Group reset complete!</div>
        <div style={{ fontSize:13, color:`${C.wht}e5`, marginTop:4 }}>About 2 min back to the library</div>
      </div>
      <Stack pad="18px" gap={12} style={{ flex:1 }}>
        <Card>
          <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:4 }}>RETURN ROUTE</div>
          <div style={{ fontSize:14, color:C.ink }}>← Past cafe · Library entrance</div>
        </Card>
        <div style={{ background:`linear-gradient(135deg,${C.m20},${C.m60})`, borderRadius:16, padding:'18px', border:`2px solid ${C.g80}` }}>
          <div style={{ fontSize:11, fontWeight:700, color:C.g80, letterSpacing:1.5, marginBottom:6 }}>START HERE</div>
          <div style={{ fontSize:17, fontWeight:800, color:C.ink }}>Review slides 12–15 together</div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>We're back 👋</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

Object.assign(window, {
  P6_FocusSession, P6_StudyHandoff, P6_UsualRec, P6_ChangeStyle,
  P6_WhyThisSpot, P6_ResetJourney, P6_Timer, P6_ReturnCue,
  P6_ResumeFocus, P6_IndoorRec, P6_IndoorTimer, P6_GroupSetup,
  P6_GroupRec, P6_ShareTimer, P6_GroupTimer, P6_GroupReturn,
});
