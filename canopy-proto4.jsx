// ============================================================
// PROTOTYPE 4 — Personalised & Group Reset (V4)
// 10 screens: style tiles (Closest/Quietest/Coolest/Group)
// ============================================================

// S1: Focus Session — Solo or Group entry
function P4_FocusSession() {
  return (
    <PhoneFrame>
      <Stack pad="0" gap={0} style={{ flex:1 }}>
        <div style={{ background:`linear-gradient(160deg,${C.g100},${C.g80})`, padding:'20px 20px 22px' }}>
          <AppLogo size={36}/>
          <Row style={{ marginTop:16, justifyContent:'space-between', alignItems:'baseline' }}>
            <div>
              <div style={{ fontSize:40, fontWeight:800, color:C.wht, letterSpacing:-2 }}>1:47</div>
              <div style={{ fontSize:13, color:`${C.wht}88` }}>hours in focus</div>
            </div>
            <Badge color={C.m100}>Good now</Badge>
          </Row>
        </div>
        <Scroll pad="16px">
          <Card style={{ border:`1.5px solid ${C.g100}` }}>
            <div style={{ fontSize:15, fontWeight:700, color:C.ink, marginBottom:4 }}>Ready for a reset?</div>
            <div style={{ fontSize:13, color:C.ink3, marginBottom:12, lineHeight:1.5 }}>Choose solo or group — then pick your style.</div>
            <div style={{ display:'flex', gap:8 }}>
              <div style={{ flex:1, background:C.g100, borderRadius:12, padding:'13px', textAlign:'center', cursor:'pointer' }}>
                <div style={{ fontSize:18, marginBottom:4 }}>🙋</div>
                <div style={{ fontSize:13, fontWeight:700, color:C.wht }}>Solo reset</div>
              </div>
              <div style={{ flex:1, background:C.wht, borderRadius:12, padding:'13px', textAlign:'center', border:`2px solid ${C.bdr}`, cursor:'pointer' }}>
                <div style={{ fontSize:18, marginBottom:4 }}>👥</div>
                <div style={{ fontSize:13, fontWeight:700, color:C.ink }}>Group reset</div>
              </div>
            </div>
          </Card>
          <Card>
            <div style={{ fontSize:13, fontWeight:700, color:C.ink, marginBottom:8 }}>Nearby conditions</div>
            <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
              <Tag>🌿 Shade available</Tag>
              <Tag bg={C.sky2} color={C.sky}>🌬 Light breeze</Tag>
              <Tag bg={C.amb2} color={C.amb}>🌡 28°C</Tag>
              <Tag bg={C.m20}>👥 Medium crowd</Tag>
            </div>
          </Card>
          <GhostBtn>Skip today</GhostBtn>
        </Scroll>
      </Stack>
    </PhoneFrame>
  );
}

