import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function AnimatedBackground({src, children}){
  const root=useRef(null)
  const layerCloud=useRef(null)
  const layerGlow=useRef(null)
  useEffect(()=>{
    const c=layerCloud.current
    const g=layerGlow.current
    gsap.to(c,{x:40, duration:20, yoyo:true, repeat:-1, ease:'sine.inOut'})
    gsap.to(g,{opacity:.7, duration:6, yoyo:true, repeat:-1, ease:'sine.inOut'})
    const onMove=(e)=>{
      const r=root.current.getBoundingClientRect()
      const mx=(e.clientX-r.left)/r.width-.5
      const my=(e.clientY-r.top)/r.height-.5
      gsap.to(c,{x:mx*30,y:my*20,duration:.6,overwrite:true})
      gsap.to(g,{opacity:.5+.3*Math.abs(mx),duration:.6,overwrite:true})
    }
    const el=root.current
    el.addEventListener('mousemove',onMove)
    return()=>{el.removeEventListener('mousemove',onMove)}
  },[])
  return (
    <div ref={root} style={{minHeight:'100svh',height:'100svh',position:'relative'}}>
      <div className="bg" style={{backgroundImage:`url(${src})`}} />
      <div ref={layerCloud} className="overlay" style={{background: 'radial-gradient(ellipse at top, rgba(255,255,255,.2), transparent 60%)'}} />
      <div ref={layerGlow} className="overlay" style={{background:'linear-gradient(180deg, rgba(246,196,83,.12), transparent 60%)'}} />
      <div style={{position:'relative',zIndex:2,height:'100%'}}>
        {children}
      </div>
    </div>
  )
}
