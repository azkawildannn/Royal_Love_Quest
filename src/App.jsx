import React from 'react'
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import GameProvider, { useGame } from './context/GameProvider.jsx'
import Opening from './pages/Opening.jsx'
import MapPage from './pages/Map.jsx'
import Pos1 from './pages/Pos1.jsx'
import Pos2 from './pages/Pos2.jsx'
import Pos3 from './pages/Pos3.jsx'
import Pos4 from './pages/Pos4.jsx'
import FinalGate from './pages/FinalGate.jsx'
import RewardRoom from './pages/RewardRoom.jsx'
import LoadingOverlay from './components/LoadingOverlay.jsx'

function RouterView(){
  const location = useLocation()
  return (
    <div className="viewport" style={{background:'#0d0f1a'}}>
      <AnimatePresence mode="sync">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Opening />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/pos1" element={<PosGuard pos="pos1"><Pos1 /></PosGuard>} />
          <Route path="/pos2" element={<PosGuard pos="pos2"><Pos2 /></PosGuard>} />
          <Route path="/pos3" element={<PosGuard pos="pos3"><Pos3 /></PosGuard>} />
          <Route path="/pos4" element={<PosGuard pos="pos4"><Pos4 /></PosGuard>} />
          <Route path="/final" element={<FinalGateGuard><FinalGate /></FinalGateGuard>} />
          <Route path="/reward" element={<RewardRoom />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

function PosGuard({ pos, children }){
  const { progress } = useGame()
  const order = ['pos1','pos2','pos3','pos4']
  const index = order.indexOf(pos)
  const allowed = index===0 ? true : progress[order[index-1]]
  return allowed ? children : <Navigate to="/map" replace />
}

function FinalGateGuard({ children }){
  const { progress } = useGame()
  const allowed = progress.pos1 && progress.pos2 && progress.pos3 && progress.pos4
  return allowed ? children : <Navigate to="/map" replace />
}

export default function App(){
  return (
    <GameProvider>
      <BrowserRouter>
        <Boot>
          <RouterView />
        </Boot>
        <AudioUI />
        <SafeBanner />
      </BrowserRouter>
    </GameProvider>
  )
}

function AudioUI(){
  const { audio }=useGame()
  const [showVolume, setShowVolume]=React.useState(false)
  
  const handleVolumeChange=(e)=>{
    const vol=parseFloat(e.target.value)
    audio.setVolume(vol)
  }
  
  return (
    <div style={{position:'fixed',bottom:12,left:12,zIndex:50,pointerEvents:'auto'}}>
      <button 
        onClick={()=>setShowVolume(!showVolume)} 
        title="Volume Control"
        style={{
          width:36,
          height:36,
          display:'flex',
          alignItems:'center',
          justifyContent:'center',
          borderRadius:'50%',
          padding:0,
          fontSize:18,
          background:'rgba(0,0,0,0.6)',
          border:'1.5px solid var(--gold)',
          cursor:'pointer',
          boxShadow:'0 2px 8px rgba(0,0,0,0.3)'
        }}
      >
        🔊
      </button>
      <AnimatePresence>
        {showVolume && (
          <motion.div 
            initial={{opacity:0,y:10,scale:.96}} 
            animate={{opacity:1,y:0,scale:1}} 
            exit={{opacity:0,y:6,scale:.98}} 
            transition={{duration:.3,ease:[0.22,1,0.36,1]}}
            style={{
              position:'absolute',
              bottom:'42px',
              left:'0',
              background:'rgba(0,0,0,0.85)',
              padding:'10px 12px',
              borderRadius:'8px',
              border:'1.5px solid var(--gold)',
              minWidth:'120px',
              boxShadow:'0 4px 16px rgba(0,0,0,0.5)'
            }}
          >
            <div style={{color:'var(--gold)',fontSize:'11px',marginBottom:'6px',textAlign:'center',fontWeight:'600'}}>Volume</div>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.1" 
              value={audio.volume || 0.6}
              onChange={handleVolumeChange}
              style={{width:'100%',cursor:'pointer',accentColor:'var(--gold)'}}
            />
            <div style={{color:'var(--gold)',fontSize:'10px',marginTop:'4px',textAlign:'center',fontWeight:'500'}}>
              {Math.round((audio.volume || 0.6) * 100)}%
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function SafeBanner(){
  return (
    <div className="safeBanner">Royal Love Quest</div>
  )
}

function Boot({children}){
  const [ready,setReady]=React.useState(false)
  React.useEffect(()=>{
    let done=false
    const finish=()=>{if(done) return; done=true; setTimeout(()=>setReady(true),600)}
    if(document.readyState==='complete') finish()
    else window.addEventListener('load',finish)
    return()=>window.removeEventListener('load',finish)
  },[])
  return (
    <>
      {children}
      <LoadingOverlay show={!ready} />
    </>
  )
}
