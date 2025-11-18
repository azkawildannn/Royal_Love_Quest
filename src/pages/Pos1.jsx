import React from 'react'
import AnimatedBackground from '../components/AnimatedBackground.jsx'
import TransitionWrapper from '../components/TransitionWrapper.jsx'
import QuizEngine from '../components/QuizEngine.jsx'
import { motion } from 'framer-motion'
import FloatingParticles from '../components/FloatingParticles.jsx'
import { useGame } from '../context/GameProvider.jsx'
import RoyalModal from '../components/RoyalModal.jsx'
import { useNavigate } from 'react-router-dom'

export default function Pos1(){
  const { unlock }=useGame()
  const nav=useNavigate()
  const [done,setDone]=React.useState(false)
  const questions=[
    {key:'q1',text:'Di mana pertama kali kita bertemu?',answer:'kopag'},
    {key:'q2',text:'Warna favoritku?',answer:'hitam'},
    {key:'q3',text:'Tanggal lahirku?',type:'date',answer:'2004-10-11'}
  ]
  return (
    <TransitionWrapper>
      <AnimatedBackground src="/optimized/background/pos1-tower.webp">
        <div className="center" style={{height:'100%',position:'relative',zIndex:3,padding:'clamp(16px,4vw,24px)'}}>
          <div className="panel" style={{width:'100%'}}>
            <motion.div className="card glass" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
              <div className="title" style={{color:'var(--gold)'}}>Heart Tower</div>
              <div style={{marginTop:8}}>Di puncak Heart Tower, sang kesatria meninggalkan tiga teka-teki.</div>
            </motion.div>
            <motion.div style={{marginTop:16}} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.2}}>
              <QuizEngine questions={questions} onComplete={()=>{unlock('pos1');setDone(true)}} />
            </motion.div>
          </div>
        </div>
      </AnimatedBackground>
      <RoyalModal open={done} title="Menara Bersinar Emas" onClose={()=>setDone(false)}
        actions={<>
          <button className="btn secondary" onClick={()=>setDone(false)}>Tutup</button>
          <button className="btn" onClick={()=>{nav('/map');window.location.reload()}}>Lanjut ke Peta</button>
        </>}>
        Jawabanmu tepat. Jalan ke lokasi berikutnya kini terbuka di peta.
      </RoyalModal>
    </TransitionWrapper>
  )
}
