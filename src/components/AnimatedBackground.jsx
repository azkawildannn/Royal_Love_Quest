import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function AnimatedBackground({src, children}){
  const root=useRef(null)
  const layerCloud=useRef(null)
  const layerGlow=useRef(null)
  const bgRef=useRef(null)
  const [bgLoaded, setBgLoaded] = React.useState(false)
  const [currentSrc, setCurrentSrc] = React.useState(src)
  
  useEffect(()=>{
    // Try to load image
    const img = new Image()
    img.onload = () => {
      console.log('✅ Background loaded:', src)
      setCurrentSrc(src)
      setBgLoaded(true)
      if(bgRef.current){
        bgRef.current.style.backgroundImage = `url(${src})`
        bgRef.current.style.opacity = '1'
      }
    }
    img.onerror = () => {
      console.error('❌ Failed to load:', src)
      // Try PNG fallback
      const fallback = src.replace('/optimized/background/', '/background/').replace('.webp', '.png')
      console.log('🔄 Trying fallback:', fallback)
      const img2 = new Image()
      img2.onload = () => {
        console.log('✅ Fallback loaded:', fallback)
        setCurrentSrc(fallback)
        setBgLoaded(true)
        if(bgRef.current){
          bgRef.current.style.backgroundImage = `url(${fallback})`
          bgRef.current.style.opacity = '1'
        }
      }
      img2.onerror = () => {
        console.error('❌ Fallback also failed:', fallback)
        setBgLoaded(true) // Show content anyway
      }
      img2.src = fallback
    }
    img.src = src
  },[src])
  
  useEffect(()=>{
    const c=layerCloud.current
    const g=layerGlow.current
    if(!c || !g) return
    
    gsap.to(c,{x:40, duration:20, yoyo:true, repeat:-1, ease:'sine.inOut'})
    gsap.to(g,{opacity:.7, duration:6, yoyo:true, repeat:-1, ease:'sine.inOut'})
    const onMove=(e)=>{
      if(!root.current) return
      const r=root.current.getBoundingClientRect()
      const mx=(e.clientX-r.left)/r.width-.5
      const my=(e.clientY-r.top)/r.height-.5
      gsap.to(c,{x:mx*30,y:my*20,duration:.6,overwrite:true})
      gsap.to(g,{opacity:.5+.3*Math.abs(mx),duration:.6,overwrite:true})
    }
    const el=root.current
    if(el) el.addEventListener('mousemove',onMove)
    return()=>{if(el) el.removeEventListener('mousemove',onMove)}
  },[])
  
  return (
    <div ref={root} style={{minHeight:'100svh',height:'100svh',position:'relative',background:'#0d0f1a'}}>
      <div 
        ref={bgRef}
        style={{
          position:'absolute',
          inset:0,
          backgroundImage: bgLoaded ? `url(${currentSrc})` : 'none',
          backgroundSize:'cover',
          backgroundPosition:'center',
          filter:'saturate(1.15)',
          opacity: bgLoaded ? 1 : 0,
          transition: 'opacity 0.5s ease-in-out',
          zIndex:0
        }} 
      />
      {!bgLoaded && (
        <div style={{
          position:'absolute',
          inset:0,
          display:'flex',
          alignItems:'center',
          justifyContent:'center',
          color:'var(--gold)',
          fontSize:'14px',
          opacity:0.5,
          zIndex:1
        }}>
          Loading...
        </div>
      )}
      <div ref={layerCloud} style={{position:'absolute',inset:0,pointerEvents:'none',zIndex:1,background: 'radial-gradient(ellipse at top, rgba(255,255,255,.2), transparent 60%)'}} />
      <div ref={layerGlow} style={{position:'absolute',inset:0,pointerEvents:'none',zIndex:1,background:'linear-gradient(180deg, rgba(246,196,83,.12), transparent 60%)'}} />
      <div style={{position:'relative',zIndex:2,height:'100%'}}>
        {children}
      </div>
    </div>
  )
}
