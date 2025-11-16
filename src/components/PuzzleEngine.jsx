import React, { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'

export default function PuzzleEngine({src='/images/puzzle.png', size=3, onComplete}){
  const tiles=useMemo(()=>Array.from({length:size*size},(_,i)=>i),[size])
  const [order,setOrder]=useState(()=>shuffle(tiles))
  const [sel,setSel]=useState(null)
  const [imgSrc,setImgSrc]=useState(src)
  const [bw,setBw]=useState(null)
  useEffect(()=>{
    const solved=order.every((v,i)=>v===i)
    if(solved){onComplete&&onComplete()}
  },[order,onComplete])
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
    if(sel===null){setSel(i)}else{const o=[...order];const a=sel;const b=i;[o[a],o[b]]=[o[b],o[a]];setOrder(o);setSel(null)}
  }
  return (
    <div className="card glass" style={{userSelect:'none'}}>
      <div className="grid" style={{gridTemplateColumns:`repeat(${size},1fr)`,gap:12,width:bw??undefined,maxWidth:'min(84vw, 560px)',margin:'0 auto'}}>
        {order.map((v,i)=>{
          const x=(v%size)*(100/size)
          const y=(Math.floor(v/size))*(100/size)
          return (
            <motion.div 
              key={i} 
              onClick={()=>click(i)} 
              className="memCard" 
              initial={{opacity:0,scale:0.8}}
              animate={{
                opacity:1,
                scale:1,
                backgroundImage:`url(${imgSrc})`,
                backgroundSize:`${size*100}% ${size*100}%`,
                backgroundPosition:`${x}% ${y}%`
              }}
              transition={{
                opacity:{duration:0.3},
                scale:{duration:0.3},
                backgroundPosition:{duration:0.5,ease:[0.34, 1.56, 0.64, 1]},
                backgroundSize:{duration:0.5,ease:[0.34, 1.56, 0.64, 1]}
              }}
              whileHover={{scale:1.05,boxShadow:'0 8px 24px rgba(246,196,83,0.4)'}}
              whileTap={{scale:0.95}}
              style={{
                border: i===sel?`2px solid var(--gold)`: '1px solid rgba(255,255,255,.18)',
                borderRadius:12,
                cursor:'pointer',
                boxShadow: i===sel?'0 0 20px rgba(246,196,83,0.6)':'none',
                transition:'border 0.2s ease, box-shadow 0.2s ease'
              }} 
            />
          )
        })}
      </div>
      <div style={{marginTop:12,display:'flex',gap:8,justifyContent:'center'}}>
        <motion.button 
          className="btn" 
          onClick={()=>setOrder(shuffle(tiles))}
          whileHover={{scale:1.05}}
          whileTap={{scale:0.95}}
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
