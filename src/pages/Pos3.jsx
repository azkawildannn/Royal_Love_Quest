import React, { useState } from 'react'
import AnimatedBackground from '../components/AnimatedBackground.jsx'
import TransitionWrapper from '../components/TransitionWrapper.jsx'
import PuzzleEngine from '../components/PuzzleEngine.jsx'
import { motion } from 'framer-motion'
import { useGame } from '../context/GameProvider.jsx'
import RoyalModal from '../components/RoyalModal.jsx'
import { useNavigate } from 'react-router-dom'

export default function Pos3(){
  const { unlock }=useGame()
  const [done,setDone]=useState(false)
  const navigate=useNavigate()
  return (
    <TransitionWrapper>
      <AnimatedBackground src="/background/pos3-library.png">
        <div className="panel" style={{position:'relative',zIndex:3,maxWidth:'min(88vw, 820px)'}}>
          <motion.div className="card glass" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
            <div className="title" style={{fontSize:28,color:'var(--gold)'}}>Ancient Royal Library</div>
            <div>Susunlah puzzle memori hingga benar</div>
          </motion.div>
          <motion.div style={{marginTop:16}} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.2}}>
            <PuzzleEngine src="/images/puzzle.png" size={3} onComplete={()=>{unlock('pos3');setDone(true)}} />
          </motion.div>
        </div>
        <RoyalModal open={done} title="Puzzle Selesai" onClose={()=>setDone(false)}
          actions={
            <>
              <button className="btn secondary" onClick={()=>setDone(false)}>Nanti dulu</button>
              <button className="btn" onClick={()=>navigate('/map')}>Lanjut ke peta</button>
            </>
          }>
          <div className="cinemaLine">Bagus! Potongan sudah tersusun rapi. Siap melanjutkan ke lokasi berikutnya?</div>
        </RoyalModal>
      </AnimatedBackground>
    </TransitionWrapper>
  )
}
