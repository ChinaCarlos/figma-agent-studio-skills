import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const {skills, origins, schema} = JSON.parse(readFileSync("catalog.json"));
assert.equal(schema, 1);
const names = new Set(skills.map(s=>s.name));
const folders = new Set(skills.map(s=>s.folder));
assert.equal(names.size, skills.length);
assert.equal(folders.size, skills.length);
for(const {group, name, profile, folder, original} of skills){
  assert.match(origins[group].revision,/^[a-f0-9]{40}$/);
  for(const p of [folder,original]) assert.match(p,/^[a-zA-Z0-9_.-]+(?:\/[a-zA-Z0-9_-]+)+$/);
  assert(!folder.startsWith("."));
  const body = readFileSync(folder+"/SKILL.md","utf8");
  assert.match(body,/^---\r?\n/);
  assert.match(body,/^description:/m);
  if(group==="awesome")assert(readFileSync(folder+"/DESIGN.md").length);
  for(const key of ["platforms","stages","capabilities","keywords","applicable","unsuitable"])
    assert(profile[key]?.every(s=>typeof s==="string" && s.trim()) && profile[key].length, name+" "+key);
  for(const stage of profile.stages)assert(["plan","structure","figma","visual","interaction","preview","review"].includes(stage));
  for(const k of ["requires","conflicts","fallback","recommends"])
    for(const ref of profile[k]||[])assert(names.has(ref)&&name!==ref,ref);
}
for(const dir of ["builtin","third-party","assets"]){
  for(const file of readdirSync(dir,{recursive:true,withFileTypes:true})){
    assert(!file.isSymbolicLink());
    if(file.isDirectory())continue;
    assert(file.isFile() && /^(LICENSE|.+\.(md|csv|json))$/.test(file.name),file.name);
    if(file.name==="SKILL.md")assert(folders.has(file.parentPath),file.parentPath);
  }
}
for(const path of [".","builtin/foundation","third-party/ui-ux-pro-max","third-party/awesome-design-skills","assets/lucide"])
  assert(readFileSync(path+"/LICENSE").length);
console.log("Validated",skills.length,"skills",Object.fromEntries(Object.keys(origins).map(k=>[k,skills.filter(s=>s.group===k).length])));
