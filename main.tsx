import {useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowUpRight, ArrowUp, Download, Globe, Menu, X, Mail, Copy, Check, ArrowDown} from 'lucide-react'
import {content,email,github} from './data'
import {showcase,type Case} from './cases'
import {Cover,Gallery} from './Gallery'
import './style.css'
import {Certificates} from './Certificates'
import './showcase.css'

function Git(){return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden><path d="M12 .7a11.6 11.6 0 0 0-3.66 22.6c.58.1.8-.25.8-.56v-2.16c-3.26.7-3.95-1.39-3.95-1.39-.53-1.36-1.3-1.72-1.3-1.72-1.06-.73.08-.72.08-.72 1.18.08 1.8 1.21 1.8 1.21 1.04 1.79 2.74 1.27 3.41.97.1-.76.41-1.27.74-1.56-2.6-.3-5.33-1.3-5.33-5.8 0-1.28.45-2.33 1.21-3.15-.12-.3-.52-1.5.12-3.12 0 0 .99-.32 3.22 1.2a11 11 0 0 1 5.86 0c2.23-1.52 3.21-1.2 3.21-1.2.65 1.62.24 2.82.12 3.12.76.82 1.22 1.87 1.22 3.15 0 4.51-2.75 5.49-5.36 5.78.42.37.8 1.08.8 2.18v3.21c0 .31.21.67.81.56A11.6 11.6 0 0 0 12 .7Z"/></svg>}
function App(){
 const [en,lang]=useState(localStorage.getItem('lang')==='en')
 const {name,t}=content(en), projects=showcase(en)
 const [filter,setFilter]=useState('all'),[menu,toggle]=useState(false),[active,open]=useState(''),[copied,copy]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null)
 const readCase=()=>projects.find(p=>'#case/'+p.id===location.hash)?.id??''
 useEffect(()=>{
  const sync=()=>{const id=readCase();if(!id)dialog.current?.close();open(id)}
  sync()
  window.addEventListener('hashchange',sync)
  return ()=>window.removeEventListener('hashchange',sync)
 },[])
 const current=projects.find(p=>p.id===active)
 const nav=[['projects',t('Проекты','Projects')],['source',t('Код','Code')],['certificates',t('Сертификаты','Certificates')]]
 useEffect(()=>{document.documentElement.lang=en?'en':'ru';document.title=name+' — Software Engineer';localStorage.setItem('lang',en?'en':'ru')},[en,name])
 useEffect(()=>{if(active){dialog.current?.showModal();dialog.current?.scrollTo(0,0)}},[active])
 function card(p:Case){return <div className={'tile '+p.id+'Tile'} key={p.id}><button className="card" onClick={()=>{location.hash="case/"+p.id}}><Cover item={p} t={t}/><div className="caption"><ArrowUpRight/><h3>{p.title}</h3><p>{p.summary}</p><small><b>{p.metric}</b> {p.unit}</small></div></button>{p.repo&&<a target="_blank" rel="noreferrer" className="repo" href={github+'/'+p.repo} aria-label={p.title+' GitHub'}><Git/>GitHub <ArrowUpRight size={14}/></a>}</div>}
 return <>
 <header id="top"><div className="wrap bar">
 <nav className={menu?'visible':''}>{nav.map(([id,text])=><a key={id} href={'#'+id} onClick={()=>toggle(false)}>{text}</a>)}</nav>
 <div className="actions"><button aria-label={en?'Русский':'English'} className="lang" onClick={()=>lang(!en)}><Globe size={16}/>{en?'EN':'RU'}</button>
 <a className="btn" href="#contact" onClick={()=>toggle(false)}>{t('Связаться','Contact')}<ArrowUpRight size={17}/></a>
 <button className="burger" aria-expanded={menu} aria-label={t('Меню','Menu')} onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></div></div></header>
 <main className="wrap">
 <section className="hero">
 <div className="intro">
 <h1>{name}</h1><h2>Software Engineer</h2>
 <p>{t('Разрабатываю приложения и серверные системы на Kotlin, Java, Python и Go. Среди моих проектов — аналитика маркетплейсов, бот для закупок на n8n и VPN-клиент.','I build apps and backend systems with Kotlin, Java, Python and Go. My projects include marketplace analytics, an n8n purchasing bot and a VPN client.')}</p>
 <div className="buttons">
 <a className="btn primary" href="#projects">{t("Смотреть проекты","Explore projects")}<ArrowDown size={17}/></a>
 {en && <ResumeLink code="EN" label="Download CV"/>}
 </div>
 {!en && <div className="resume-options" role="group" aria-label="Резюме с hh.ru">
 <span>Резюме hh.ru</span>
 <ResumeLink code="RU-Android" label="Android"/>
 <ResumeLink code="RU" label="Java / Backend"/>
 </div>}
 </div>
 <div className="visual" aria-hidden onPointerMove={e=>{const el=e.currentTarget,b=el.getBoundingClientRect();el.style.setProperty('--x',((e.clientX-b.left)/b.width-.5)*16+'deg');el.style.setProperty('--y',(.5-(e.clientY-b.top)/b.height)*16+'deg')}} onPointerLeave={e=>{e.currentTarget.removeAttribute('style')}}><i/><i/><i/><i/><img alt="" src="./knot.webp"/></div>
 </section>
 <section id="projects"><div className="sectionTop"><h2>{t('Избранные проекты','Selected projects')}</h2><div className="filters">{['all','Android','Multiplatform','Backend'].map(s=><button key={s} onClick={()=>setFilter(s)} aria-pressed={s===filter}>{s==='all'?t('Все','All'):s}</button>)}</div></div>
 <div className="cards">{projects.filter(p=>filter==='all'||p.areas.includes(filter)).map(card)}</div></section>
 <section id="source"><div className="sectionTop"><h2>{t('Посмотреть код','Explore the code')}</h2><a href={github} className="btn"><Git/>GitHub<ArrowUpRight size={16}/></a></div>
 {projects.filter(p=>p.links).map(p=><article key={p.id}><h3><a href={github+'/'+p.repo}>{p.title} ↗</a></h3><div>{p.links?.map(l=><a target="_blank" rel="noreferrer" key={l.url} className="file" href={l.url}><span>{l.label}<code>{l.file}</code></span><ArrowUpRight/></a>)}</div></article>)}</section>
 <Certificates t={t}/>
 <section id="contact"><h2>{t('Связаться со мной','Get in touch')}</h2><div className="buttons"><a className="btn primary" href={'mailto:'+email}><Mail size={18}/>{email}</a><button className="btn" aria-label={t('Скопировать почту','Copy email')} onClick={async()=>{try{await navigator.clipboard.writeText(email);copy(true);setTimeout(()=>copy(false),2000)}catch{window.prompt('Email',email)}}}>{copied?<Check/>:<Copy size={18}/>}</button><a className="btn" href={github}><Git/>GitHub</a></div></section>
 <footer>© 2026 {name}<a href="#top">{t('Наверх','Back to top')} <ArrowUp size={16}/></a></footer>
 </main>
 <dialog ref={dialog} onClose={e=>{if(e.target===e.currentTarget){if(readCase())history.replaceState(null,"","#projects");open("")}}} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}} aria-labelledby="caseTitle">{current&&<div className="case"><button className="close" aria-label={t('Закрыть','Close')} onClick={()=>dialog.current?.close()}><X/></button><small>{current.role}</small><h2 id="caseTitle">{current.title}</h2><p className="purpose">{current.summary}</p><Gallery key={current.id} item={current} t={t}/>{location.protocol!=="file:"&&<button className="btn share" onClick={async()=>{try{await navigator.clipboard.writeText(location.href);copy(true);setTimeout(()=>copy(false),1800)}catch{window.prompt("URL",location.href)}}}>{copied?<Check size={16}/>:<Copy size={16}/>}{copied?t("Скопировано","Copied"):t("Скопировать ссылку","Copy link")}</button>} {current.repo&&<a className="btn" href={github+'/'+current.repo}><Git/>GitHub<ArrowUpRight/></a>}</div>}</dialog>
 </>
}
function ResumeLink({code,label}:{code:'EN'|'RU'|'RU-Android',label:string}){
 const pdf = 'Pavlov-'+code+'.pdf'
 const files = (window as Window & {resumeFiles?:Record<string,string>}).resumeFiles
 return <a className="btn" href={files?.[code] ?? './'+pdf} download={pdf}><Download size={17}/>{label}</a>
}
createRoot(document.getElementById('root')!).render(<App/>)
