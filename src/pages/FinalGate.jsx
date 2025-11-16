import React, { useEffect, useMemo, useRef, useState } from 'react'
import AnimatedBackground from '../components/AnimatedBackground.jsx'
import TransitionWrapper from '../components/TransitionWrapper.jsx'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import RoyalModal from '../components/RoyalModal.jsx'
import CutoutImage from '../components/CutoutImage.jsx'
import { useGame } from '../context/GameProvider.jsx'

export default function FinalGate(){
  const nav=useNavigate()
  const { hearts } = useGame()
  const [stage,setStage]=useState('pin')
  const [digits,setDigits]=useState(Array(8).fill(''))
  const inputsRef=useRef([])
  const allowed=['07112025','11072025']
  const [error,setError]=useState('')
  const isMobile=typeof window!=='undefined' && window.innerWidth<=768
  const submitPin=()=>{
    const code=digits.join('')
    if(code.length<8){return} // Tidak perlu error message
    if(allowed.includes(code)){setError('');setStage('intro')}else{setError('Kode Salah')} 
  }
  const onDigit=(i,val)=>{
    const d=val.replace(/[^0-9]/g,'')
    // Jika kosong, hapus digit
    if(d===''){
      setDigits(prev=>{const next=[...prev];next[i]='';return next})
      return
    }
    setDigits(prev=>{const next=[...prev];next[i]=d[0]||'';return next})
    const n=i+1
    if(n<8){inputsRef.current[n]?.focus()}
  }
  const onKey=(i,e)=>{
    if(e.key==='Backspace'){
      if(digits[i]!==''){
        // Hapus digit saat ini
        setDigits(prev=>{const next=[...prev];next[i]='';return next})
      }else{
        // Pindah ke input sebelumnya
        const p=i-1
        if(p>=0){
          inputsRef.current[p]?.focus()
          setDigits(prev=>{const next=[...prev];next[p]='';return next})
        }
      }
    }
  }
  const [parallax,setParallax]=useState(0)
  const sparkles=useMemo(()=>Array.from({length:12},(_,i)=>i),[])
  const [assets,setAssets]=useState({chest:'',scroll:''})
  const [giftNotice,setGiftNotice]=useState(false)
  const [noticeConfirmed,setNoticeConfirmed]=useState(false)
  useEffect(()=>{
    const trySources=async (candidates)=>{
      for(const src of candidates){
        try{await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res();i.onerror=()=>rej();i.src=src})
          return src
        }catch{}
      }
      return ''
    }
    ;(async()=>{
      const chest=await trySources(['/images/chest-closed.png','/images/chest-closed.jpg'])
      const scroll='/images/scroll.png?v=20251116'
      setAssets({chest,scroll})
    })()
  },[])
  const startReveal=()=>{setStage('open');setParallax(-3)}
  const openChest=()=>{setStage('open')}
  const [sendingLocation,setSendingLocation]=useState(false)
  
  const sendToWhatsApp=(answers, location)=>{
    const phoneNumber = '6287851824163'
    
    // Format pesan yang keren dan lucu
    let message = `✨ *ROYAL LOVE QUEST SELESAI!* ✨\n`
    message += `━━━━━━━━━━━━━━━━━━━━\n\n`
    message += `👑 *Putri Elisiana telah menyelesaikan semua petualangan!* 🎉\n\n`
    message += `💝 *Jawaban dari Moonlight Garden:*\n\n`
    message += `*Q1: Hal kecil apa yang paling kamu suka dariku?*\n`
    message += `💭 _"${answers.q1 || 'Tidak ada jawaban'}"_\n\n`
    message += `*Q2: Tulis 3 momen atau harapan manis kita:*\n`
    message += `🌸 _"${answers.q2 || 'Tidak ada jawaban'}"_\n\n`
    
    if(location){
      message += `📍 *Lokasi Putri untuk Pengantaran Hadiah:*\n`
      message += `🗺️ Lat: ${location.latitude}\n`
      message += `🗺️ Long: ${location.longitude}\n`
      message += `🔗 Maps: https://www.google.com/maps?q=${location.latitude},${location.longitude}\n\n`
    }
    
    message += `━━━━━━━━━━━━━━━━━━━━\n`
    message += `🎁 Hadiah siap diantar oleh utusan kerajaan! 🎁\n`
    message += `💖 Dikirim dengan cinta dari Royal Love Quest 💖`
    
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }
  
  const sendLocation=async()=>{
    setSendingLocation(true)
    
    if(navigator.geolocation){
      navigator.geolocation.getCurrentPosition(
        (position)=>{
          const location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          }
          sendToWhatsApp(hearts, location)
          setSendingLocation(false)
        },
        (error)=>{
          // Jika user tidak izinkan lokasi, kirim tanpa lokasi
          sendToWhatsApp(hearts, null)
          setSendingLocation(false)
        }
      )
    }else{
      // Browser tidak support geolocation
      sendToWhatsApp(hearts, null)
      setSendingLocation(false)
    }
  }
  return (
    <TransitionWrapper>
      <AnimatedBackground src="/background/reward-castle.png">
        <div className="center" style={{height:'100%',position:'relative',zIndex:3}}>
          <motion.div className="card glass finalCard" initial={{opacity:0,y:20}} animate={{opacity:1,y:parallax}} transition={{duration:.8}} style={{textAlign:'center'}}>
            {stage==='pin' && (
              <>
                <div className="title" style={{fontSize:28,color:'var(--gold)'}}>Golden Castle Gate</div>
                <div style={{marginTop:8}}>Masukkan kode rahasia cinta.</div>
                <div style={{marginTop:6,opacity:.9}}>Clue: hari spesial kita</div>
                <div style={{marginTop:12,display:'grid',gridTemplateColumns:'repeat(8,1fr)',gap:'clamp(4px,2.8vw,10px)',maxWidth:'min(84vw, 520px)',marginLeft:'auto',marginRight:'auto',boxSizing:'border-box'}}>
                  {digits.map((v,i)=> (
                    <motion.input key={i} ref={el=>inputsRef.current[i]=el} type="tel" inputMode="numeric" maxLength={1} value={v} onChange={e=>onDigit(i,e.target.value)} onKeyDown={e=>onKey(i,e)} className="input" style={{width:'100%',minWidth:0,textAlign:'center',padding:'clamp(8px,2.6vw,10px) 0',borderRadius:12,fontSize:'clamp(16px,4.6vw,22px)',border:'1px solid rgba(246,196,83,.55)'}} whileTap={{scale:.98}} />
                  ))}
                </div>
                <div style={{display:'flex',justifyContent:'center'}}>
                  <motion.button className="btn" whileTap={{scale:.98}} onClick={submitPin} style={{marginTop:8}}>Buka Gerbang</motion.button>
                </div>
                {error && (
                  <div style={{marginTop:8,textAlign:'center',color:'rgba(255,120,120,.95)'}}>{error}</div>
                )}
              </>
            )}
            {stage!=='pin' && (
              <>
                {stage==='intro' && (
                  <>
                    <div style={{display:'flex',justifyContent:'center',marginTop:12}}>
                      {assets.chest && (
                        <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
                          <CutoutImage src={assets.chest} style={{width:'clamp(160px,28vw,220px)',filter:'drop-shadow(0 8px 20px rgba(0,0,0,.45))'}} />
                        </motion.div>
                      )}
                    </div>
                    <div style={{display:'flex',justifyContent:'center'}}>
                      <motion.button className="btn" whileTap={{scale:.98}} onClick={startReveal} style={{marginTop:12}}>Buka Peti Harta Kerajaan</motion.button>
                    </div>
                  </>
                )}
                <div style={{position:'relative',marginTop:12,height: stage==='reveal'? 'clamp(36px,12vw,46px)' : '0px',display:'flex',alignItems:'center',justifyContent:'center'}}>
                  {stage==='reveal' && (
                    <motion.div initial={{opacity:0,y:40,scale:.96}} animate={{opacity:1,y:0,scale:1}} transition={{duration:.9}} style={{position:'relative',zIndex:1}}>
                      <div style={{position:'absolute',inset:0,filter:'blur(5px)',background:'radial-gradient(circle at 50% 60%, rgba(246,196,83,.18), transparent 74%)'}} />
                    </motion.div>
                  )}
                </div>
                {stage==='open' && (
                  <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:1}} style={{marginTop:0}}>
                    <div style={{position:'relative',display:'flex',justifyContent:'center',alignItems:'center',zIndex:2}}>
                      <motion.div className="scrollWrap" initial={{opacity:0,y:30,scale:.94}} animate={{opacity:1,y:-10,scale:1}} transition={{duration:1.2}} style={{position:'relative'}}>
                        <div className="scrollGlowRoot">
                          <div className="scrollGlow" />
                        </div>
                        {assets.scroll && (
                          <CutoutImage src={assets.scroll} className="scrollImg" style={{width:'100%'}} />
                        )}
                      </motion.div>
                      
                      </div>
                    
                    <div style={{display:'flex',justifyContent:'center'}}>
                      {!noticeConfirmed ? (
                        <motion.button className="btn" whileTap={{scale:.98}} onClick={()=>setGiftNotice(true)} style={{marginTop:12}}>Lanjutkan</motion.button>
                      ) : (
                        <motion.button className="btn" whileTap={{scale:.98}} onClick={sendLocation} disabled={sendingLocation} style={{marginTop:12}}>
                          {sendingLocation ? '📍 Mengirim...' : 'Kirim Lokasi untuk Pengantaran Hadiah'}
                        </motion.button>
                      )}
                    </div>
                    <RoyalModal open={giftNotice} title="Pemberitahuan" onClose={()=>{setGiftNotice(false);setNoticeConfirmed(true)}}
                      actions={<button className="btn" onClick={()=>{setGiftNotice(false);setNoticeConfirmed(true);sendLocation()}}>Kirim Lokasi untuk Pengantaran Hadiah</button>}>
                      “Putri, ada hadiah terakhir dari sang Kesatria.”<br/>“Hadiah akan diantar oleh utusan kerajaan.”
                    </RoyalModal>
                  </motion.div>
                )}
              </>
            )}
          </motion.div>
        </div>
      </AnimatedBackground>
    </TransitionWrapper>
  )
}
