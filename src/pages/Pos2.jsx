import React, { useState } from 'react'
import AnimatedBackground from '../components/AnimatedBackground.jsx'
import TransitionWrapper from '../components/TransitionWrapper.jsx'
import MemoryMatchEngine from '../components/MemoryMatchEngine.jsx'
import { motion } from 'framer-motion'
import { useGame } from '../context/GameProvider.jsx'
import RoyalModal from '../components/RoyalModal.jsx'
import { useNavigate } from 'react-router-dom'

export default function Pos2(){
  const { unlock }=useGame()
  const [done,setDone]=useState(false)
  const navigate=useNavigate()
  return (
    <TransitionWrapper>
      <AnimatedBackground src="/optimized/background/pos2-kitchen.webp">
        <div className="center" style={{height:'100%',position:'relative',zIndex:3,padding:'clamp(16px,4vw,24px)'}}>
          <div className="panel" style={{width:'100%',maxWidth:'min(90vw, 740px)'}}>
            <motion.div className="card glass" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
              <div className="title" style={{fontSize:28,color:'var(--gold)'}}>Royal Kitchen</div>
              <div>Pasangkan setiap memori, dan lilin keemasan akan menyala.</div>
            </motion.div>
            <motion.div style={{marginTop:16}} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.2}}>
              <MemoryMatchEngine onComplete={()=>{unlock('pos2');setDone(true)}} />
            </motion.div>
          </div>
        </div>
        <RoyalModal open={done} title="Putri Elisiana" onClose={()=>setDone(false)}
          actions={
            <>
              <button className="btn secondary" onClick={()=>setDone(false)}>Nanti dulu</button>
              <button className="btn" onClick={()=>{navigate('/map');window.location.reload()}}>Lanjut ke tugas selanjutnya</button>
            </>
          }>
          <div className="cinemaLine">Hebat! Semua pasangan berhasil. Lanjut ke tugas berikutnya?</div>
        </RoyalModal>
      </AnimatedBackground>
    </TransitionWrapper>
  )
}
