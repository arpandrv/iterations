// ============================================================
// PROTOTYPE 5 — Usual Reset + Shared Timer (V5)
// 14 screens: "Use my usual reset", improved group QR sharing
// ============================================================

// S1: Focus Session — "Use my usual reset" (KEY V5 SCREEN)
function P5_FocusSession() {
  return (
    <PhoneFrame>
      <Stack pad="0" gap={0} style={{ flex:1 }}>
        <div style={{ background:`linear-gradient(160deg,${C.g100},${C.g80})`, padding:'18px 20px 20px' }}>
          <AppLogo size={36}/>
          <Row style={{ marginTop:14, justifyContent:'space-between', alignItems:'baseline' }}>
            <div>
              <div style={{ fontSize:40, fontWeight:800, color:C.wht, letterSpacing:-2 }}>1:47</div>
              <div style={{ fontSize:13, color:`${C.wht}88` }}>hours in focus</div>
            </div>
            <Badge color={C.m100}>Good now</Badge>
          </Row>
          {/* Usual reset explanation */}
          <div style={{ marginTop:10, background:'rgba(255,255,255,0.15)', borderRadius:10, padding:'8px 12px' }}>
            <div style={{ fontSize:12, color:`${C.wht}88` }}>USUAL RESET</div>
            <Row style={{ justifyContent:'space-between' }}>
              <div style={{ fontSize:14, fontWeight:700, color:C.wht }}>🌿 Coolest · Library Courtyard</div>
              <span style={{ fontSize:12, color:`${C.wht}77` }}>Change</span>
            </Row>
            <div style={{ fontSize:11, color:`${C.wht}77`, marginTop:2 }}>Based on your last reset. Change anytime.</div>
          </div>
        </div>
        <Stack pad="16px" gap={10} style={{ flex:1 }}>
          {/* PRIMARY: Use my usual reset */}
          <div style={{ background:C.g100, borderRadius:14, padding:'18px', cursor:'pointer' }}>
            <div style={{ fontSize:16, fontWeight:800, color:C.wht, marginBottom:2 }}>Use my usual reset</div>
            <div style={{ fontSize:13, color:`${C.wht}bb` }}>Coolest · ~7 min total</div>
          </div>
          {/* Secondary actions */}
          <Row style={{ gap:8 }}>
            <div style={{ flex:1, background:C.wht, borderRadius:12, padding:'12px', border:`1px solid ${C.bdr}`, textAlign:'center', cursor:'pointer' }}>
              <div style={{ fontSize:13, fontWeight:600, color:C.ink }}>Choose style</div>
              <div style={{ fontSize:11, color:C.ink3 }}>Closest · Quietest · Coolest · Indoor</div>
            </div>
            <div style={{ flex:1, background:C.wht, borderRadius:12, padding:'12px', border:`1px solid ${C.bdr}`, textAlign:'center', cursor:'pointer' }}>
              <div style={{ fontSize:18, marginBottom:2 }}>👥</div>
              <div style={{ fontSize:13, fontWeight:600, color:C.ink }}>Group reset</div>
            </div>
          </Row>
          <GhostBtn>Skip today</GhostBtn>
        </Stack>
      </Stack>
    </PhoneFrame>
  );
}

