import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import AnimatedBackground from '../components/AnimatedBackground.jsx'
import TransitionWrapper from '../components/TransitionWrapper.jsx'
import { useGame } from '../context/GameProvider.jsx'
import RoyalModal from '../components/RoyalModal.jsx'

export default function MapPage(){
  const nav=useNavigate()
  const { progress }=useGame()
  const [showGuide,setShowGuide]=React.useState(true)
  const [isMobile,setIsMobile]=React.useState(window.innerWidth<=768)
  React.useEffect(()=>{
    const handleResize=()=>setIsMobile(window.innerWidth<=768)
    window.addEventListener('resize',handleResize)
    return()=>window.removeEventListener('resize',handleResize)
  },[])
  const pins=[
    {key:'pos1', label:'Heart Tower', x:'20%', y:'35%', route:'/pos1', icon:'💖'},
    {key:'pos2', label:'Royal Kitchen', x:'46%', y:'58%', route:'/pos2', icon:'🍞'},
    {key:'pos3', label:'Ancient Library', x:'66%', y:'32%', route:'/pos3', icon:'📚'},
    {key:'pos4', label:'Moonlight Garden', x:'78%', y:'74%', route:'/pos4', icon:'🌙'},
    {key:'final', label:'Golden Castle Gate', x:'50%', y:'12%', route:'/final', icon:'🏰'}
  ]
  const unlockedFinal=progress.pos1&&progress.pos2&&progress.pos3&&progress.pos4
  const order=['pos1','pos2','pos3','pos4']
  const isAllowed=(key)=>{
    if(key==='pos1') return true
    if(key==='final') return unlockedFinal
    const idx=order.indexOf(key)
    if(idx<=0) return true
    return progress[order[idx-1]]
  }
  const nextKey = unlockedFinal ? 'final' : order.find(k=>!progress[k]) || 'final'
  const nextPin = pins.find(p=>p.key===nextKey)
  const [lockedMsg,setLockedMsg]=React.useState(null)
  const handlePinClick=(p,locked)=>{
    if(!locked){nav(p.route);return}
    const idx=order.indexOf(p.key)
    const prev=order[idx-1]
    const prevLabel=pins.find(pp=>pp.key===prev)?.label
    setLockedMsg(prevLabel?`Lokasi ini terkunci. Selesaikan ${prevLabel} terlebih dahulu.`:'Lokasi ini terkunci.')
  }
  return (
    <TransitionWrapper>
      <AnimatedBackground src="/background/royal-map.png">
        <button className="btn secondary" onClick={()=>setShowGuide(true)} style={{position:'fixed',top:12,left:12,zIndex:50,padding:'6px 10px',borderRadius:999}}>Panduan</button>
        <div className="mapPins" style={{zIndex:3}}>
          {pins.map(p=>{
            const locked = !isAllowed(p.key)
            return (
              <motion.div key={p.key} className={`pin ${locked?'locked':''} ${p.key===nextKey&&!locked?'next':''}`} style={{left:p.x,top:p.y}}
                animate={locked?{scale:1, y:0}:{scale:1, y:[0,-6,0]}}
                transition={{duration:2, repeat:Infinity, ease:'easeInOut'}}
                whileHover={{scale:locked?1:1.12}}
                onClick={()=>handlePinClick(p,locked)}>
                <motion.div style={{fontSize:22}} animate={locked?{rotate:0}:{rotate:[0,8,-8,0]}} transition={{duration:3, repeat:Infinity}}>
                  {locked?'🔒':p.icon}
                </motion.div>
                <div className="pinLabel">{p.label}</div>
              </motion.div>
            )
          })}
          {nextPin && (
            <motion.div 
              initial={{opacity:0,y:-5}} 
              animate={{opacity:[0.9,1,0.9],y:[-5,-2,-5]}} 
              transition={{duration:2,repeat:Infinity,ease:'easeInOut'}} 
              style={{
                position:'absolute',
                left:nextPin.x,
                top:`calc(${nextPin.y} - ${isMobile?'28px':'42px'})`,
                marginLeft:0,
                transform:`translateX(calc(-50% - ${isMobile?'0.5px':'1px'}))`,
                pointerEvents:'none',
                zIndex:10
              }}
            >
              <svg 
                width="40" 
                height="40" 
                viewBox="0 0 40 40" 
                style={{
                  filter:'drop-shadow(0 4px 12px rgba(0,0,0,0.8))',
                  width:'clamp(28px, 5vw, 40px)',
                  height:'clamp(28px, 5vw, 40px)',
                  display:'block'
                }}
              >
                <path 
                  d="M20 5 L20 28 M20 28 L14 22 M20 28 L26 22" 
                  stroke="#FF1744" 
                  strokeWidth="5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  fill="none"
                />
                <circle cx="20" cy="32" r="3" fill="#FF1744" />
              </svg>
            </motion.div>
          )}
        </div>
      </AnimatedBackground>
      <RoyalModal open={!!lockedMsg} title="Lokasi Terkunci" onClose={()=>setLockedMsg(null)}
        actions={<button className="btn" onClick={()=>setLockedMsg(null)}>Mengerti</button>}>
        {lockedMsg}
      </RoyalModal>
      <RoyalModal open={showGuide} title="Panduan Perjalanan" onClose={()=>setShowGuide(false)}
        actions={<button className="btn" onClick={()=>setShowGuide(false)}>Paham</button>}>
        <div style={{lineHeight:'1.8'}}>
          <div style={{fontSize:'14px',marginBottom:'12px',color:'var(--gold)',fontWeight:'600'}}>Urutan:</div>
          <div style={{fontSize:'14px',lineHeight:'2',paddingLeft:'8px'}}>
            Heart Tower → Royal Kitchen → Ancient Library → Moonlight Garden → Golden Castle Gate
          </div>
          <div style={{marginTop:'16px',padding:'10px 14px',background:'rgba(246,196,83,.15)',borderRadius:'8px',border:'1px solid rgba(246,196,83,.3)',fontSize:'14px'}}>
            <span style={{color:'var(--gold)',fontWeight:'600'}}>Mulai dari: </span>
            <span>{nextPin?.label}</span>
          </div>
        </div>
      </RoyalModal>
    </TransitionWrapper>
  )
}
