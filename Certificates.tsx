import {useRef,useState} from 'react'
import {ArrowUpRight,ChevronDown,Download,Maximize2,X} from 'lucide-react'
import type {Translate} from './cases'
import './certificates.css'

declare global { interface Window { certificates?:Record<string,string> } }

export function Certificates({t}:{t:Translate}){
 const source=(file:string)=>window.certificates?.[file]??'./certificates/'+file
 const items=[
  ['prod',t('Призёр первого отборочного этапа','First qualifying round prizewinner'),t('Международная олимпиада PROD','PROD International Olympiad'),'2026'],
  ['2961410',t('Разработка мобильных приложений для Android','Android mobile app development'),t('ОмГТУ · Stepik','Omsk State Technical University · Stepik'),'2025'],
  ['3012483',t('Корутины и Flow в Kotlin','Coroutines and Flow in Kotlin'),'Stepik','2025'],
  ['sql','SQL Intermediate','SoloLearn','2024'],
  ['2911781',t('PRO Kotlin. Основы программирования','PRO Kotlin. Programming fundamentals'),'Stepik','2025'],
  ['2956219',t('Разработка на Android: полный курс','Android development: complete course'),'IT Master · Stepik','2025'],
  ['3052733',t('C# для начинающих. С нуля до первых проектов','C# for beginners. From scratch to first projects'),'devpractice · Stepik','2025'],
  ['3118998',t('Практический Тренажер по C#','C# practice exercises'),'Stepik','2026']
 ].map(([id,title,issuer,year])=>{
  const file=id+(id==='sql'?'.jpg':'.png')
  return {id,title,issuer,year,src:source(file),download:id==='prod'?'prod.pdf':file,
    distinction:id==='2961410'||id==='3052733'}
 })
 const [expanded,expand]=useState(false)
 const [selected,select]=useState(0)
 const dialog=useRef<HTMLDialogElement>(null)
 const current=items[selected]
 return <section id="certificates">
  <div className="sectionTop">
   <h2>{t('Сертификаты','Certificates')} <sup>{items.length}</sup></h2>
   <button className="btn moreCerts" aria-controls="certList" aria-expanded={expanded} onClick={()=>expand(!expanded)}>
    {expanded?t('Свернуть','Show fewer'):t('Показать все','Show all')}<ChevronDown size={16}/>
   </button>
  </div>
  <div id="certList">{items.slice(0,expanded?items.length:3).map((item,i)=>
   <button className="credential" key={item.id} onClick={()=>{select(i);dialog.current?.showModal()}}>
    <span className="paper"><img loading="lazy" src={item.src} alt=""/><Maximize2 size={17}/></span>
    <span className="issuer">{item.issuer} · {item.year}</span>
    <span className="course">{item.title}</span>
    {item.distinction&&<small>{item.id==='2961410'?'100%':'86%'} · {t('С отличием','With distinction')}</small>}
   </button>)}
  </div>
  <dialog ref={dialog} className="certificateView" aria-labelledby="courseTitle" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
   <div>
    <button className="close" aria-label={t('Закрыть','Close')} onClick={()=>dialog.current?.close()}><X/></button>
    <h3 id="courseTitle">{current.title}</h3>
    <img alt={current.title} src={current.src}/>
    <div className="buttons">
     {/^\d+$/.test(current.id)&&<a className="btn primary" target="_blank" rel="noreferrer" href={'https://stepik.org/cert/'+current.id}>{t('Проверить на Stepik','Verify on Stepik')}<ArrowUpRight size={17}/></a>}
     <a className="btn" href={source(current.download)} download={current.download}><Download size={17}/>{current.id==='prod'?t('Скачать диплом (PDF)','Download diploma (PDF)'):t('Скачать сертификат','Download certificate')}</a>
    </div>
   </div>
  </dialog>
 </section>
}