// S2: Task Anchor
function P5_TaskAnchor() {
  return (
    <PhoneFrame>
      <NavBar title="Save your next step" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginBottom:4 }}>Before you go</div>
          <div style={{ fontSize:14, color:C.ink3, lineHeight:1.5 }}>Your saved step shows when you return — no rebuilding your thread.</div>
        </div>
        <div style={{ border:`2px solid ${C.g100}`, borderRadius:14, padding:'16px', background:C.m20 }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.g80, marginBottom:8 }}>I WILL RESUME…</div>
          <div style={{ fontSize:16, color:C.ink }}>Continue question 5</div>
        </div>
        <div style={{ background:C.wht, borderRadius:12, padding:'12px 14px', border:`1px solid ${C.bdr}` }}>
          <Row style={{ justifyContent:'space-between' }}>
            <div style={{ fontSize:13, color:C.ink3 }}>Use last: <span style={{ fontWeight:600, color:C.g80 }}>Finish article summary</span></div>
            <span style={{ fontSize:12, color:C.sky, fontWeight:600 }}>Use →</span>
          </Row>
        </div>
        <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
          {['Continue q.5','Check formula','Rerun test','Finish reading','Write summary'].map((s,i)=>(
            <div key={i} style={{ background:C.m20, borderRadius:20, padding:'6px 12px', border:`1px solid ${C.bdr}`, fontSize:12, color:C.g80, fontWeight:500, cursor:'pointer' }}>{s}</div>
          ))}
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>Save &amp; start usual reset</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S3: Usual Reset Recommendation
function P5_UsualRec() {
  return (
    <PhoneFrame>
      <NavBar title="Your usual reset" back=""/>
      <Stack pad="20px" gap={12} style={{ flex:1 }}>
        <Row style={{ justifyContent:'space-between' }}>
          <div style={{ fontSize:11, fontWeight:700, color:C.ink3, letterSpacing:1 }}>USUAL: COOLEST</div>
          <div style={{ fontSize:12, color:C.sky, fontWeight:600, cursor:'pointer' }}>Change style</div>
        </Row>
        <Card style={{ border:`2px solid ${C.g100}` }}>
          <Row style={{ justifyContent:'space-between', marginBottom:10 }}>
            <div>
              <div style={{ fontSize:20, fontWeight:800, color:C.ink }}>Library Courtyard Shade</div>
              <div style={{ fontSize:13, color:C.ink3 }}>Coolest nearby option</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize:24, fontWeight:800, color:C.g100 }}>7 min</div>
              <div style={{ fontSize:11, color:C.ink3 }}>total</div>
            </div>
          </Row>
          <div style={{ background:C.m20, borderRadius:10, padding:'10px 12px', marginBottom:10 }}>
            <Row style={{ justifyContent:'space-around' }}>
              <div style={{ textAlign:'center' }}><div style={{ fontSize:15, fontWeight:800, color:C.sky }}>2m</div><div style={{ fontSize:10, color:C.ink3 }}>walk</div></div>
              <div style={{ color:C.bdr, fontSize:18 }}>→</div>
              <div style={{ textAlign:'center' }}><div style={{ fontSize:15, fontWeight:800, color:C.g100 }}>3m</div><div style={{ fontSize:10, color:C.ink3 }}>reset</div></div>
              <div style={{ color:C.bdr, fontSize:18 }}>→</div>
              <div style={{ textAlign:'center' }}><div style={{ fontSize:15, fontWeight:800, color:C.sky }}>2m</div><div style={{ fontSize:10, color:C.ink3 }}>return</div></div>
            </Row>
          </div>
          <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
            <Tag>🌿 Strong shade</Tag>
            <Tag bg={C.sky2} color={C.sky}>🌬 Light breeze</Tag>
            <Tag bg={C.m20}>🪑 Seating likely</Tag>
            <Tag bg={C.amb2} color={C.amb}>👥 Medium crowd</Tag>
          </div>
          <div style={{ marginTop:8, fontSize:12, color:C.ink3 }}>✓ Checked recently · Prototype estimate based on shade, weather &amp; recent spot feedback</div>
        </Card>
        <AnchorChip label="When I return:" value="Continue question 5"/>
        <Row style={{ gap:8 }}>
          {['Change style','Indoor Nature','Why this spot?'].map((a,i)=>(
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

// S4: Change Reset Style
function P5_ChangeStyle() {
  return (
    <PhoneFrame>
      <NavBar title="Change style" back="Reset"/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:18, fontWeight:800, color:C.ink, marginBottom:4 }}>Reset style</div>
          <div style={{ fontSize:14, color:C.ink3 }}>This becomes your new usual reset.</div>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
          <StyleTile icon="⚡" label="Closest" desc="Shortest walk, quickest break" selected={false}/>
          <StyleTile icon="🤫" label="Quietest" desc="Lower crowd & noise" selected={false} color={C.sky}/>
          <StyleTile icon="🌿" label="Coolest" desc="Shade-first for heat" selected={true} color={C.g100}/>
          <StyleTile icon="🪟" label="Indoor Nature" desc="Window reset, stay inside" selected={false} color={C.sky}/>
        </div>
        <div style={{ background:C.m20, borderRadius:12, padding:'12px 14px', border:`1px solid ${C.bdr}` }}>
          <div style={{ fontSize:13, color:C.ink2 }}>
            ✅ <strong>Coolest</strong> — shade-first spot, best for Darwin heat. Will be saved as your usual reset.
          </div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn>Use Coolest reset</GreenBtn>
        <GhostBtn color={C.ink3}>Keep current usual</GhostBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S5: Why This Spot
function P5_WhyThisSpot() {
  return (
    <PhoneFrame>
      <NavBar title="Why this spot?" back="Reset"/>
      <Scroll>
        <div style={{ background:C.m20, borderRadius:14, padding:'14px', border:`1px solid ${C.bdr}` }}>
          <div style={{ fontSize:14, fontWeight:700, color:C.ink, marginBottom:2 }}>Usual style: Coolest</div>
          <div style={{ fontSize:13, color:C.ink3 }}>Chosen because Library Courtyard has strongest shade + light breeze right now</div>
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
          <div style={{ fontSize:12, color:C.sky, fontWeight:600 }}>ℹ Prototype estimate based on shade maps, weather, and recent spot feedback. Not a live guarantee.</div>
        </div>
        <GreenBtn>Start reset journey</GreenBtn>
      </Scroll>
    </PhoneFrame>
  );
}

// S6: Reset Journey
function P5_ResetJourney() {
  return (
    <PhoneFrame>
      <NavBar title="Reset Journey" back=""/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <ProgressSteps steps={['Walk','Notice','Return']} cur={0}/>
        <Card style={{ border:`2px solid ${C.sky}`, background:C.sky2 }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.sky, marginBottom:6 }}>NOW → WALK</div>
          <div style={{ fontSize:18, fontWeight:800, color:C.ink, marginBottom:6 }}>Library Courtyard Shade</div>
          <div style={{ fontSize:13, color:C.ink2, lineHeight:1.5, marginBottom:8 }}>Leave library entrance → Right walkway → Past cafe → Shaded courtyard benches ahead</div>
          <Tag bg={C.sky2} color={C.sky}>🚶 ~2 min walk</Tag>
        </Card>
        <Card>
          <Row style={{ gap:10 }}>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:12, color:C.ink3 }}>NEXT</div>
              <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>3 min nature reset</div>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:12, color:C.ink3 }}>THEN</div>
              <div style={{ fontSize:14, fontWeight:700, color:C.ink }}>2 min return</div>
            </div>
          </Row>
        </Card>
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
function P5_Timer() {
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

// S8: Return Cue
function P5_ReturnCue() {
  return (
    <PhoneFrame>
      <Stack pad="0" gap={0} style={{ flex:1 }}>
        <div style={{ background:`linear-gradient(160deg,${C.g80},${C.g60})`, padding:'28px 24px 20px', textAlign:'center' }}>
          <ProgressSteps steps={['Walk','Notice','Return']} cur={2}/>
          <div style={{ fontSize:28, fontWeight:800, color:C.wht, marginTop:10 }}>Time to head back</div>
          <div style={{ fontSize:14, color:`${C.wht}bb`, marginTop:4 }}>About 2 min back to the library</div>
        </div>
        <Stack pad="20px" gap={12} style={{ flex:1 }}>
          <Card>
            <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:4 }}>RETURN ROUTE</div>
            <div style={{ fontSize:14, color:C.ink }}>← Reverse · Past cafe · Library entrance</div>
          </Card>
          <AnchorChip label="Start here when you're back:" value="Continue question 5"/>
          <div style={{ flex:1 }}/>
          <GreenBtn>I'm back — resume study</GreenBtn>
          <div style={{ textAlign:'center' }}><span style={{ fontSize:13, color:C.ink3 }}>Need 2 more minutes?</span></div>
        </Stack>
      </Stack>
    </PhoneFrame>
  );
}

