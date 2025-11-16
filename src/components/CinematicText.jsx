import React from 'react'
import { motion } from 'framer-motion'

export default function CinematicText({lines,align='center',delay=0}){
  return (
    <div className="panel" style={{position:'relative',zIndex:5}}>
      {lines.map((l,i)=>
        <motion.div key={i} initial={{opacity:0,y:18,filter:'blur(6px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{duration:.8,delay:delay+i*.45,ease:[0.22,1,0.36,1]}} style={{textAlign:align,margin:'6px 0'}}>
          <div className="cinemaLine">{l}</div>
        </motion.div>
      )}
    </div>
  )
}
