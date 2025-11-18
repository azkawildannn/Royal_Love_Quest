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
    {key:'pos1', label:'Heart Tower', x:'13%', y:'42%', mobileX:'13%', mobileY:'42%', route:'/pos1', icon:'💖'},
    {key:'pos2', label:'Royal Kitchen', x:'53%', y:'54%', mobileX:'53%', mobileY:'54%', route:'/pos2', icon:'🍞'},
    {key:'pos3', label:'Ancient Library', x:'72%', y:'58%', mobileX:'78%', mobileY:'62%', route:'/pos3', icon:'📚'},
    {key:'pos4', label:'Moonlight Garden', x:'20%', y:'70%', mobileX:'20%', mobileY:'70%', route:'/pos4', icon:'🌙'},
    {key:'final', label:'Golden Castle Gate', x:'50%', y:'20%', mobileX:'50%', mobileY:'22%', route:'/final', icon:'🏰'}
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
      <div style={{
        minHeight:'100svh',
        height:'100svh',
        position:'relative',
        backgroundImage:'url(/background/royal-map.png)',
        backgroundSize:'cover',
        backgroundPosition:'center'
      }}>
        <button className="btn secondary" onClick={()=>setShowGuide(true)} style={{position:'fixed',top:12,left:12,zIndex:50,padding:'6px 10px',borderRadius:999}}>Panduan</button>
        <div className="mapPins" style={{zIndex:3}}>
          {pins.map(p=>{
            const locked = !isAllowed(p.key)
            const isNext = p.key===nextKey&&!locked
            const posX = isMobile ? p.mobileX : p.x
            const posY = isMobile ? p.mobileY : p.y
            return (
              <motion.div 
                key={p.key} 
                className={`pin ${locked?'locked':''} ${isNext?'next':''}`} 
                style={{
                  left:posX,
                  top:posY,
                  transform:'translate(-50%, -50%)'
                }}
                animate={locked?{scale:1, y:0}:{scale:1, y:[0,-6,0]}}
                transition={{duration:2, repeat:Infinity, ease:'easeInOut'}}
                whileHover={{scale:locked?1:1.12}}
                onClick={()=>handlePinClick(p,locked)}>
                
                {/* Efek berkilau untuk pos yang akan dibuka */}
                {isNext && (
                  <>
                    {/* Outer glow - lebih besar dan terang */}
                    <motion.div
                      style={{
                        position:'absolute',
                        top:'50%',
                        left:'50%',
                        width:'120px',
                        height:'120px',
                        marginLeft:'-60px',
                        marginTop:'-60px',
                        borderRadius:'50%',
                        background:'radial-gradient(circle, rgba(246,196,83,0.7) 0%, rgba(246,196,83,0.4) 30%, rgba(246,196,83,0.2) 50%, transparent 70%)',
                        pointerEvents:'none',
                        zIndex:-1,
                        filter:'blur(8px)'
                      }}
                      animate={{
                        scale:[1, 1.4, 1],
                        opacity:[0.9, 0.5, 0.9]
                      }}
                      transition={{
                        duration:1.5,
                        repeat:Infinity,
                        ease:'easeInOut'
                      }}
                    />
                    {/* Inner glow */}
                    <motion.div
                      style={{
                        position:'absolute',
                        top:'50%',
                        left:'50%',
                        width:'90px',
                        height:'90px',
                        marginLeft:'-45px',
                        marginTop:'-45px',
                        borderRadius:'50%',
                        background:'radial-gradient(circle, rgba(246,196,83,0.6) 0%, rgba(246,196,83,0.3) 40%, transparent 70%)',
                        pointerEvents:'none',
                        zIndex:-1
                      }}
                      animate={{
                        scale:[1, 1.2, 1],
                        opacity:[0.8, 0.4, 0.8]
                      }}
                      transition={{
                        duration:2,
                        repeat:Infinity,
                        ease:'easeInOut',
                        delay:0.2
                      }}
                    />
                    {/* Pulsing ring */}
                    <motion.div
                      style={{
                        position:'absolute',
                        top:'50%',
                        left:'50%',
                        width:'70px',
                        height:'70px',
                        marginLeft:'-35px',
                        marginTop:'-35px',
                        borderRadius:'50%',
                        border:'3px solid rgba(246,196,83,0.8)',
                        pointerEvents:'none',
                        zIndex:-1
                      }}
                      animate={{
                        scale:[1, 1.6, 1],
                        opacity:[1, 0, 1]
                      }}
                      transition={{
                        duration:2,
                        repeat:Infinity,
                        ease:'easeOut',
                        delay:0.3
                      }}
                    />
                    {/* Sparkles - lebih besar dan terang */}
                    {[0,1,2,3,4,5,6,7].map(i=>(
                      <motion.div
                        key={i}
                        style={{
                          position:'absolute',
                          top:'50%',
                          left:'50%',
                          width:'6px',
                          height:'6px',
                          background:'#F6C453',
                          borderRadius:'50%',
                          pointerEvents:'none',
                          boxShadow:'0 0 12px rgba(246,196,83,1), 0 0 20px rgba(246,196,83,0.6)'
                        }}
                        animate={{
                          x:[0, Math.cos(i*Math.PI/4)*40, 0],
                          y:[0, Math.sin(i*Math.PI/4)*40, 0],
                          opacity:[0, 1, 0],
                          scale:[0, 2, 0]
                        }}
                        transition={{
                          duration:2.5,
                          repeat:Infinity,
                          ease:'easeOut',
                          delay:i*0.15
                        }}
                      />
                    ))}
                    {/* Star sparkles */}
                    {[0,1,2,3].map(i=>(
                      <motion.div
                        key={`star-${i}`}
                        style={{
                          position:'absolute',
                          top:'50%',
                          left:'50%',
                          fontSize:'12px',
                          pointerEvents:'none',
                          textShadow:'0 0 8px rgba(246,196,83,1)'
                        }}
                        animate={{
                          x:[0, Math.cos(i*Math.PI/2 + Math.PI/4)*35],
                          y:[0, Math.sin(i*Math.PI/2 + Math.PI/4)*35],
                          opacity:[0, 1, 0],
                          scale:[0, 1.2, 0],
                          rotate:[0, 180, 360]
                        }}
                        transition={{
                          duration:2,
                          repeat:Infinity,
                          ease:'easeOut',
                          delay:i*0.25 + 0.5
                        }}
                      >
                        ✨
                      </motion.div>
                    ))}
                  </>
                )}
                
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
                left:isMobile ? nextPin.mobileX : nextPin.x,
                top:`calc(${isMobile ? nextPin.mobileY : nextPin.y} - clamp(36px, 8vw, 50px))`,
                transform:'translateX(-50%)',
                pointerEvents:'none',
                zIndex:10,
                display:'flex',
                justifyContent:'center',
                alignItems:'center'
              }}
            >
              <svg 
                width="40" 
                height="40" 
                viewBox="0 0 40 40" 
                style={{
                  filter:'drop-shadow(0 4px 12px rgba(255,23,68,0.8)) drop-shadow(0 0 8px rgba(255,23,68,0.6))',
                  width:'clamp(36px, 8vw, 48px)',
                  height:'clamp(36px, 8vw, 48px)',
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
      </div>
      <RoyalModal open={!!lockedMsg} title="Lokasi Terkunci" onClose={()=>setLockedMsg(null)}
        actions={<button className="btn" onClick={()=>setLockedMsg(null)}>Mengerti</button>}>
        {lockedMsg}
      </RoyalModal>
      <RoyalModal open={showGuide} title="Panduan" onClose={()=>setShowGuide(false)}
        actions={<button className="btn" onClick={()=>setShowGuide(false)}>Paham</button>}>
        <div style={{fontSize:'13px',lineHeight:'1.6'}}>
          <div style={{marginBottom:'8px',opacity:0.9}}>
            Selesaikan pos secara berurutan untuk membuka Golden Castle Gate
          </div>
          <div style={{padding:'8px 12px',background:'rgba(246,196,83,.12)',borderRadius:'8px',border:'1px solid rgba(246,196,83,.25)',fontSize:'12px'}}>
            <span style={{color:'var(--gold)',fontWeight:'600'}}>Mulai: </span>
            <span>{nextPin?.label}</span>
          </div>
        </div>
      </RoyalModal>
    </TransitionWrapper>
  )
}
