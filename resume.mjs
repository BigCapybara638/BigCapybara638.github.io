import {chromium} from 'playwright'
import {content,email,github} from './data.ts'
import {readFileSync} from 'node:fs'
const browser=await chromium.launch()
const page=await browser.newPage()
const font=(lang)=>readFileSync('public/manrope-'+lang+'-wght-normal.woff2').toString('base64')
// The two Russian PDFs are exports from hh.ru and must survive regeneration.
const {name,t,jobs,projects}=content(true)
const code='EN'
await page.setContent(`<!doctype html><html lang="${code.toLowerCase()}"><title>${name} — Software Engineer</title><style>
@font-face{font-family:M;src:url(data:font/woff2;base64,${font('latin')});font-weight:200 800}
@font-face{font-family:M;src:url(data:font/woff2;base64,${font('cyrillic')});font-weight:200 800;unicode-range:U+0400-045F}
@page{size:A4;margin:16mm 17mm}body{font:500 10pt/1.53 M;color:#252433;margin:0}h1{font-size:30pt;letter-spacing:-1px;margin:0;line-height:1.2}
h2{font-size:14pt;color:#5639ac;border-top:1px solid #d6d3e2;padding-top:12px;margin:20px 0 8px}
h3{font-size:11pt;margin:12px 0 4px}p{margin:4px 0}aside{float:right;color:#5a5767;font-weight:500;font-size:9pt}
a{color:#513899}strong{font-size:14pt}div{margin:12px 0}
</style><h1>${name}</h1><strong>Software Engineer · Kotlin / Android / Backend</strong>
<div>${t('Москва','Moscow')}　 <a href="mailto:${email}">${email}</a>　 <a href="${github}">github.com/BigCapybara638</a></div>
<h2>${t('Опыт работы','Experience')}</h2>
${jobs.map(([org,role,desc],i)=>`<h3><aside>${t('Апрель 2026 — сейчас','April 2026 — present')}</aside>${org} · ${role}</h3><p>${desc}</p><p>${projects[i].detail}</p><b>${projects[i].stack}</b>`).join('')}
<h2>${t('Другие проекты','Other projects')}</h2>
${projects.slice(2,5).map(p=>`<h3>${p.repo?'<a href="'+github+'/'+p.repo+'">'+p.title+'</a>':p.title} · ${p.id==='call'?'Android, WebRTC, TURN, Python':p.id==='vpn'?'Kotlin Multiplatform, Windows':'Go, SQLite, Tiptap'}</h3><p>${p.summary} ${p.detail}</p>`).join('')}
<h2>${t('Образование и языки','Education and languages')}</h2>
<p>${t('МГУТУ им. К. Г. Разумовского · Информационные системы и программирование','K. G. Razumovsky Moscow State University of Technologies and Management · Information Systems and Programming')}</p>
<p>${t('Среднее профессиональное образование, планируемый выпуск в 2027 году.','Vocational program, expected graduation in 2027.')}</p>
<p>${t('Русский — родной · Английский — B1','Russian — native · English — B1')}</p></html>`)
await page.evaluate(()=>document.fonts.ready)
const pdf=await page.pdf({path:'public/Pavlov-'+code+'.pdf',preferCSSPageSize:true,printBackground:true})
console.log(code,pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length)
await browser.close()
