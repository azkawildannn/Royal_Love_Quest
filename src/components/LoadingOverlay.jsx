import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function LoadingOverlay({show}){
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} style={{position:'fixed',inset:0,zIndex:200,pointerEvents:'auto'}}>
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} style={{position:'absolute',inset:0,background:'radial-gradient(circle at 50% 40%, rgba(0,0,0,.55), rgba(0,0,0,.8))'}} />
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center'}}>
            <div style={{position:'relative',width:'96px',height:'96px'}}>
              <motion.div 
                style={{position:'absolute',inset:0,borderRadius:'50%',border:'2px solid var(--gold)',boxShadow:'0 0 18px rgba(246,196,83,.4)'}} 
                animate={{scale:[1,1.08,1],opacity:[.8,.35,.8]}} 
                transition={{duration:1.2,repeat:Infinity,ease:'easeInOut'}}
              />
              <motion.div 
                style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',fontSize:'30px',filter:'drop-shadow(0 4px 10px rgba(0,0,0,.5))'}} 
                animate={{scale:[1,.96,1.04,1],rotate:[0,6,-6,0]}} 
                transition={{duration:1.4,repeat:Infinity,ease:'easeInOut'}}
              >
                💖
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}