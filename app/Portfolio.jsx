"use client";
import {useRef,useState} from "react";
import FilmCard from "./FilmCard";

const art = [
  ["vivo-feel","Feel the Music","Advertising","Vivo earbuds framed by blue sound waves"],
  ["boat-charge","Electric Charge","Product photography","Illuminated blue boAt charging case"],
  ["biba-black","Dare to Wear","Graphic design","BIBA fashion poster in cream, red and black"],
  ["boat-listen","Listen to Music","Advertising","Monochrome boAt over-ear headphone poster"],
  ["titan-shadow","Shadow Brown","Advertising","Bronze Titan watch on an engraved brown field"],
  ["pink-cupcake","Pink Cupcake","Social media ads","Pink sale poster with a sprinkle-covered cupcake"],
  ["room-plan","Open Plan","Architecture","View from the dining area into the living room"],
  ["room-window","Window Wall","Architecture","Glass doors beside a blue sectional"],
  ["room-corner","Corner View","Architecture","Diagonal view across the living room"],
  ["room-sofa","Seating Area","Architecture","Front view of the sectional beneath the sculptural light"]
];
const films = [
  ["iphone-study","iPhone 18 Pro","A burgundy product study with rotating camera details."],
  ["street-style","Street Culture","A vertical fashion cut pairing dark textures with bold type."],
  ["brand-attention","Brand Attention","Red and white kinetic typography meets sculptural collage."],
  ["ai-agents","AI Agents","A presenter-led social edit with layered orange captions."],
  ["podcast-cut","In Conversation","An interview edit intercut with archival imagery."]
];
const image = id => "/assets/images/"+id+".webp";

export default function Portfolio() {
  const [category,setCategory]=useState("All projects");
  const [selected,setSelected]=useState(null);

  const dialog=useRef(null);
  const visible=art.filter(item=>category==="All projects" || item[2]===category);
  const current=visible[selected];
  function navigate(step){setSelected(i=>(i+step+visible.length)%visible.length)}
  return <>
    <section id="work" className="section wrap">
      <div className="section-heading"><div><p className="eyebrow">Portfolio / 2026</p><h2>Selected work<span>.</span></h2></div>
      <label className="filter">Discipline<select id="discipline" value={category} onChange={e=>setCategory(e.target.value)}>
        {["All projects",...new Set(art.map(x=>x[2]))].map(c=><option key={c}>{c}</option>)}
      </select></label></div>
      <div className="project-grid">{visible.map(([id,title,kind,alt],i)=>
        <button key={id} className="project-card" data-art={id} onClick={()=>{setSelected(i);dialog.current.showModal()}}>
          <span className={"card-media "+(kind==="Architecture"?"":"art-print")}><img loading="lazy" alt={alt} src={image(id)} srcSet={`/assets/images/cards/${id}-480.webp 480w, /assets/images/cards/${id}-800.webp 800w`} sizes="(max-width:620px) 90vw, 45vw"/></span>
          <span className="card-caption"><strong>{title}</strong><small>{kind}</small></span>
        </button>)}</div>
      <dialog ref={dialog} className="project-dialog" aria-labelledby="detail-title" onClose={()=>setSelected(null)} onClick={e=>{if(e.target===dialog.current) dialog.current.close()}} onKeyDown={e=>{if(e.key==="ArrowRight")navigate(1);if(e.key==="ArrowLeft")navigate(-1)}}>
        {current && <div className="dialog-frame"><button className="circle dismiss" aria-label="Close project" onClick={()=>dialog.current.close()}>×</button>
        <div className="detail-art" data-art={current[0]}><img key={current[0]} className="project-large" src={image(current[0])} alt={current[3]}/></div>
        <div className="project-detail"><p className="mono">{current[2]}</p><h2 id="detail-title">{current[1]}</h2><p>{current[3]}</p>
        {visible.length>1 && <div className="gallery-nav"><button className="pill" onClick={()=>navigate(-1)}>Previous</button><button className="pill" onClick={()=>navigate(1)}>Next project</button></div>}</div></div>}
      </dialog>
    </section>
    <section className="section cinema" id="films"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">Screening room</p><h2>In motion<span>.</span></h2></div></div>
      <div className="motion-gallery">{films.map(([id,title,note])=><FilmCard key={id} id={id} title={title} note={note}/>)}</div>
    </div></section>
  </>;
}
