import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

function preloadCandidates(){
  const urls=[
    '/optimized/images/memory1.webp','/optimized/images/memory2.webp','/optimized/images/memory3.webp',
    '/optimized/images/memory4.webp','/optimized/images/memory5.webp','/optimized/images/memory6.webp'
  ]
  return Promise.resolve(urls)
}

function makeEmojiDeck(){
  const items=['💖','👑','🌙','📜','🍞','🕯️','🏰','🦋']
  const deck=[...items,...items].sort(()=>Math.random()-.5).map((v,i)=>({id:i,val:v,type:'emoji',open:false,matched:false}))
  return deck
}

function makeImageDeck(urls){
  const base=urls
  const items=[...base,...base].map((u,i)=>({id:i,val:u,type:'image',open:false,matched:false}))
  return items.sort(()=>Math.random()-.5)
}

export default function MemoryMatchEngine({onComplete}){
  const [deck,setDeck]=useState([])
  const [sel,setSel]=useState([])
  const [ready,setReady]=useState(false)
  const [bw,setBw]=useState(null)
  const gridRef=useRef(null)
  useEffect(()=>{
    let mounted=true
    preloadCandidates().then(urls=>{
      if(!mounted) return
      if(urls.length>0){setDeck(makeImageDeck(urls))}else{setDeck(makeEmojiDeck())}
      setReady(true)
    })
    return()=>{mounted=false}
  },[])
  useEffect(()=>{
    const calc=()=>{
      const w=window.innerWidth
      const h=window.innerHeight
      const ui=document.querySelector('.ui')
      const uiH=ui?ui.offsetHeight+24:80
      const rect=gridRef.current?gridRef.current.getBoundingClientRect():null
      const top=rect?rect.top:120
      const columns=w<=900?3:4
      const rows=Math.ceil((deck.length||12)/columns)
      const gap=6
      const avail=Math.max(240,h - top - uiH)
      const byH=(avail - gap*(rows-1)) * columns / rows + gap*(columns-1)
      const byW=Math.min(w*0.64,540)
      const final=Math.max(220,Math.min(byH,byW))
      setBw(final)
    }
    calc()
    window.addEventListener('resize',calc)
    return()=>window.removeEventListener('resize',calc)
  },[deck.length])
  useEffect(()=>{
    if(sel.length===2){
      const [a,b]=sel
      if(deck[a].val===deck[b].val){
        setDeck(d=>d.map((c,i)=>i===a||i===b?{...c,matched:true}:c))
        setSel([])
      }else{
        setTimeout(()=>{setDeck(d=>d.map((c,i)=>i===a||i===b?{...c,open:false}:c));setSel([])},700)
      }
    }
  },[sel,deck])
  useEffect(()=>{
    const done=deck.length>0 && deck.every(c=>c.matched)
    if(done){onComplete&&onComplete()}
  },[deck,onComplete])
  const click=(i)=>{
    if(deck[i].open||deck[i].matched||sel.length===2)return
    setDeck(d=>d.map((c,idx)=>idx===i?{...c,open:true}:c))
    setSel(s=>[...s,i])
  }
  return (
    <div className="card glass safeBottom" style={{padding:'clamp(10px,2vw,14px)'}}>
      {!ready && <div>Memuat gambar kenangan…</div>}
      {ready && (
        <div ref={gridRef} className="memoryGrid" style={{gap:6,width:bw??undefined,maxWidth:'min(82vw, 500px)',margin:'0 auto'}}>
          {deck.map((c,i)=>
            <motion.div 
              key={c.id} 
              className="memCard" 
              onClick={()=>click(i)} 
              initial={{opacity:0,scale:.96}} 
              animate={{opacity:1,scale:1}} 
              whileHover={{scale:c.open||c.matched?1:1.05}}
              whileTap={{scale:.95}} 
              transition={{duration:.3}} 
              style={{
                minWidth:0,
                cursor:'pointer',
                overflow:'hidden',
                perspective:'1000px'
              }}
            >
              <motion.div
                animate={{
                  rotateY: c.open||c.matched ? 180 : 0
                }}
                transition={{
                  duration: 0.6,
                  ease: [0.34, 1.56, 0.64, 1]
                }}
                style={{
                  position:'absolute',
                  inset:0,
                  transformStyle:'preserve-3d',
                  backfaceVisibility:'hidden'
                }}
              >
                {/* Back side (crown) */}
                <div 
                  className="center" 
                  style={{
                    position:'absolute',
                    inset:0,
                    backfaceVisibility:'hidden',
                    transform:'rotateY(0deg)'
                  }}
                >
                  <div style={{fontSize:28,color:'var(--gold)',textShadow:'0 2px 10px rgba(0,0,0,.6)'}}>👑</div>
                </div>
                
                {/* Front side (image/emoji) */}
                <motion.div
                  initial={{opacity:0}}
                  animate={{opacity: c.open||c.matched ? 1 : 0}}
                  transition={{duration:0.3, delay:0.3}}
                  style={{
                    position:'absolute',
                    inset:0,
                    backfaceVisibility:'hidden',
                    transform:'rotateY(180deg)'
                  }}
                >
                  {c.type==='image' ? (
                    <img 
                      src={c.val} 
                      alt="memory" 
                      style={{
                        position:'absolute',
                        inset:0,
                        width:'100%',
                        height:'100%',
                        objectFit:'cover',
                        objectPosition:'center'
                      }} 
                    />
                  ) : (
                    <div className="center" style={{position:'absolute',inset:0,fontSize:32}}>{c.val}</div>
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  )
}
