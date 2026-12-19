// Exporte une page autonome. Le CSS est partagé avec le document protégé via srcdoc.
import {readFileSync,writeFileSync} from 'node:fs'
const asset = name => readFileSync(new URL(name,import.meta.url))
const css = asset('trevia.css').toString().replace(/url\(([\w-]+\.woff2)\)/g,
  (_,name) => 'url(data:font/woff2;base64,'+asset(name).toString('base64')+')')
const logo = '<img class="brand" alt="Trevia Lab" src="data:image/webp;base64,'+asset('logo.webp').toString('base64')+'">'
for (const path of process.argv.slice(2)) {
  const page = readFileSync(path,'utf8')
  if (!page.startsWith('<!-- trevia-encrypted-v1 -->') || !page.includes('frame.srcdoc=')) throw Error(path)
  const login = '<body class="access"><main><header>'+logo+'</header><form><h1>Votre prévisualisation</h1>'
  const styled = page.replace(/<style>[\s\S]*?<\/style>[\s\S]*?<form>(?:<h1>Votre prévisualisation<\/h1>)*/,()=>'<style>'+css+'</style>'+login)
    .replace('frame.srcdoc=new TextDecoder().decode(clear);',`
 const viewer = new TextDecoder().decode(clear);
 frame.srcdoc=viewer.replace('<!--trevia-style-->',()=>document.querySelector('style').outerHTML)
   .replace('<!--trevia-logo-->',()=>document.querySelector('.brand').outerHTML);`)
  writeFileSync(path,styled)
}
