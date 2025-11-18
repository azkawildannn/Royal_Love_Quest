import React from 'react'
import AnimatedBackground from '../components/AnimatedBackground.jsx'
import TransitionWrapper from '../components/TransitionWrapper.jsx'
import { motion } from 'framer-motion'
import RoyalModal from '../components/RoyalModal.jsx'

export default function RewardRoom(){
  const [shared,setShared]=React.useState(false)
  const share=async()=>{
    try{
      const pos=await new Promise((res,rej)=>navigator.geolocation.getCurrentPosition(res,rej))
      const lat=pos.coords.latitude
      const lon=pos.coords.longitude
      const maps=`https://maps.google.com/?q=${lat},${lon}`
      const text=`Putri Elisiana telah menyelesaikan seluruh Royal Love Quest. Ada kiriman hadiah dari Sang Kesatria, dan utusan kerajaan siap datang. Ini lokasiku 💖👇%0A${encodeURIComponent(maps)}`
      const phone='6280000000000'
      const url=`https://wa.me/${phone}?text=${text}`
      window.open(url,'_blank')
      setShared(true)
    }catch{}
  }
  return (
    <TransitionWrapper>
      <AnimatedBackground src="/optimized/background/reward-castle.webp">
        <div className="panel" style={{position:'relative',zIndex:3}}>
          <div className="card glass">
            <div className="title" style={{fontSize:30,color:'var(--gold)'}}>Royal Treasure of the Knight</div>
            <div style={{marginTop:8}}>Cahaya emas berkilau. Pita-pita melayang kecil. Hadiah cintamu menanti.</div>
          </div>
          <div className="gallery" style={{marginTop:16}}>
            {[1,2,3,4,5].map(i=>
              <motion.div key={i} className="galleryItem" whileHover={{scale:1.02}} />
            )}
          </div>
          <div className="card glass" style={{marginTop:16}}>
            <div className="title" style={{fontSize:22}}>Share Lokasi untuk hadiah asli</div>
            <button className="btn" onClick={share} style={{marginTop:8}}>Kirim Lokasi via WhatsApp</button>
          </div>
        </div>
      </AnimatedBackground>
      <RoyalModal open={shared} title="Utusan Kerajaan Dikirim" onClose={()=>setShared(false)}
        actions={<button className="btn" onClick={()=>setShared(false)}>Baik</button>}>
        Lokasi telah dibuka di WhatsApp. Konfirmasi setelah pesan terkirim.
      </RoyalModal>
    </TransitionWrapper>
  )
}
