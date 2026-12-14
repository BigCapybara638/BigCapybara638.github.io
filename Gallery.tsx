import {useRef,useState} from 'react'
import {ChevronLeft,ChevronRight,Maximize2,X,ArrowUpRight,Bot,MessageCircle,Layers,Smartphone,Monitor} from 'lucide-react'
import type {Case,Translate} from './cases'
declare global{interface Window{screens?:Record<string,string>}}
const image=(name:string)=>window.screens?.[name]??'./screens/'+name+'.png'
export function Cover({item,t}:{item:Case,t:Translate}){
 const mobile=['call','crypto'].includes(item.id)
 if(item.screens.length)return <div className={'art '+item.id+' '+(mobile?'mobile':'wide')} aria-hidden>{item.screens.slice(0,mobile?2:1).map(s=><img key={s.file} loading="lazy" src={image(s.file)} alt=""/>)}</div>
 if(item.id==='bot')return <div className="art bot" aria-hidden><div className="nodes"><MessageCircle/><b>n8n</b><Bot/></div></div>
 if(item.id==='em')return <div className="art em" aria-hidden><div className="emMark">EmTalk<span>Compose · UI Kit</span></div></div>
 return <div className="art task" aria-hidden><div className="tree"><b><Layers/> commonMain</b><div><span><Smartphone/> Android</span><span><Smartphone/> iOS</span><span><Monitor/> JVM</span></div></div></div>
}
export function Gallery({item,t}:{item:Case,t:Translate}){
 const [index,set]=useState(0)
 const zoom=useRef<HTMLDialogElement>(null)
 const n=item.screens.length,s=item.screens[index]
 const next=(delta:number)=>set((index+delta+n)%n)
 const controls=<div className="control"><button aria-label={t('Предыдущий','Previous')} onClick={()=>next(-1)}><ChevronLeft/></button><span aria-live="polite">{index+1} / {n}　{s?.label}</span><button aria-label={t('Следующий','Next')} onClick={()=>next(1)}><ChevronRight/></button></div>
 return <>
 <div className="chips" aria-label={t('Основные технологии','Core technologies')}>{item.stack.split(' · ').map(label=><span key={label}>{label}</span>)}</div>
 {item.method&&<div className="measurement"><b>{item.metric}</b> {item.unit}<p>{item.method}</p></div>}
 <h3>{t('Проблема','Problem')}</h3><p>{item.problem}</p>
 <h3>{t('Что я сделал','What I built')}</h3><p>{item.solution}</p>
 {item.analytics&&<><h3>{t('Аналитика и прогноз поставок','Analytics and replenishment forecasts')}</h3><p>{item.analytics}</p></>}
 <h3>{t('Техническое решение','Engineering decision')}</h3><p>{item.decision}</p>
 {item.id==='ax'&&<p>{t('Проверки по кластерам Ozon выполняются независимо. Если площадка отклоняет запрос по одному из них, команда получает результаты по остальным.','Ozon cluster checks run independently. If one request is rejected, the team still gets the other results.')}</p>}
 {item.id==='ax'&&<small className="evidence">{t('Серверные тесты по отчёту Gradle от 25.11.2026 — 784 пройдено, 1 пропущен, 0 ошибок.','Gradle server test report, 25 Nov 2026 — 784 passed, 1 skipped, 0 failures.')}</small>}
 {s&&<div className="gallery" onKeyDown={e=>{if(e.key==='ArrowRight')next(1);if(e.key==='ArrowLeft')next(-1)}}>
 <button className="photo" aria-label={t('Увеличить','Enlarge')} onClick={()=>zoom.current?.showModal()}><img src={image(s.file)} alt={s.label}/><Maximize2 size={18}/></button>{controls}
 <small>{item.id==='ax'?t('Локальная веб-сборка без рабочих данных','Local web build without production data'):t('Скриншоты приложения · Тестовые данные','App screenshots · Example data')}</small>
 <dialog ref={zoom} className="zoom" onClick={e=>{e.stopPropagation();if(e.target===e.currentTarget)zoom.current?.close()}}><button className="close" aria-label={t('Закрыть фото','Close image')} onClick={()=>zoom.current?.close()}><X/></button><img src={image(s.file)} alt={s.label}/>{controls}</dialog></div>}
 {item.links&&<h3>{t('Решение в коде','Implementation on GitHub')}</h3>}
 {item.links?.map(link=><a target="_blank" rel="noreferrer" className="file" key={link.url} href={link.url}><span>{link.label}<code>{link.file}</code></span><ArrowUpRight/></a>)}
 </>
}
