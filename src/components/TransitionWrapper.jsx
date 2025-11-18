import React from 'react'
import { motion } from 'framer-motion'

export default function TransitionWrapper({children}){
  return (
    <motion.div 
      initial={{opacity:0}} 
      animate={{opacity:1}} 
      exit={{opacity:0}} 
      transition={{duration:0.3,ease:'easeInOut'}} 
      style={{height:'100svh'}}
    >
      {children}
    </motion.div>
  )
}
