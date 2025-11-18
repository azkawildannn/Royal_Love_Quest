import React, { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function PuzzleEngine({src='/optimized/images/puzzle.webp', size=3, onComplete}){
  const tiles=useMemo(()=>Array.from({length:size*size},(_,i)=>i),[size])
  const [order,setOrder]=useState(()=>shuffle(tiles))
  const [sel,setSel]=useState(null)
  const [imgSrc,setImgSrc]=useState(src)
  const [bw,setBw]=useState(null)
  const [swapping,setSwapping]=useState(false)
  const [solved,setSolved]=useState(false)
  const [particles,setParticles]=useState([])
  
  useEffect(()=>{
    const isSolved=order.every((v,i)=>v===i)
    if(isSolved && !solved){
      setSolved(true)
      // Create celebration particles
      const newParticles = Array.from({length:20},(_,i)=>({
        id:Date.now()+i,
        x:Math.random()*100,
        y:Math.random()*100,
        delay:Math.random()*0.3
      }))
      setParticles(newParticles)
      setTimeout(()=>{
        onComplete&&onComplete()
      },800)
    }
  },[order,onComplete,solved])
  useEffect(()=>{
    const test=new Image()
    test.onload=()=>setImgSrc(src)
    test.onerror=()=>setImgSrc('/images/puzzle.jpg')
    test.src=src
  },[src])
  useEffect(()=>{
    const calc=()=>{
      const w=window.innerWidth
      const h=window.innerHeight
      const ui=document.querySelector('.ui')
      const uiH=ui?ui.offsetHeight+24:80
      const overhead=220
      const rows=size
      const columns=size
      const gap=12
      const avail=Math.max(260,h-overhead-uiH)
      const byH=(avail - gap*(rows-1)) * columns / rows + gap*(columns-1)
      const byW=Math.min(w*0.44,560)
      setBw(Math.max(260,Math.min(byH,byW)))
    }
    calc()
    window.addEventListener('resize',calc)
    return()=>window.removeEventListener('resize',calc)
  },[size])
  const click=(i)=>{
    if(swapping) return
    if(sel===null){
      setSel(i)
    }else{
      setSwapping(true)
      const o=[...order]
      const a=sel
      const b=i
      ;[o[a],o[b]]=[o[b],o[a]]
      setOrder(o)
      setSel(null)
      setTimeout(()=>setSwapping(false),400)
    }
  }
  return (
    <div className="card glass" style={{userSelect:'none',position:'relative',overflow:'visible'}}>
      {/* Success particles */}
      <AnimatePresence>
        {solved && particles.map(p=>(
          <motion.div
            key={p.id}
            initial={{opacity:0,scale:0,x:`${p.x}%`,y:`${p.y}%`}}
            animate={{
              opacity:[0,1,0],
              scale:[0,1.5,0],
              y:[`${p.y}%`,`${p.y-30}%`]
            }}
            exit={{opacity:0}}
            transition={{
              duration:1.5,
              delay:p.delay,
              ease:'easeOut'
            }}
            style={{
              position:'absolute',
              fontSize:'20px',
              pointerEvents:'none',
              zIndex:10
            }}
          >
            {['✨','💖','⭐','🌟'][Math.floor(Math.random()*4)]}
          </motion.div>
        ))}
      </AnimatePresence>
      
      <motion.div 
        className="grid" 
        style={{
          gridTemplateColumns:`repeat(${size},1fr)`,
          gap:12,
          width:bw??undefined,
          maxWidth:'min(84vw, 560px)',
          margin:'0 auto'
        }}
        animate={solved?{
          scale:[1,1.02,1],
          rotateZ:[0,1,-1,0]
        }:{}}
        transition={{
          duration:0.6,
          ease:'easeInOut'
        }}
      >
        {order.map((v,i)=>{
          const x=(v%size)*(100/(size-1))
          const y=(Math.floor(v/size))*(100/(size-1))
          return (
            <motion.div 
              key={`${i}-${v}`}
              layout
              layoutId={`tile-${v}`}
              onClick={()=>click(i)} 
              className="memCard" 
              animate={{
                scale:solved?1.05:1
              }}
              transition={{
                layout:{duration:0.3,type:'spring',stiffness:350,damping:30},
                scale:{duration:0.3}
              }}
              whileHover={!solved?{
                scale:1.05,
                y:-4,
                boxShadow:'0 8px 24px rgba(246,196,83,0.4)'
              }:{}}
              whileTap={!solved?{scale:0.98}:{}}
              style={{
                backgroundImage:`url(${imgSrc})`,
                backgroundSize:`${size*100}% ${size*100}%`,
                backgroundPosition:`${x}% ${y}%`,
                backgroundRepeat:'no-repeat',
                border: i===sel
                  ?`3px solid var(--gold)`
                  : solved
                    ? `3px solid rgba(246,196,83,0.8)`
                    : '2px solid rgba(255,255,255,.25)',
                borderRadius:8,
                cursor:solved?'default':'pointer',
                boxShadow: i===sel
                  ?'0 0 24px rgba(246,196,83,0.8), 0 4px 12px rgba(0,0,0,0.3)'
                  : solved
                    ? '0 0 20px rgba(246,196,83,0.6), 0 8px 24px rgba(246,196,83,0.3)'
                    : '0 2px 8px rgba(0,0,0,0.3)',
                position:'relative',
                overflow:'hidden'
              }}
            >
              {/* Success glow - static, no blinking */}
              {solved && (
                <motion.div
                  initial={{opacity:0}}
                  animate={{opacity:0.4}}
                  transition={{
                    duration:0.5,
                    ease:'easeOut'
                  }}
                  style={{
                    position:'absolute',
                    inset:-4,
                    background:'radial-gradient(circle, rgba(246,196,83,0.3), transparent 70%)',
                    pointerEvents:'none',
                    borderRadius:8
                  }}
                />
              )}
            </motion.div>
          )
        })}
      </motion.div>
      
      <div style={{marginTop:12,display:'flex',gap:8,justifyContent:'center'}}>
        <motion.button 
          className="btn" 
          onClick={()=>{
            setOrder(shuffle(tiles))
            setSolved(false)
            setParticles([])
          }}
          whileHover={{scale:1.05}}
          whileTap={{scale:0.95}}
          disabled={swapping}
          style={{opacity:swapping?0.5:1}}
        >
          Acak
        </motion.button>
      </div>
    </div>
  )
}

function shuffle(a){
  const r=[...a]
  for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}
  return r
}
