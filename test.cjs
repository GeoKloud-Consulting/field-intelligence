const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const js=fs.readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0]
new vm.Script(js)
vm.runInNewContext(js.slice(0,js.indexOf("$('openImport').onclick"))+`
threshold=5
const result=analyse(convert('KEY,SubmissionDate,state,enumerator,latitude,longitude,duration\\na,2026-12-01,"Oyo, Nigeria",Jane,7,3,120\\na,2026-12-02,Kano,Abu,7,3,600'))
assert.equal(result[0].minutes,'2')
assert.equal(result[0].area,'Oyo, Nigeria')
assert.equal(result[0].flags.length,3)
assert.equal(result[1].flags.length,2)
assert.throws(()=>convert('id,date\\na,2020-01-01'))
assert.equal(analyse(demo).filter(flagged).length,19)
assert.equal(demo.filter(gps).length,336)
`,{assert,window:{},document:{querySelectorAll:()=>[],getElementById:()=>({})}})
const elements=new Map()
const documentStub={
 addEventListener(){},querySelectorAll(){return []},
 getElementById(id){
 if(!elements.has(id))elements.set(id,{value:'',addEventListener(){},click(){this.onclick()}})
 return elements.get(id)
 }
}
const fixture=fs.readFileSync('dist/sample.csv','utf8')
let feeds=[]
const ctx={document:documentStub,window:{},URL,URLSearchParams,TextDecoder,AbortController,clearTimeout,setTimeout,assert,fixture,Response,feeds,fetch:async(url,opts)=>{
 assert.equal(opts.credentials,'omit')
 return feeds.shift()
}}
vm.runInNewContext(js.slice(0,js.lastIndexOf("$('reset').click()"))+`
render=()=>{rows=all}
;(async()=>{
 const url='https://example.org/data'
 const cfg={kind:'csv',url,name:'Test',goal:4,minimum:5,interval:0,keys:fields}
 assert.match(sourceURL('sheet','https://docs.google.com/spreadsheets/d/ABC/edit#gid=182'),/ABC.*gid=182/)
 assert.match(sourceURL('kobo','https://kf.kobotoolbox.org/#/forms/ab123/summary'),/assets\\/ab123/)
 assert.throws(()=>sourceURL('json',url+'?token=secret'))
 feeds.push(new Response(fixture))
 await apply(await readFeed(cfg),cfg,true)
 assert.equal(all.length,6)
 assert.equal(all.filter(flagged).length,3)
 const before=all
 feeds.push(new Response('',{status:503}))
 await sync()
 assert.equal(all,before)
 assert.match($('state').textContent,/503/)
 $('area').value='Kano'
 feeds.push(new Response(fixture+'S07,2026-12-17,Kano,Demo A,12.3,8.7,14'))
 await sync()
 assert.equal(all.length,7)
 assert.equal($('area').value,'Kano')
 feeds.push(Response.json({results:[{_geolocation:[1,2]}],next:url+'?page=2',count:2}),Response.json({results:[{id:2}],next:null,count:2}))
 const list=await readFeed({...cfg,kind:'kobo'})
 assert.equal(list[0]['GPS longitude'],2)
 assert.equal(list.length,2)
 feeds.push(Response.json({results:[{id:1}],count:2}))
 await assert.rejects(readFeed({...cfg,kind:'json'}),/incomplete/)
 feeds.push(Response.json({results:[],next:'https://elsewhere.example/'}))
 await assert.rejects(readFeed({...cfg,kind:'json'}),/changed/)
 closeFeed()
 assert.equal(connection,null)
})()
`,ctx).then(()=>console.log('Feed tests passed')).catch(err=>{console.error(err);process.exitCode=1})