// S2: Task Anchor
function P4_TaskAnchor() {
  return (
    <PhoneFrame>
      <NavBar title="Save your next step" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginBottom:4 }}>Before you go</div>
          <div style={{ fontSize:14, color:C.ink3, lineHeight:1.5 }}>Your next step shows on return so you can pick up where you left off.</div>
        </div>
        <div style={{ border:`2px solid ${C.g100}`, borderRadius:14, padding:'16px', background:C.m20 }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.g80, marginBottom:8 }}>I WILL RESUME…</div>
          <div style={{ fontSize:16, color:C.ink }}>Continue question 5</div>
        </div>
        <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
          {['Continue q.5','Finish sect 2.3','Check formula','Rerun test','Write summary'].map((s,i)=>(
            <div key={i} style={{ background:C.m20, borderRadius:20, padding:'6px 12px', border:`1px solid ${C.bdr}`, fontSize:12, color:C.g80, fontWeight:500, cursor:'pointer' }}>{s}</div>
          ))}
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>Save &amp; choose style</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S3: Reset Style Selector — 4 tiles (KEY V4 SCREEN)
function P4_StyleSelector() {
  return (
    <PhoneFrame>
      <NavBar title="Choose your reset" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginBottom:4 }}>What kind of reset?</div>
          <div style={{ fontSize:14, color:C.ink3 }}>The app finds one spot matched to your choice.</div>
        </div>
        {/* 2×2 grid of style tiles */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
          <StyleTile icon="⚡" label="Closest" desc="Shortest walk, quickest break" selected={false}/>
          <StyleTile icon="🤫" label="Quietest" desc="Lower crowd & noise" selected={false} color={C.sky}/>
          <StyleTile icon="🌿" label="Coolest" desc="Shade-first for heat" selected={true} color={C.g100}/>
          <StyleTile icon="🪟" label="Indoor Nature" desc="Window reset, stay inside" selected={false} color={C.sky}/>
        </div>
        <div style={{ background:C.m20, borderRadius:12, padding:'12px 14px', border:`1px solid ${C.bdr}` }}>
          <div style={{ fontSize:13, fontWeight:600, color:C.ink2 }}>
            ✅ <strong>Coolest</strong> — recommends the spot with strongest shade and coolest microclimate
          </div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>Find Coolest spot</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S4: Style-Based Recommendation
function P4_StyleRec() {
  return (
    <PhoneFrame>
      <NavBar title="Coolest reset" back="Style"/>
      <Stack pad="20px" gap={12} style={{ flex:1 }}>
        <Row>
          <div style={{ background:C.g100, borderRadius:20, padding:'5px 14px 5px 10px', display:'flex', gap:6, alignItems:'center' }}>
            <span>🌿</span>
            <span style={{ fontSize:13, fontWeight:700, color:C.wht }}>Coolest nearby option</span>
          </div>
        </Row>
        <Card style={{ border:`2px solid ${C.g100}` }}>
          <Row style={{ justifyContent:'space-between', marginBottom:10 }}>
            <div>
              <div style={{ fontSize:20, fontWeight:800, color:C.ink }}>Library Courtyard</div>
              <div style={{ fontSize:13, color:C.ink3 }}>Shaded benches · Strong shade</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize:22, fontWeight:800, color:C.g100 }}>7 min</div>
              <div style={{ fontSize:11, color:C.ink3 }}>total</div>
            </div>
          </Row>
          <div style={{ background:C.m20, borderRadius:10, padding:'10px 12px', marginBottom:10 }}>
            <Row style={{ justifyContent:'space-around' }}>
              <div style={{ textAlign:'center' }}><div style={{ fontSize:15, fontWeight:800, color:C.sky }}>2m</div><div style={{ fontSize:10, color:C.ink3 }}>walk</div></div>
              <div style={{ color:C.bdr }}>·</div>
              <div style={{ textAlign:'center' }}><div style={{ fontSize:15, fontWeight:800, color:C.g100 }}>3m</div><div style={{ fontSize:10, color:C.ink3 }}>reset</div></div>
              <div style={{ color:C.bdr }}>·</div>
              <div style={{ textAlign:'center' }}><div style={{ fontSize:15, fontWeight:800, color:C.sky }}>2m</div><div style={{ fontSize:10, color:C.ink3 }}>return</div></div>
            </Row>
          </div>
          <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
            <Tag>🌿 Strong shade</Tag>
            <Tag bg={C.sky2} color={C.sky}>🌬 Light breeze</Tag>
            <Tag bg={C.m20}>🪑 Seating likely</Tag>
            <Tag bg={C.amb2} color={C.amb}>👥 Medium crowd</Tag>
          </div>
          <div style={{ marginTop:10, borderTop:`1px solid ${C.bdr}`, paddingTop:8, fontSize:12, color:C.ink3 }}>
            ✓ Checked recently · Prototype estimate
          </div>
        </Card>
        <AnchorChip label="When I return:" value="Continue question 5"/>
        <Row style={{ gap:8 }}>
          {['Why this spot?','Change style','🪟 Indoor Nature'].map((a,i)=>(
            <div key={i} style={{ flex:1, borderRadius:10, padding:'9px 4px', border:`1px solid ${C.bdr}`, textAlign:'center', cursor:'pointer' }}>
              <span style={{ fontSize:11, fontWeight:600, color:C.ink3 }}>{a}</span>
            </div>
          ))}
        </Row>
        <GreenBtn>Start reset journey →</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S5: Why This Recommendation
function P4_WhyRec() {
  return (
    <PhoneFrame>
      <NavBar title="Why this spot?" back="Reset"/>
      <Scroll>
        <div style={{ background:C.m20, borderRadius:14, padding:'14px', border:`1px solid ${C.bdr}` }}>
          <Row style={{ gap:8, marginBottom:4 }}>
            <span>🌿</span>
            <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>Style: Coolest</div>
          </Row>
          <div style={{ fontSize:13, color:C.ink3, lineHeight:1.5 }}>Ranked by shade strength and temperature. Library Courtyard scored highest for coolness right now.</div>
        </div>
        <Card>
          <div style={{ fontSize:14, fontWeight:700, color:C.ink, marginBottom:10 }}>Recommendation factors</div>
          <InfoRow icon="🌿" label="Shade" value="Strong — confirmed ✓" vc={C.g100}/>
          <InfoRow icon="🌡" label="Temperature" value="28°C — coolest option" vc={C.g100}/>
          <InfoRow icon="🌬" label="Breeze" value="Light breeze" vc={C.sky}/>
          <InfoRow icon="🪑" label="Seating" value="Likely free" vc={C.g80}/>
          <InfoRow icon="👥" label="Crowd" value="Medium" vc={C.ink}/>
          <InfoRow icon="🚶" label="Walk time" value="~2 min" vc={C.ink}/>
          <InfoRow icon="⏱" label="Total time" value="7 min" vc={C.g100}/>
          <InfoRow icon="📅" label="Data source" value="Prototype estimate"/>
        </Card>
        <div style={{ background:C.sky2, borderRadius:12, padding:'12px 14px' }}>
          <div style={{ fontSize:12, color:C.sky, fontWeight:600 }}>ℹ Comfort is a prototype estimate using shade maps + recent spot feedback. Not a live guarantee.</div>
        </div>
        <GreenBtn>Start reset journey</GreenBtn>
      </Scroll>
    </PhoneFrame>
  );
}

// S6: Solo Reset Journey
function P4_SoloJourney() {
  return (
    <PhoneFrame>
      <NavBar title="Reset Journey" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <ProgressSteps steps={['Walk','Notice','Return']} cur={0}/>
        <Card style={{ border:`2px solid ${C.sky}`, background:C.sky2 }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.sky, marginBottom:8 }}>NOW → WALK</div>
          <div style={{ fontSize:18, fontWeight:800, color:C.ink, marginBottom:6 }}>Library Courtyard</div>
          <div style={{ fontSize:13, color:C.ink2, lineHeight:1.5, marginBottom:10 }}>
            Leave library entrance → Right along covered walkway → Past the cafe → Shaded courtyard benches
          </div>
          <Tag bg={C.sky2} color={C.sky}>🚶 ~2 min walk</Tag>
        </Card>
        <Card>
          <div style={{ fontSize:12, color:C.ink3, marginBottom:4 }}>NEXT: 3 min nature reset · THEN: 2 min return</div>
          <AnchorChip label="Returning to:" value="Continue question 5"/>
        </Card>
        <div style={{ background:C.sky2, borderRadius:10, padding:'10px 14px' }}>
          <div style={{ fontSize:12, color:C.sky, fontWeight:600 }}>🪟 Switch to Indoor Nature Reset</div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>I'm at the spot ✓</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S7: Group Setup
function P4_GroupSetup() {
  return (
    <PhoneFrame>
      <NavBar title="Group Reset" back="Session"/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginBottom:4 }}>Group setup</div>
          <div style={{ fontSize:14, color:C.ink3, lineHeight:1.5 }}>Finds a spot that fits your group and shares a return timer.</div>
        </div>
        <Card>
          <div style={{ fontSize:13, fontWeight:700, color:C.ink, marginBottom:10 }}>Group size</div>
          <Row style={{ gap:8 }}>
            {[2,3,4,'5+'].map((n,i)=>(
              <div key={i} style={{ flex:1, borderRadius:10, padding:'12px 6px', border:`2px solid ${i===1?C.g100:C.bdr}`, textAlign:'center', background:i===1?C.m20:C.wht, cursor:'pointer' }}>
                <div style={{ fontSize:16, fontWeight:800, color:i===1?C.g100:C.ink }}>{n}</div>
                <div style={{ fontSize:10, color:C.ink3 }}>people</div>
              </div>
            ))}
          </Row>
        </Card>
        <Card>
          <div style={{ fontSize:13, fontWeight:700, color:C.ink, marginBottom:10 }}>Break length</div>
          <Row style={{ gap:8 }}>
            {['5 min','7 min','10 min'].map((n,i)=>(
              <div key={i} style={{ flex:1, borderRadius:10, padding:'12px', border:`2px solid ${i===1?C.g100:C.bdr}`, textAlign:'center', background:i===1?C.m20:C.wht, cursor:'pointer' }}>
                <div style={{ fontSize:14, fontWeight:700, color:i===1?C.g100:C.ink }}>{n}</div>
              </div>
            ))}
          </Row>
        </Card>
        <div style={{ border:`2px solid ${C.g100}`, borderRadius:14, padding:'14px', background:C.m20 }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.g80, marginBottom:6 }}>GROUP NEXT TASK</div>
          <div style={{ fontSize:15, color:C.ink }}>Review slides 12–15 together</div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn icon="👥">Find group spot</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S8: Group Recommendation (with clearer capacity)
function P4_GroupRec() {
  return (
    <PhoneFrame>
      <NavBar title="Group spot" back="Setup"/>
      <Stack pad="20px" gap={12} style={{ flex:1 }}>
        <Row>
          <div style={{ background:C.g100, borderRadius:20, padding:'5px 14px 5px 10px', display:'flex', gap:6, alignItems:'center' }}>
            <span>👥</span>
            <span style={{ fontSize:13, fontWeight:700, color:C.wht }}>Group-friendly spot</span>
          </div>
        </Row>
        <Card style={{ border:`2px solid ${C.g100}` }}>
          <Row style={{ justifyContent:'space-between', marginBottom:10 }}>
            <div>
              <div style={{ fontSize:18, fontWeight:800, color:C.ink }}>Library Courtyard</div>
              <div style={{ fontSize:13, color:C.ink3 }}>Open area · Shaded benches</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize:20, fontWeight:800, color:C.g100 }}>9 min</div>
              <div style={{ fontSize:11, color:C.ink3 }}>total</div>
            </div>
          </Row>
          {/* Capacity — key V4 improvement */}
          <div style={{ background:C.m20, borderRadius:10, padding:'10px 12px', marginBottom:10 }}>
            <div style={{ fontSize:12, fontWeight:700, color:C.g80, marginBottom:4 }}>CAPACITY</div>
            <Row style={{ gap:12 }}>
              <div style={{ fontSize:14, color:C.ink }}>🪑 Seats 2</div>
              <div style={{ fontSize:14, color:C.ink }}>🧍 Space for 4 standing</div>
            </Row>
          </div>
          <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
            <Tag>🌿 Shade ✓</Tag>
            <Tag bg={C.m20}>👥 Medium crowd</Tag>
            <Tag bg={C.sky2} color={C.sky}>🔇 Keep voices low</Tag>
            <Tag bg={C.amb2} color={C.amb}>🚶 2 min walk</Tag>
          </div>
          <div style={{ marginTop:8, fontSize:12, color:C.ink3 }}>✓ Checked recently · Prototype estimate</div>
        </Card>
        <AnchorChip label="Group returns to:" value="Review slides 12–15 together"/>
        <div style={{ flex:1 }}/>
        <GreenBtn icon="👥">Start group reset</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S9: Shared Group Timer
function P4_GroupTimer() {
  return (
    <PhoneFrame>
      <div style={{ background:`linear-gradient(135deg,${C.g100},${C.g80})`, padding:'16px 20px 20px', flexShrink:0 }}>
        <Row style={{ justifyContent:'space-between' }}>
          <Tag bg="rgba(255,255,255,0.22)" color={C.wht}>👥 Group Reset</Tag>
          <Tag bg="rgba(255,255,255,0.15)" color={C.wht}>3 people</Tag>
        </Row>
        <div style={{ marginTop:10, fontSize:12, color:`${C.wht}99` }}>Library Courtyard · Shared timer</div>
      </div>
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'20px', gap:14 }}>
        <TimerCircle time="07:00" color={C.g80}/>
        <NaturePrompt text="Notice the shade and breeze all around. Take one calm moment." bg={C.m20}/>
        <div style={{ background:C.amb2, borderRadius:12, padding:'10px 14px', width:'100%', border:`1px solid ${C.amb}44` }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.ink }}>🔇 Keep voices low in this area</div>
          <div style={{ fontSize:11, color:C.ink3, marginTop:2 }}>This is a shared campus space</div>
        </div>
        <AnchorChip label="Group returns to:" value="Review slides 12–15 together"/>
      </div>
      <div style={{ padding:'0 20px 20px' }}>
        <GreenBtn>Heading back now</GreenBtn>
      </div>
    </PhoneFrame>
  );
}

