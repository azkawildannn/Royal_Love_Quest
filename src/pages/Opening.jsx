import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import AnimatedBackground from '../components/AnimatedBackground.jsx'
import CinematicText from '../components/CinematicText.jsx'
import TransitionWrapper from '../components/TransitionWrapper.jsx'
import { useGame } from '../context/GameProvider.jsx'

export default function Opening(){
  const nav=useNavigate()
  const { resetProgress, audio } = useGame()
  const lines=[
    'Dalam kerajaan Ardentia, hiduplah seorang kesatria yang menyimpan rasa cinta lembut pada Putri Elisiana.',
    'Saat hari istimewa sang putri mendekat, kesatria itu menyiapkan sebuah hadiah paling berharga.',
    'Sebuah perjalanan cinta yang hanya bisa diselesaikan oleh Elisiana sendiri.',
    'Elisiana harus melewati empat pos petualangan: Heart Tower, Royal Kitchen, Ancient Library, dan Moonlight Garden.',
    'Saat semua pos terselesaikan, gerbang Golden Castle Gate akan terbuka.'
  ]
  
  return (
    <TransitionWrapper>
      <AnimatedBackground src="/optimized/background/opening-castle.webp">
        <div className="center" style={{height:'100%',flexDirection:'column',gap:16,position:'relative',zIndex:20}}>
          <motion.h1 
            className="title" 
            initial={{opacity:0,y:20,scale:0.8}} 
            animate={{
              opacity:1,
              y:0,
              scale:1
            }} 
            transition={{
              duration:1,
              type:'spring',
              stiffness:100
            }} 
            style={{
              color:'var(--gold)',
              textShadow:'0 0 20px rgba(255,215,0,0.5), 0 0 40px rgba(255,215,0,0.3)'
            }}
          >
            Royal Love Quest
          </motion.h1>
          
          <CinematicText lines={lines} />
          
          <motion.button 
            className="btn"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.8 }}
            whileHover={{scale:1.04}} 
            whileTap={{scale:.98}} 
            onClick={()=>{
              audio.play();
              resetProgress();
              nav('/map');
            }}
          >
            Begin the Royal Journey
          </motion.button>
        </div>
      </AnimatedBackground>
    </TransitionWrapper>
  )
}
