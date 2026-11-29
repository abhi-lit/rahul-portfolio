"use client";
import {useEffect,useRef} from "react";

export default function FilmCard({id,title,note}){
 const video=useRef(null);
 function stop(){const v=video.current;if(!v)return;v.pause();try{v.currentTime=0}catch{}}
 function enter(e){if(e.pointerType!=="mouse"||!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches||navigator.connection?.saveData)return;window.dispatchEvent(new CustomEvent('loop-film-play',{detail:id}));const v=video.current;v.muted=true;v.play().catch(()=>{})}
 useEffect(()=>{const other=e=>{if(e.detail!==id)stop()};const visibility=()=>{if(document.hidden)stop()};window.addEventListener('loop-film-play',other);document.addEventListener('visibilitychange',visibility);const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop()});observer.observe(video.current);return()=>{observer.disconnect();window.removeEventListener('loop-film-play',other);document.removeEventListener('visibilitychange',visibility)}},[id]);
 return <article className="motion-card" aria-labelledby={`${id}-title`}><div className="motion-screen" onPointerEnter={enter} onPointerLeave={stop}><video ref={video} playsInline muted loop preload="none" aria-label={title} poster={`/assets/images/${id}.webp`} src={`/assets/videos/${id}.mp4`}/></div><h3 id={`${id}-title`}>{title}</h3><p>{note}</p></article>
}
