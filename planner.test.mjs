import assert from "node:assert/strict";
import {schedule,validate,plus,weekday,defaultWindows} from "./dist/planner.js";
import {seed} from "./dist/seed.js";
const today="2026-12-29";
const t=(id,title,opts={})=>({id,title,area:"life",priority:1,duration:30,kind:"task",status:"open",due:"",fixed:"",note:"",amount:null,moneyType:"none",...opts});
let d=seed();assert.deepEqual(d.tasks,[]);validate(d);
d.tasks=[t("one","Demonstracyjne zadanie",{due:"2026-12-30"}),t("two","Przykładowe szkolenie",{kind:"event",fixed:"2026-12-31T14:00",duration:60})];
let s=schedule(d,today,21*60+14);assert.equal(s.days.get(today).length,0);assert.ok(s.days.get("2026-12-30").some(e=>e.task.id==="one"));
for(const [date,events] of s.days){if(weekday(date)>=5)assert.equal(events.filter(x=>!x.fixed).length,0);for(let i=1;i<events.length;i++)assert.ok(events[i].start>=events[i-1].end);assert.ok(events.filter(x=>!x.fixed).reduce((a,e)=>a+e.task.duration,0)<=180)}
assert.equal(s.days.get("2026-12-31")[0].task.id,"two");
let next={...d,tasks:[...d.tasks,t("new","Nowa sprawa",{due:"2026-12-30"})]};validate(next);assert.ok(schedule(next,today,21*60).days.get("2026-12-30").some(e=>e.task.id==="new"));
let blocked={...next,windows:defaultWindows.map(()=>({start:"",end:""}))};assert.ok(schedule(blocked,today,0).unscheduled.some(t=>t.id==="new"));
let done={...next,tasks:next.tasks.map(t=>t.id==="new"?{...t,status:"done"}:t)};assert.ok(![...schedule(done,today,0).days.values()].flat().some(e=>e.task.id==="new"));
let overlap={...d,tasks:[...d.tasks,t("overlap","Drugi termin",{kind:"event",fixed:"2026-12-31T14:30"})]};assert.ok(schedule(overlap,today,0).conflicts.length);
assert.throws(()=>validate({...d,tasks:[...d.tasks,d.tasks[0]]}));assert.equal(plus("2026-12-31",1),"2027-01-01");
console.log("PASS empty starter, scheduling, completion, deadlines, overlap, validation");
