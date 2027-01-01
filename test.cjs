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
