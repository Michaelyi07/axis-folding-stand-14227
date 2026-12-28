import http from 'node:http'
import {readFile} from 'node:fs/promises'
const files={'/':'index.html','/index.html':'index.html','/style.css':'style.css','/app.js':'app.js'}
const mime={html:'text/html',css:'text/css',js:'text/javascript'}
const srv=http.createServer({requestTimeout:5000,headersTimeout:5000},async(req,res)=>{
 const key=req.url.split('?')[0]
 if(!Object.hasOwn(files,key)||req.method!=='GET'){res.writeHead(404);res.end();return}
 try{
 const f=files[key],data=await readFile(new URL(f,import.meta.url))
 res.writeHead(200,{'Content-Type':mime[f.split('.')[1]]+'; charset=utf-8','Cache-Control':'no-store'})
 res.end(data)
 }catch{res.writeHead(500);res.end()}
})
srv.listen(0,'127.0.0.1',()=>console.log('http://127.0.0.1:'+srv.address().port+'/'))
