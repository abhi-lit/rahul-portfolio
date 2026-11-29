"use client";
import Script from "next/script";
import {useState} from "react";

export default function Scripts() {
  const [stage,setStage]=useState(0);
  return <>
    <Script src="/assets/vendor/gsap.min.js" onReady={()=>setStage(1)} onError={()=>setStage(2)}/>
    {stage>=1 && <Script src="/assets/vendor/ScrollTrigger.min.js" onReady={()=>setStage(2)} onError={()=>setStage(2)}/>}
    {stage===2 && <Script src="/studio.js"/>}
  </>;
}
