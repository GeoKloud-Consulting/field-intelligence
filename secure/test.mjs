import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import worker from './worker/index.js'
import {randomBytes} from 'node:crypto'
const db=new DatabaseSync(':memory:')
const DB={prepare(s){let args=[];const q=db.prepare(s);return {bind(...v){args=v;return this},first(){return q.get(...args)},all(){return {results:q.all(...args)}},run(){return {meta:q.run(...args)}}}},batch(queries){return queries.map(q=>q.run())}}
const env={DB,FIELD_KEY:randomBytes(32).toString('base64')}
const origin='https://field.example'
const call=async(uid,action,b={},status=200)=>{
 const r=await worker.fetch(new Request(origin+'/api',{method:'POST',headers:{origin,'oai-authenticated-user-id':uid,'x-field':'workspace','Content-Type':'application/json'},body:JSON.stringify({action,...b})}),env)
 const res=await r.json()
 assert.equal(r.status,status,JSON.stringify(res).slice(0,90));return res
}
const keys=['id','date','area','person','lat','lon','minutes']
const secret='test-secret'
let calls=0,deny=false
globalThis.fetch=async(url,init)=>{
 calls++
 assert.equal(init.redirect,'error')
 const data=['Oyo','Lagos'].map((area,i)=>({id:i,date:'2026-12-15',area,person:'team',lat:5,lon:4,minutes:10,hidden:'sensitive'}))
 if(deny)return new Response('secret',{status:401})
 if(url.includes('surveycto.com')){
 assert.equal(init.headers.Authorization,'Basic '+btoa('api:'+secret))
 return Response.json(data)
 }
 assert.equal(init.headers.Authorization,'Token '+secret)
 return Response.json({count:2,results:data})
}
await call('','list',{},401)
const info={name:'Test',goal:40,minimum:4}
const {id}=await call('owner','create',info)
const other=await call('owner','create',{...info,name:'Other'})
const c={id,keys,secret,form:'f1234',kind:'kobo',server:'kf.kobotoolbox.org'}
await call('owner','inspect',{...c,server:'invalid.example'},400)
assert.equal(calls,0)
await call('owner','connect',c)
assert.ok(!db.prepare('SELECT secret FROM projects WHERE id=?').get(id).secret.includes(secret))
const {code}=await call('supervisor','list')
await call('owner','grant',{id,code,area:'Oyo'})
const l=await call('supervisor','list')
assert.equal(l.projects.length,1)
assert.ok(!JSON.stringify(l).includes(secret))
await call('supervisor','rows',other,403)
await call('stranger','rows',{id},403)
for(const op of ['connect','disconnect','grant','edit','inspect','revoke','members'])await call('supervisor',op,{...c,...info},403)
const result=await call('supervisor','rows',{id,area:'Lagos'})
assert.equal(result.rows.length,1)
assert.equal(result.rows[0].area,'Oyo')
assert.ok(!JSON.stringify(result).includes('sensitive'))
await call('owner','revoke',{id,code})
await call('supervisor','rows',{id},403)
await call('owner','grant',{id,code,area:'Oyo'})
await call('owner','connect',{...c,kind:'survey',server:'project',user:'api'})
await call('supervisor','rows',{id},403)
assert.equal((await call('owner','rows',{id})).rows.length,2)
deny=true
await call('owner','rows',{id},502)
await call('owner','disconnect',{id})
assert.equal((await call('owner','rows',{id})).connected,false)
console.log('Private workspace tests passed')
