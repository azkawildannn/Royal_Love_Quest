import React, { useState } from 'react'
import AnimatedBackground from '../components/AnimatedBackground.jsx'
import TransitionWrapper from '../components/TransitionWrapper.jsx'
import { useGame } from '../context/GameProvider.jsx'
import { motion } from 'framer-motion'
import RoyalModal from '../components/RoyalModal.jsx'
import { useNavigate } from 'react-router-dom'

export default function Pos4(){
  const { hearts,setHearts, unlock }=useGame()
  const [sent,setSent]=useState(false)
  const navigate=useNavigate()
  
  const submit=()=>{
    const ok=(hearts.q1||'').trim().length>0 && (hearts.q2||'').trim().length>0
    if(ok){
      // Simpan jawaban ke localStorage (sudah otomatis tersimpan via usePersistedState)
      unlock('pos4')
      setSent(true)
    }
  }
  return (
    <TransitionWrapper>
      <AnimatedBackground src="/optimized/background/pos4-moon-garden.webp">
        <div className="center" style={{height:'100%',position:'relative',zIndex:3,padding:'clamp(16px,4vw,24px)'}}>
          <div className="panel" style={{width:'100%'}}>
            <motion.div className="card glass" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
              <div className="title" style={{fontSize:28,color:'var(--gold)'}}>Moonlight Garden</div>
              <div>Jawab dua pertanyaan hati di bawah rembulan.</div>
            </motion.div>
            <motion.div className="card glass" style={{marginTop:16}} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.2}}>
              <div className="field">
                <div className="label">Hal kecil apa yang paling kamu suka dariku?</div>
                <textarea className="input" rows={3} value={hearts.q1} onChange={e=>setHearts(h=>({...h,q1:e.target.value}))} />
              </div>
              <div className="field">
                <div className="label">Tulis 3 momen atau harapan manis kita.</div>
                <textarea className="input" rows={4} value={hearts.q2} onChange={e=>setHearts(h=>({...h,q2:e.target.value}))} />
              </div>
              <motion.button 
                className="btn" 
                onClick={submit}
                whileHover={{scale:1.05}}
                whileTap={{scale:0.95}}
              >
                Kirim
              </motion.button>
              {!sent && ((hearts.q1||'').trim()==='' || (hearts.q2||'').trim()==='') && (
                <div style={{marginTop:12,opacity:.85}}>Isi kedua jawaban terlebih dahulu.</div>
              )}
            </motion.div>
            <RoyalModal open={sent} title="Putri Elisiana" onClose={()=>setSent(false)}
              actions={
                <>
                  <button className="btn secondary" onClick={()=>setSent(false)}>Nanti dulu</button>
                  <button className="btn" onClick={()=>{navigate('/map');window.location.reload()}}>Lanjut ke peta</button>
                </>
              }>
              <div className="cinemaLine">Terima kasih. Jawabanmu manis. Siap ke lokasi berikutnya?</div>
            </RoyalModal>
          </div>
        </div>
      </AnimatedBackground>
    </TransitionWrapper>
  )
}
