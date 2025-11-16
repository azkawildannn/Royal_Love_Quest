import React, { useState } from 'react'
import { motion } from 'framer-motion'
import RoyalModal from './RoyalModal.jsx'

export default function QuizEngine({questions, onComplete}){
  const [s,setS]=useState({})
  const [shake,setShake]=useState(false)
  const [showWrong,setShowWrong]=useState(false)
  
  const check=()=>{
    const all=questions.every(q=>{
      const raw=(s[q.key]||'')
      if(q.type==='date'){
        const v=(raw||'').trim()
        return v===q.answer
      }
      const v=(raw||'').trim().toLowerCase()
      return v===q.answer.toLowerCase()
    })
    if(all){
      onComplete&&onComplete()
    }else{
      setShake(true)
      setShowWrong(true)
      setTimeout(()=>setShake(false),450)
    }
  }
  return (
    <>
      <div className="card glass">
        {questions.map(q=>
          <div className="field" key={q.key}>
            <div className="label">{q.text}</div>
            {q.type==='date' ? (
              <input type="date" className="input calendar" value={s[q.key]||''} onChange={e=>setS({...s,[q.key]:e.target.value})} />
            ) : (
              <input className="input" value={s[q.key]||''} onChange={e=>setS({...s,[q.key]:e.target.value})} placeholder="Tulis jawaban" />
            )}
          </div>
        )}
        <motion.button whileTap={{scale:.98}} animate={shake?{x:[0,-8,8,-6,6,-4,4,0]}:{}} transition={{duration:.45}} className="btn" onClick={check}>Kirim Jawaban</motion.button>
      </div>
      
      <RoyalModal 
        open={showWrong} 
        title="Oops!" 
        onClose={()=>setShowWrong(false)}
        actions={<button className="btn" onClick={()=>setShowWrong(false)}>Coba Lagi</button>}>
        Eiits, masi salah tuan putri, coba ingat-ingat lagi
      </RoyalModal>
    </>
  )
}
