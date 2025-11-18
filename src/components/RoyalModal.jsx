import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function RoyalModal({open, title, children, actions, onClose}){
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} style={{position:'fixed',inset:0,zIndex:100,pointerEvents:'auto'}}>
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} style={{position:'absolute',inset:0,background:'radial-gradient(circle at 50% 30%, rgba(0,0,0,.35), rgba(0,0,0,.55))'}} onClick={onClose} />
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center'}}>
            <motion.div initial={{y:12,scale:.96,opacity:0}} animate={{y:0,scale:1,opacity:1}} exit={{y:8,scale:.98,opacity:0}} transition={{type:'spring',stiffness:240,damping:22}} className="card glass" style={{minWidth:280,maxWidth:'min(90vw, 480px)',padding:'clamp(14px,3.5vw,18px)'}}>
              <div className="title" style={{fontSize:'clamp(18px,5vw,22px)',color:'var(--gold)'}}>{title}</div>
              <div style={{marginTop:8}}>{children}</div>
              <div style={{marginTop:12,display:'flex',gap:8,justifyContent:'flex-end'}}>
                {actions}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}