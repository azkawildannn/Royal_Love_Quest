import React, { useEffect, useRef } from 'react'
import * as PIXI from 'pixi.js'

export default function FloatingParticles({color=0xFFC0CB, count=32}){
  const ref=useRef(null)
  useEffect(()=>{
    const app=new PIXI.Application({resizeTo:ref.current, backgroundAlpha:0})
    ref.current.appendChild(app.view)
    const parts=[]
    for(let i=0;i<count;i++){
      const g=new PIXI.Graphics()
      g.beginFill(color, .65)
      g.drawPolygon([0,-4, 3,0, 0,4, -3,0])
      g.endFill()
      g.x=Math.random()*app.renderer.width
      g.y=Math.random()*app.renderer.height
      g.rotation=Math.random()*Math.PI
      app.stage.addChild(g)
      parts.push({g,vy:Math.random()*0.4+0.2,vx:(Math.random()-.5)*0.2,vr:(Math.random()-.5)*0.01})
    }
    app.ticker.add(()=>{
      parts.forEach(p=>{
        p.g.y+=p.vy
        p.g.x+=p.vx
        p.g.rotation+=p.vr
        if(p.g.y>app.renderer.height+10){p.g.y=-10;p.g.x=Math.random()*app.renderer.width}
      })
    })
    return()=>{app.destroy(true,{children:true,texture:true,baseTexture:true});if(ref.current&&ref.current.firstChild)ref.current.removeChild(ref.current.firstChild)}
  },[color,count])
  return <div className="overlay" ref={ref} />
}
