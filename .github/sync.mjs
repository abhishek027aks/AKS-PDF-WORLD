import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";

const setup = "AKS_PDF_WORLD_Setup.exe";
const sums = "SHA256SUMS.txt";
const tagPattern = /^v\d+\.\d+\.\d+$/;
const version = tag => tag.slice(1).split(".").map(Number);
function compare(a,b) {
  const x=version(a), y=version(b);
  return x[0]-y[0] || x[1]-y[1] || x[2]-y[2];
}
export function update(release, checksum, html, readme) {
  const tag=release.tag_name;
  assert(!release.draft && tagPattern.test(tag));
  const old=html.match(/releases\/download\/(v\d+\.\d+\.\d+)\//)[1];
  assert(compare(tag,old)>=0, "Refusing rollback");
  const file=release.assets.find(a=>a.name===setup);
  assert(file?.state==="uploaded" && file.size>0);
  assert.match(file.digest,/^sha256:[a-f0-9]{64}$/);
  const hash=file.digest.slice(7);
  const sum=hash+"  "+setup;
  assert.equal(checksum.trim(),sum);
  const mib=Math.round(file.size/1048576)+" MiB";
  const rewrite=text=>text.replaceAll(old,tag).replace(/\b\d+ MiB/g,mib);
  const page=rewrite(html).replace(/(name="pdf-sha256" content=")[a-f0-9]{64}/,"$1"+hash);
  assert(page.includes('content="'+hash+'"'));
  assert(page.includes("/download/"+tag+"/"+setup));
  return {"index.html":page,"README.md":rewrite(readme),[sums]:sum+"\n"};
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const gh=(...args)=>execFileSync("gh",args,{encoding:"utf8"});
  const releases=JSON.parse(gh("api","repos/{owner}/{repo}/releases?per_page=100"));
  const latest=releases.filter(r=>!r.draft && tagPattern.test(r.tag_name))
    .sort((a,b)=>compare(b.tag_name,a.tag_name))[0];
  assert(latest, "No published Windows release");
  const manifest=latest.assets.find(a=>a.name===sums);
  assert(manifest?.state==="uploaded" && manifest.size<512);
  const sum=gh("release","download",latest.tag_name,"-p",sums,"-O","-");
  const files=update(latest,sum,readFileSync("index.html","utf8"),readFileSync("README.md","utf8"));
  for(const [path,content] of Object.entries(files)) writeFileSync(path,content);
}
