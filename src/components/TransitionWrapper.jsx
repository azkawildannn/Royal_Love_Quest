import React from 'react'
import { motion } from 'framer-motion'

export default function TransitionWrapper({children}){
  return (
    <motion.div 
      initial={{opacity:0,y:24,scale:.992,filter:'blur(3px)'}} 
      animate={{opacity:1,y:0,scale:1,filter:'blur(0px)'}} 
      exit={{opacity:0,y:-16,scale:.996,filter:'blur(2px)'}} 
      transition={{type:'spring',stiffness:210,damping:24}} 
      style={{height:'100svh',willChange:'transform,opacity,filter'}}
    >
      {children}
      <motion.div 
        initial={{scaleX:0,opacity:0}} 
        animate={{scaleX:1,opacity:.6}} 
        exit={{opacity:0}} 
        transition={{duration:.6,ease:[0.22,1,0.36,1]}} 
        style={{position:'fixed',top:0,left:0,height:2,width:'100%',transformOrigin:'0% 50%',background:'linear-gradient(90deg, rgba(246,196,83,0), rgba(246,196,83,.85), rgba(246,196,83,0))',pointerEvents:'none',zIndex:100}}
      />
    </motion.div>
  )
}
