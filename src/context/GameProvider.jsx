import React, { useEffect, useMemo, useRef, useState, useContext } from 'react'
import GameContext from './GameContext.jsx'

function usePersistedState(key, initial){
  const [v,setV]=useState(()=>{try{const s=localStorage.getItem(key);return s?JSON.parse(s):initial}catch{return initial}})
  useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}},[key,v])
  return [v,setV]
}

function useAudio(){
  const audioRef=useRef(null)
  const [ready,setReady]=useState(false)
  const [playing,setPlaying]=useState(false)
  const [volume,setVolumeState]=useState(0.6)
  
  useEffect(()=>{
    const a=new Audio('/audio/romantic.mp3')
    a.loop=true
    a.preload='auto'
    a.playsInline=true
    a.volume=0.6
    
    const onReady=()=>setReady(true)
    const onPlay=()=>setPlaying(true)
    const onPause=()=>setPlaying(false)
    
    // Auto-play ulang jika musik selesai atau berhenti
    const onEnded=()=>{
      a.currentTime=0
      a.play().catch(()=>{})
    }
    
    // Detect user activity untuk auto-play jika musik mati
    let activityTimer=null
    const handleActivity=()=>{
      clearTimeout(activityTimer)
      activityTimer=setTimeout(()=>{
        if(a.paused && !a.ended){
          a.play().catch(()=>{})
        }
      },100)
    }
    
    a.addEventListener('loadeddata',onReady)
    a.addEventListener('canplaythrough',onReady)
    a.addEventListener('play',onPlay)
    a.addEventListener('pause',onPause)
    a.addEventListener('ended',onEnded)
    
    // Listen to user activity
    document.addEventListener('mousemove',handleActivity)
    document.addEventListener('click',handleActivity)
    document.addEventListener('touchstart',handleActivity)
    document.addEventListener('keydown',handleActivity)
    document.addEventListener('scroll',handleActivity)
    
    audioRef.current=a
    
    // Langsung coba play
    const startPlay = () => {
      a.play().catch(() => {
        // Jika browser block autoplay, play saat user klik
        const handleInteraction = () => {
          a.play().catch(()=>{})
          document.removeEventListener('click', handleInteraction, true)
          document.removeEventListener('touchstart', handleInteraction, true)
        }
        document.addEventListener('click', handleInteraction, true)
        document.addEventListener('touchstart', handleInteraction, true)
      })
    }
    
    // Coba play setelah delay kecil
    setTimeout(startPlay, 100)
    
    return()=>{
      clearTimeout(activityTimer)
      a.pause()
      a.removeEventListener('loadeddata',onReady)
      a.removeEventListener('canplaythrough',onReady)
      a.removeEventListener('play',onPlay)
      a.removeEventListener('pause',onPause)
      a.removeEventListener('ended',onEnded)
      document.removeEventListener('mousemove',handleActivity)
      document.removeEventListener('click',handleActivity)
      document.removeEventListener('touchstart',handleActivity)
      document.removeEventListener('keydown',handleActivity)
      document.removeEventListener('scroll',handleActivity)
      audioRef.current=null
    }
  },[])
  
  const play=()=>{if(audioRef.current){audioRef.current.play().then(()=>setPlaying(true)).catch(()=>{})}}
  const pause=()=>{if(audioRef.current){audioRef.current.pause();setPlaying(false)}}
  const setVolume=(vol)=>{
    if(audioRef.current){
      audioRef.current.volume=vol
      setVolumeState(vol)
    }
  }
  
  return {audioRef,ready,playing,volume,play,pause,setVolume}
}

export function useGame(){
  return useContext(GameContext)
}

export default function GameProvider({children}){
  const [progress,setProgress]=usePersistedState('rlq_progress',{pos1:false,pos2:false,pos3:false,pos4:false})
  const [hearts,setHearts]=usePersistedState('rlq_hearts',{q1:'',q2:''})
  const [quiz,setQuiz]=usePersistedState('rlq_quiz',{})
  const [memory,setMemory]=usePersistedState('rlq_memory',{})
  const [puzzle,setPuzzle]=usePersistedState('rlq_puzzle',{size:3,solved:false})
  const audio=useAudio()

  const unlock=(key)=>setProgress(p=>({...p,[key]:true}))
  const resetProgress=()=>setProgress({pos1:false,pos2:false,pos3:false,pos4:false})
  const value=useMemo(()=>({progress,unlock,resetProgress,hearts,setHearts,quiz,setQuiz,memory,setMemory,puzzle,setPuzzle,audio}),[progress,hearts,quiz,memory,puzzle,audio.playing,audio.volume])
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}
