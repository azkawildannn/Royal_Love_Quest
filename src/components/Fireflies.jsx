import React, { useEffect, useRef } from 'react'
import * as PIXI from 'pixi.js'

export default function Fireflies({count=24}){
  const ref=useRef(null)
  useEffect(()=>{
    const app=new PIXI.Application({resizeTo:ref.current, backgroundAlpha:0})
    ref.current.appendChild(app.view)
    const flies=[]
    for(let i=0;i<count;i++){
      const g=new PIXI.Graphics()
      g.beginFill(0xFFF7A8, .85)
      g.drawCircle(0,0,Math.random()*2+1.5)
      g.endFill()
      g.x=Math.random()*app.renderer.width
      g.y=Math.random()*app.renderer.height
      g.alpha=.0
      app.stage.addChild(g)
      flies.push({g,vx:(Math.random()-.5)*0.4,vy:(Math.random()-.5)*0.4})
    }
    let t=0
    app.ticker.add(()=>{
      t+=0.01
      flies.forEach((f,i)=>{
        f.g.alpha=0.4+Math.sin(t+i)*0.3
        f.g.x+=f.vx
        f.g.y+=f.vy
        if(f.g.x<0||f.g.x>app.renderer.width)f.vx*=-1
        if(f.g.y<0||f.g.y>app.renderer.height)f.vy*=-1
      })
    })
    return()=>{app.destroy(true,{children:true,texture:true,baseTexture:true});if(ref.current&&ref.current.firstChild)ref.current.removeChild(ref.current.firstChild)}
  },[count])
  return <div className="overlay" ref={ref} />
}
