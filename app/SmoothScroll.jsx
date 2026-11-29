"use client";
import {useEffect} from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
export default function SmoothScroll(){
 useEffect(()=>{
  const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
  const touch=window.matchMedia('(pointer: coarse), (max-width: 800px)');
  let cleanup=()=>{};
  function setup(){cleanup();cleanup=()=>{};if(mq.matches||touch.matches)return;
   const lenis=new Lenis({duration:1.15,smoothWheel:true,syncTouch:false,anchors:true,prevent:node=>Boolean(node.closest?.('dialog, [data-lenis-prevent]'))});
   let frame=0, ticker=null;
   const update=()=>window.ScrollTrigger?.update();
   lenis.on('scroll',update);
   function tick(t){lenis.raf(t*1000)}
   function raf(t){if(window.gsap){ticker=window.gsap.ticker;ticker.add(tick);return}lenis.raf(t);frame=requestAnimationFrame(raf)}
   frame=requestAnimationFrame(raf);
   cleanup=()=>{cancelAnimationFrame(frame);ticker?.remove(tick);lenis.destroy()};
  }
  setup();mq.addEventListener('change',setup);touch.addEventListener('change',setup);return()=>{mq.removeEventListener('change',setup);touch.removeEventListener('change',setup);cleanup()};
 },[]);
 return null;
}
