// Run with node test.cjs. Only evaluate this project's own source.
const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync('index.html','utf8')
const js = html.split('<script>')[1].split('</script>')[0]
new Function(js)
const {parse,analyze,examples}=new Function(js.split('let model,')[0]+'return {parse,analyze,examples}')()
const real=analyze(parse(examples[0]).data)
assert.equal(real.count,140000)
assert.equal(real.meanB,139.96325)
assert.equal(real.impacts[6],-878570)
assert.equal(real.percent.toFixed(2),'-9.44')
const mix=parse(examples[1]).data
assert.equal(analyze(mix).delta,295000)
assert.equal(analyze(mix.map(row=>({...row,n:1}))).delta,-560)
const run=s=>analyze(parse('operation,A,B,calls\n'+s).data)
assert.equal(run('x,0,1,2').percent,null)
assert.equal(run('x,0.1,0.3,1\ny,0.3,0.1,1').delta,0)
for (const bad of ['a,1,2,0','a,1,2,-1','a,1,2,1.1','a,,4,2','a,1,2,1\na,3,4,1','a,1,NaN,1','a,1,2,3,4']) {
  assert.throws(()=>run(bad))
}
console.log('PASS: two workloads, zero base, exact cancellation and invalid CSV')
