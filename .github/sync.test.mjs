import { update } from "./sync.mjs";
import test from "node:test";
import assert from "node:assert/strict";
const name="AKS_PDF_WORLD_Setup.exe", hash="1".repeat(64);
const input={tag_name:"v1.10.0",assets:[{name,size:10485760,digest:"sha256:"+hash,state:"uploaded"}]};
const run=(overrides={},sum=hash+"  "+name)=>update({...input,...overrides},sum,
  '<meta name="pdf-sha256" content="'+"a".repeat(64)+'"> releases/download/v1.9.0/'+name,"v1.9.0 5 MiB");
test("advance version, checksum and file size",()=>{
  assert.equal(run()["README.md"],"v1.10.0 10 MiB");
  assert.ok(run()["index.html"].includes(hash));
});
test("reject drafts, malformed versions, rollback and incomplete files",()=>{
  for(const input of [{draft:true},{tag_name:"v1.8.0"},{tag_name:"test"},{assets:[]}])
    assert.throws(()=>run(input));
  assert.throws(()=>run({},"0".repeat(64)+"  "+name));
});