// S9: Resume Focus
function P5_ResumeFocus() {
  return (
    <PhoneFrame>
      <Stack pad="24px" gap={18} style={{ flex:1, alignItems:'center' }}>
        <div style={{ textAlign:'center' }}>
          <div style={{ fontSize:36 }}>🌿</div>
          <div style={{ fontSize:24, fontWeight:800, color:C.ink, marginTop:10 }}>Welcome back</div>
          <div style={{ fontSize:14, color:C.ink3, marginTop:4 }}>Coolest reset · 7 min complete</div>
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

// S10: Indoor Nature Reset (valid path, not fallback)
function P5_IndoorNature() {
  return (
    <PhoneFrame>
      <NavBar title="Indoor Nature Reset" back="Reset"/>
      <Stack pad="20px" gap={14} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginBottom:4 }}>Indoor Nature Reset</div>
          <div style={{ fontSize:14, color:C.ink3, lineHeight:1.5 }}>A valid reset choice — connect with nature from inside the library.</div>
        </div>
        <Card style={{ border:`2px solid ${C.sky}` }}>
          <Row style={{ gap:12, marginBottom:12 }}>
            <div style={{ width:48, height:48, borderRadius:14, background:C.sky2, display:'flex', alignItems:'center', justifyContent:'center', fontSize:24 }}>🪟</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:16, fontWeight:700, color:C.ink }}>Window reset</div>
              <div style={{ fontSize:12, color:C.ink3 }}>Library entrance window seats</div>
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
        <NaturePrompt text="Rest your eyes on something green outside the window." bg={C.m20}/>
        <AnchorChip label="When I return:" value="Continue question 5"/>
        <div style={{ flex:1 }}/>
        <GreenBtn>Start indoor reset · 5 min</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S11: Group Setup
