import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const rows = readFileSync(new URL('./README.md', import.meta.url),'utf8')
  .split(/\r?\n/).filter(line => /^\| [0-9] \|/.test(line))
  .map(line => line.split('|').slice(1,-1).map(Number))
assert.equal(rows.length,7)
for (const [i, [,context,first,total,rate]] of rows.entries()) {
  assert.equal(context, [8192,8192,8192,4096,4096,8192,8192][i])
  assert.ok(total > first && first > 0 && rate > 0)
  if (i < 3) assert.equal(rate, Number((145000/total).toFixed(3)))
}
console.log('7 rows checked, including 3 end-to-end rates.')
