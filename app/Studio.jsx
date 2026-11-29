export default function Studio() {
  return (<>
<section id="studio" className="section studio wrap" aria-labelledby="studio-title">
  <div className="studio-intro reveal">
  <div className="studio-copy"><p className="eyebrow"><i></i>Inside the studio</p><h2 id="studio-title">Rahul Creative's<span>.</span></h2><p className="lead">An independent concept studio working between still images and moving pictures.</p><p>The work starts with a frame. We shape the light, build the edit, then find the sound that holds it together. A good loop should make a second look feel inevitable.</p><h3>Studio practice</h3><p>This collection follows a project from art direction through editing, compositing, color, and campaign delivery. The projects are self-initiated creative studies.</p></div></div>
  <div className="skills"><div className="skills-heading"><p className="eyebrow">The creative toolkit / 01–03</p><h3>Tools &amp; disciplines<span>.</span></h3><p>From the first visual idea to the final moving frame.</p></div><div className="skill-grid">{[
    {num:"01",code:"Ps",name:"Design",tool:"Adobe Photoshop",tags:["Graphic Design","Advertising","Visual Identity","Branding"]},
    {num:"02",code:"Ae",name:"Motion",tool:"Adobe After Effects",tags:["Motion Graphics","Compositing"]},
    {num:"03",code:"Pr",name:"Editing",tool:"Adobe Premiere Pro",tags:["Video Editing","Color & delivery"]}
  ].map(item=><article className="skill-card" key={item.num}><div className="skill-top"><b className={'tool-mark tool-'+item.code}>{item.code}</b><span>{item.num} / 03</span></div><h4>{item.name}</h4><p>{item.tool}</p><ul>{item.tags.map(tag=><li key={tag}>{tag}</li>)}</ul></article>)}</div></div>
</section>
<section className="section contact" id="contact" aria-labelledby="contact-title"><div className="wrap reveal"><p className="eyebrow"><i></i>Thank you for watching</p><h2 id="contact-title">Thank you<span>.</span></h2><div className="contact-body"><div><h3>Let’s create something.</h3><button className="pill brief-open"><svg><use href="#envelope"/></svg>Start a project</button></div><div className="contact-links" id="contact-links" aria-label="Studio contact details"></div></div></div></section>
<footer className="wrap foot"><a className="brand" href="#top"><svg aria-hidden="true"><use href="#mark"/></svg><span>Rahul Creative's</span></a><span>Concept portfolio © 2026</span><a className="text-link" href="#top">Back to top</a></footer>
<dialog id="contact-dialog" className="form-dialog" aria-labelledby="form-title"><div className="form-shell"><button className="circle dismiss" aria-label="Close contact panel"><svg><use href="#cross"/></svg></button><h2 id="form-title"></h2><div id="form-content"></div></div></dialog>

  </>);
}