function P5_GroupSetup() {
  return (
    <PhoneFrame>
      <NavBar title="Group Reset" back="Session"/>
      <Stack pad="20px" gap={12} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginBottom:4 }}>Group setup</div>
          <div style={{ fontSize:14, color:C.ink3 }}>Shared timer and group-suitable spot.</div>
        </div>
        <Row style={{ gap:8 }}>
          <Card style={{ flex:1, padding:'12px', textAlign:'center' }}>
            <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:8 }}>SIZE</div>
            <Row style={{ gap:6, justifyContent:'center' }}>
              {[2,3,4].map((n,i)=>(
                <div key={i} style={{ width:36, height:36, borderRadius:10, border:`2px solid ${i===1?C.g100:C.bdr}`, display:'flex', alignItems:'center', justifyContent:'center', background:i===1?C.m20:C.wht }}>
                  <span style={{ fontSize:14, fontWeight:700, color:i===1?C.g100:C.ink }}>{n}</span>
                </div>
              ))}
            </Row>
          </Card>
          <Card style={{ flex:1, padding:'12px', textAlign:'center' }}>
            <div style={{ fontSize:12, fontWeight:700, color:C.ink3, marginBottom:8 }}>LENGTH</div>
            <Row style={{ gap:6, justifyContent:'center' }}>
              {['5m','7m','10m'].map((n,i)=>(
                <div key={i} style={{ flex:1, borderRadius:10, padding:'8px 4px', border:`2px solid ${i===1?C.g100:C.bdr}`, textAlign:'center', background:i===1?C.m20:C.wht }}>
                  <span style={{ fontSize:13, fontWeight:600, color:i===1?C.g100:C.ink }}>{n}</span>
                </div>
              ))}
            </Row>
          </Card>
        </Row>
        <div style={{ border:`2px solid ${C.g100}`, borderRadius:14, padding:'14px', background:C.m20 }}>
          <div style={{ fontSize:12, fontWeight:700, color:C.g80, marginBottom:6 }}>GROUP NEXT TASK</div>
          <div style={{ fontSize:15, color:C.ink }}>Review slides 12–15 together</div>
          <div style={{ fontSize:12, color:C.ink3, marginTop:4 }}>e.g. Questions 20–30, Slides 12–15</div>
        </div>
        <div style={{ flex:1 }}/>
        <GreenBtn icon="👥">Find group spot</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S12: Group Recommendation
function P5_GroupRec() {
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
              <div style={{ fontSize:12, color:C.ink3 }}>Open area · South side</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize:20, fontWeight:800, color:C.g100 }}>9 min</div>
              <div style={{ fontSize:11, color:C.ink3 }}>total</div>
            </div>
          </Row>
          <div style={{ background:C.m20, borderRadius:10, padding:'10px 12px', marginBottom:10 }}>
            <div style={{ fontSize:12, fontWeight:700, color:C.g80, marginBottom:4 }}>CAPACITY</div>
            <Row style={{ gap:16 }}>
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

