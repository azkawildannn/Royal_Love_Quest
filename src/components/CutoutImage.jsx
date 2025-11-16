import React, { useEffect, useRef, useState } from 'react'

export default function CutoutImage({src, style={}, className}){
  const ref=useRef(null)
  const [ready,setReady]=useState(false)
  const [useImg,setUseImg]=useState(false)
  useEffect(()=>{
    const canvas=ref.current
    const ctx=canvas.getContext('2d')
    const img=new Image()
    img.crossOrigin='anonymous'
    img.onload=()=>{
      canvas.width=img.width
      canvas.height=img.height
      ctx.drawImage(img,0,0)
      const data=ctx.getImageData(0,0,canvas.width,canvas.height)
      const a=data.data
      let borderZeros=0, borderTotal=0
      for(let x=0;x<canvas.width;x+=Math.ceil(canvas.width/60)){
        const iTop=(0*canvas.width+x)*4
        const iBot=((canvas.height-1)*canvas.width+x)*4
        if(a[iTop+3]<10) borderZeros++; borderTotal++
        if(a[iBot+3]<10) borderZeros++; borderTotal++
      }
      for(let y=0;y<canvas.height;y+=Math.ceil(canvas.height/60)){
        const iL=(y*canvas.width+0)*4
        const iR=(y*canvas.width+(canvas.width-1))*4
        if(a[iL+3]<10) borderZeros++; borderTotal++
        if(a[iR+3]<10) borderZeros++; borderTotal++
      }
      if(borderTotal>0 && borderZeros/borderTotal>0.6){
        setUseImg(true)
        setReady(true)
        return
      }
      const keep=new Uint8Array(a.length/4)
      for(let i=0;i<a.length;i+=4){
        const r=a[i]/255, g=a[i+1]/255, b=a[i+2]/255
        const max=Math.max(r,g,b), min=Math.min(r,g,b)
        const v=max
        const s=max===0?0:(max-min)/max
        let h=0
        if(max===min) h=0
        else if(max===r) h=(60*((g-b)/(max-min))+360)%360
        else if(max===g) h=60*((b-r)/(max-min))+120
        else h=60*((r-g)/(max-min))+240
        const isGrey=s<0.12
        const goldenBrown=s>=0.18 && v>0.25 && h>=10 && h<=60
        const darkWood=v<0.35 && s>=0.18
        keep[i/4]=(goldenBrown||darkWood)&&!isGrey?1:0
      }
      for(let y=0;y<canvas.height;y++){
        for(let x=0;x<canvas.width;x++){
          const idx=(y*canvas.width+x)
          if(!keep[idx]){
            let c=0
            for(let dy=-1;dy<=1;dy++){
              for(let dx=-1;dx<=1;dx++){
                const nx=x+dx, ny=y+dy
                if(nx>=0&&ny>=0&&nx<canvas.width&&ny<canvas.height){
                  if(keep[ny*canvas.width+nx]) c++
                }
              }
            }
            const ai=idx*4
            a[ai+3]=c>0?80:0
          }else{
            a[idx*4+3]=255
          }
        }
      }
      ctx.putImageData(data,0,0)
      let minX=canvas.width, minY=canvas.height, maxX=-1, maxY=-1
      for(let y=0;y<canvas.height;y++){
        for(let x=0;x<canvas.width;x++){
          const i=(y*canvas.width+x)*4
          if(a[i+3]>10){
            if(x<minX)minX=x
            if(y<minY)minY=y
            if(x>maxX)maxX=x
            if(y>maxY)maxY=y
          }
        }
      }
      if(maxX>minX && maxY>minY){
        const temp=document.createElement('canvas')
        temp.width=canvas.width;temp.height=canvas.height
        temp.getContext('2d').putImageData(data,0,0)
        const w=maxX-minX+1
        const h=maxY-minY+1
        canvas.width=w
        canvas.height=h
        ctx.clearRect(0,0,w,h)
        ctx.drawImage(temp,minX,minY,w,h,0,0,w,h)
      }
      setReady(true)
    }
    img.src=src
  },[src])
  if(useImg){
    return <img src={src} className={className} style={style} />
  }
  return <canvas ref={ref} className={className} style={{display:ready?'block':'none',...style}}/>
}