// S10: Indoor / Window Fallback
function P4_IndoorFallback() {
  return (
    <PhoneFrame>
      <NavBar title="Indoor Option" back="Styles"/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div style={{ background:C.amb2, borderRadius:14, padding:'14px', border:`1px solid ${C.amb}44` }}>
          <Row style={{ gap:8 }}>
            <span style={{ fontSize:20 }}>☀️</span>
            <div>
              <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>Outdoor is warm now</div>
              <div style={{ fontSize:13, color:C.ink3 }}>34°C · Limited shaded seating</div>
            </div>
          </Row>
        </div>
        <div>
          <div style={{ fontSize:18, fontWeight:800, color:C.ink, marginBottom:4 }}>Indoor Nature Reset</div>
          <div style={{ fontSize:14, color:C.ink3 }}>A valid reset — connect with nature from inside.</div>
        </div>
        <Card style={{ border:`2px solid ${C.sky}` }}>
          <Row style={{ gap:12, marginBottom:10 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:C.sky2, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>🪟</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:16, fontWeight:700, color:C.ink }}>Window Reset</div>
              <div style={{ fontSize:12, color:C.ink3 }}>Library, Level 1 — North windows</div>
            </div>
            <div style={{ fontSize:18, fontWeight:800, color:C.g100 }}>5 min</div>
          </Row>
          <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
            <Tag bg={C.sky2} color={C.sky}>🪑 Indoor seating</Tag>
            <Tag bg={C.m20} color={C.g80}>🌿 Nature view</Tag>
            <Tag>❄️ Air-conditioned</Tag>
          </div>
        </Card>
        <NaturePrompt text="Rest your eyes on something green outside the window." bg={C.m20}/>
        <AnchorChip label="When I return:" value="Continue question 5"/>
        <div style={{ flex:1 }}/>
        <GreenBtn>Start indoor reset</GreenBtn>
        <GhostBtn color={C.sky}>Try outdoor instead</GhostBtn>
      </Stack>
    </PhoneFrame>
  );
}

Object.assign(window, {
  P4_FocusSession, P4_TaskAnchor, P4_StyleSelector, P4_StyleRec,
  P4_WhyRec, P4_SoloJourney, P4_GroupSetup, P4_GroupRec,
  P4_GroupTimer, P4_IndoorFallback,
});
