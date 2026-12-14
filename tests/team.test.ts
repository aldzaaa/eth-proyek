import test from "node:test";
import assert from "node:assert/strict";
import {divisions, roster, matchesMember} from "../src/content/team";
test("Daftar pengurus unik tanpa nomor identitas",()=>{
 assert.deepEqual(divisions.map(d=>[d.name,d.people.length]),[["BPH",4],["Network Layer",8],["Creative",4],["DNS",6]]);
 assert.equal(new Set(roster.map(x=>x.name)).size,22);
 assert.ok(roster.every(x=>!/[0-9_]/.test(x.name)));
 assert.deepEqual(divisions[0].people.map(x=>x.role),["Ketua","Wakil Ketua","Bendahara","Sekretaris"]);
 assert.equal(divisions[1].people[0].role,"Ketua");
});
test("Foto hanya cocok untuk nama lengkap dan periode yang sama",()=>{
 const p={kind:"Pengurus",title:"Sony Ilyas",label:"2026-2027 | BPH | Wakil Ketua"};
 assert.ok(matchesMember(p,p.title));
 assert.ok(!matchesMember(p,"Sony"));
 assert.ok(!matchesMember({...p,kind:"Potret"},p.title));
 assert.ok(!matchesMember({...p,label:"2025-2026 | BPH | Ketua"},p.title));
});