// S13: Share Group Timer (QR/Link/Phone — V5 key improvement)
function P5_ShareTimer() {
  return (
    <PhoneFrame>
      <NavBar title="Share timer" back="Group spot"/>
      <Stack pad="20px" gap={12} style={{ flex:1 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:800, color:C.ink, marginBottom:4 }}>Share the group timer</div>
          <div style={{ fontSize:14, color:C.ink3, lineHeight:1.5 }}>Everyone sees the same timer. No app download needed for testing.</div>
        </div>
        {/* QR option */}
        <Card style={{ border:`2px solid ${C.g100}` }}>
          <Row style={{ gap:14 }}>
            <div style={{ width:60, height:60, background:C.ink, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <div style={{ width:44, height:44, background:C.wht, borderRadius:4, display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:2, padding:4 }}>
                {Array(16).fill(0).map((_,i)=>(
                  <div key={i} style={{ background:[0,1,2,4,5,8,10,11,14,15].includes(i)?C.ink:C.wht, borderRadius:1 }}/>
                ))}
              </div>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:15, fontWeight:700, color:C.ink }}>Show QR code</div>
              <div style={{ fontSize:12, color:C.ink3, marginTop:2 }}>Others scan with phone camera</div>
            </div>
            <div style={{ width:28, height:28, borderRadius:14, border:`2px solid ${C.g100}`, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <div style={{ width:10, height:10, borderRadius:5, background:C.g100 }}/>
            </div>
          </Row>
        </Card>
        {/* Link option */}
        <Card>
          <Row style={{ gap:14 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:C.sky2, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>🔗</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:15, fontWeight:700, color:C.ink }}>Copy timer link</div>
              <div style={{ fontSize:12, color:C.ink3, marginTop:2 }}>Share via WhatsApp, Messages, etc.</div>
            </div>
            <div style={{ width:28, height:28, borderRadius:14, border:`2px solid ${C.bdr}` }}/>
          </Row>
        </Card>
        {/* One phone option */}
        <Card>
          <Row style={{ gap:14 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:C.m20, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>📱</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:15, fontWeight:700, color:C.ink }}>Start on this phone only</div>
              <div style={{ fontSize:12, color:C.ink3, marginTop:2 }}>Pass around to show timer</div>
            </div>
            <div style={{ width:28, height:28, borderRadius:14, border:`2px solid ${C.bdr}` }}/>
          </Row>
        </Card>
        <div style={{ flex:1 }}/>
        <GreenBtn>Start group timer → 7 min</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

// S14: Group Return Cue
function P5_GroupReturnCue() {
  return (
    <PhoneFrame>
      <div style={{ background:`linear-gradient(135deg,${C.g100},${C.g80})`, padding:'24px 24px 22px', textAlign:'center', flexShrink:0 }}>
        <Tag bg="rgba(255,255,255,0.22)" color={C.wht}>👥 Group Reset Complete</Tag>
        <div style={{ fontSize:44, fontWeight:800, color:C.wht, marginTop:12 }}>00:00</div>
        <div style={{ fontSize:15, fontWeight:700, color:C.m100, marginTop:4 }}>Group reset complete!</div>
        <div style={{ fontSize:13, color:`${C.wht}bb`, marginTop:2 }}>About 2 min back to the library</div>
      </div>
      <Stack pad="18px" gap={12} style={{ flex:1 }}>
        <NaturePrompt text="Notice the shade and breeze all around before heading back." bg={C.m20}/>
        <AnchorChip label="Group returns to:" value="Review slides 12–15 together"/>
        <div style={{ flex:1 }}/>
        <GreenBtn>We're back 👋</GreenBtn>
      </Stack>
    </PhoneFrame>
  );
}

Object.assign(window, {
  P5_FocusSession, P5_TaskAnchor, P5_UsualRec, P5_ChangeStyle,
  P5_WhyThisSpot, P5_ResetJourney, P5_Timer, P5_ReturnCue,
  P5_ResumeFocus, P5_IndoorNature, P5_GroupSetup, P5_GroupRec,
  P5_ShareTimer, P5_GroupReturnCue,
});
