/* ---------- E. Numerical: 12 topics from easy to hard. Every question is built fresh, with the working shown after you answer. ---------- */
const dur=m=>`${Math.floor(m/60)} h ${pad(m%60)} min`;
const N=(q,a,why,unit,tol)=>({kind:'num',q,a,why,unit:unit||'',tol});
const uniqT=(r,t,alts)=>{const s=new Set();alts.forEach(x=>{x=((x%1440)+1440)%1440;if(x!==((t%1440)+1440)%1440)s.add(x)});return r.shuffle(Array.from(s)).slice(0,3)};
const ITEMS=[['a bottle of water',6,'bottles of water'],['a sandwich',18,'sandwiches'],['a coffee',12,'coffees'],['a tea',10,'teas'],['a juice',9,'juices'],['a chocolate bar',8,'chocolate bars'],['a cup of noodles',14,'cups of noodles'],['a muffin',11,'muffins'],['a hot meal',28,'hot meals'],['a bag of nuts',7,'bags of nuts']];
const ZONES=[['London',-4,[450,465,480]],['Paris',-3,[420,435]],['Rome',-3,[360,375]],['Athens',-2,[285,300]],['Cairo',-2,[225,240]],['Istanbul',-1,[270,285]],['Nairobi',-1,[300,315]],['Karachi',1,[120,130]],['Dhaka',2,[270,280]],['Bangkok',3,[375,390]],['Singapore',4,[440,450]],['Manila',4,[525,540]]];
const NUM=[
{id:'addsub',t:'Add and subtract',s:'Totals and what is left',
 pts:['To add big numbers, add the hundreds, then the tens, then the ones. Then add the three results.','To subtract, count up from the small number to the big number. It is easier than counting down.','Always read the question twice. “In total” means add. “Left”, “empty” or “more” means subtract.'],
 ex:[['245 + 378','200 + 300 = 500. 40 + 70 = 110. 5 + 8 = 13. Then 500 + 110 + 13 = 623.'],['1,000 − 368','Count up from 368: +2 makes 370, +30 makes 400, +600 makes 1,000. So 2 + 30 + 600 = 632.']],
 tip:'Check with a quick estimate: 245 + 378 is close to 250 + 380 = 630.',
 gen:r=>{const k=r.int(0,3);
  if(k===0){const a=r.int(120,680),b=r.int(110,390);return N(`${a} + ${b} = ?`,a+b,`Add in parts: ${Math.floor(a/100)*100} + ${Math.floor(b/100)*100} = ${Math.floor(a/100)*100+Math.floor(b/100)*100}, then add the rest: ${a%100} + ${b%100} = ${a%100+b%100}. Total ${a+b}.`)}
  if(k===1){const a=r.pick([500,800,1000,1200]),b=r.int(120,460);return N(`${money(a)} − ${b} = ?`,a-b,`Count up from ${b} to ${money(a)}: the gap is ${a-b}.`)}
  if(k===2){const s=r.pick([162,168,174,180,186,189]),n=s-r.int(9,58);return N(`An aircraft has ${s} seats. ${n} passengers are on board. How many seats are empty?`,s-n,`${s} − ${n} = ${s-n} empty seats.`,'seats')}
  const a=r.int(58,96),b=r.int(47,88),c=r.int(20,45);return N(`You served ${a} passengers in the front cabin, ${b} in the middle and ${c} at the back. How many passengers did you serve in total?`,a+b+c,`${a} + ${b} = ${a+b}. Then ${a+b} + ${c} = ${a+b+c}.`,'passengers')}},
{id:'muldiv',t:'Multiply and divide',s:'Groups, trays and equal shares',
 pts:['To multiply by a number such as 24 × 5, split it: 20 × 5 = 100 and 4 × 5 = 20, then add: 120.','To multiply by 5, multiply by 10 and cut in half. To multiply by 4, double twice.','To divide, ask “how many times does it fit?” 144 ÷ 12 = 12, because 12 × 12 = 144.','“Each” usually means multiply. “Shared equally” means divide.'],
 ex:[['24 × 5','20 × 5 = 100. 4 × 5 = 20. Then 100 + 20 = 120.'],['144 ÷ 12','12 × 10 = 120. 24 is left, and 12 × 2 = 24. So the answer is 10 + 2 = 12.']],
 tip:'Learn the times tables up to 12. They are the base for every other topic here.',
 gen:r=>{const k=r.int(0,3);
  if(k===0){const a=r.int(12,48),b=r.int(3,9);return N(`${a} × ${b} = ?`,a*b,`${Math.floor(a/10)*10} × ${b} = ${Math.floor(a/10)*10*b}, and ${a%10} × ${b} = ${a%10*b}. Add them: ${a*b}.`)}
  if(k===1){const b=r.int(4,12),m=r.int(6,18);return N(`${b*m} ÷ ${b} = ?`,m,`${b} × ${m} = ${b*m}, so ${b*m} ÷ ${b} = ${m}.`)}
  if(k===2){const c=r.pick([6,8,12,14,15]),n=r.int(4,9);return N(`Each tray holds ${c} cups. You have ${n} trays. How many cups is that?`,c*n,`${c} × ${n} = ${c*n} cups.`,'cups')}
  const t=r.int(3,6),m=r.int(12,28);return N(`${t*m} bottles of water are shared equally between ${t} trolleys. How many bottles go on each trolley?`,m,`${t*m} ÷ ${t} = ${m} bottles.`,'bottles')}},
{id:'clock',t:'The 24-hour clock',s:'14:45, 21:30 and minutes',
 pts:['Airlines use the 24-hour clock. Morning times stay the same: 9:30 am is 09:30.','For pm times, add 12 to the hour: 2:45 pm is 14:45. Noon is 12:00 and midnight is 00:00.','To go back to the 12-hour clock, take 12 away from hours over 12: 21:30 is 9:30 pm.','One hour is 60 minutes. So 2 h 35 min = 120 + 35 = 155 minutes.'],
 ex:[['Write 2:45 pm in 24-hour time','2 + 12 = 14, so it is 14:45.'],['Write 21:30 in 12-hour time','21 − 12 = 9, so it is 9:30 pm.']],
 tip:'12:30 pm stays 12:30. 12:30 am becomes 00:30.',
 gen:r=>{const k=r.int(0,3);
  if(k===0){const t=r.int(52,95)*15;return mc(r,`Write ${t12(t)} in 24-hour time.`,t24(t),[t24(t-720),t24(t+60),t24(t-660),t24(t-120)],`It is pm, so add 12 to the hour: ${t24(t)}.`)}
  if(k===1){const t=r.int(52,95)*15;return mc(r,`Write ${t24(t)} in 12-hour time.`,t12(t),[t12(t-720),t12(t+120),t12(t+60),t12(t-120)],`Take 12 from the hour, and it is pm: ${t12(t)}.`)}
  if(k===2){const h=r.int(1,5),m=r.int(1,11)*5;return N(`How many minutes are there in ${h} h ${m} min?`,h*60+m,`${h} × 60 = ${h*60}. Then ${h*60} + ${m} = ${h*60+m} minutes.`,'minutes')}
  const m=r.int(13,59)*5;return mc(r,`Change ${m} minutes into hours and minutes.`,dur(m),[dur(m+60),dur(m-60>0?m-60:m+120),dur(m+10),dur(m-20)],`${Math.floor(m/60)} × 60 = ${Math.floor(m/60)*60}, and ${m%60} minutes are left.`)}},
{id:'change',t:'Money and change',s:'Onboard sales in dirhams',
 pts:['First add the prices to get the total.','Then take the total away from the money the passenger gave you. That is the change.','Count the change up from the total to check: total + change = money given.'],
 ex:[['Water AED 6 and a sandwich AED 18, paid with AED 50','6 + 18 = 24. Then 50 − 24 = AED 26 change.'],['Three coffees at AED 12, paid with AED 100','3 × 12 = 36. Then 100 − 36 = AED 64 change.']],
 tip:'Say the change back to the passenger: “That is 24 dirhams, and here is 26 dirhams change.”',
 gen:r=>{const k=r.int(0,2);
  if(k===0){const it=r.sample(ITEMS,2),tot=it[0][1]+it[1][1],pay=r.pick([50,100].filter(x=>x>tot));return N(`A passenger buys ${it[0][0]} (AED ${it[0][1]}) and ${it[1][0]} (AED ${it[1][1]}), and pays with AED ${pay}. How much change do you give?`,pay-tot,`${it[0][1]} + ${it[1][1]} = ${tot}. Then ${pay} − ${tot} = AED ${pay-tot}.`,'AED')}
  if(k===1){const it=r.pick(ITEMS),n=r.int(2,5),tot=it[1]*n,pay=r.pick([50,100,200].filter(x=>x>tot));return N(`A family buys ${n} ${it[2]} at AED ${it[1]} each and pays with AED ${pay}. How much change do you give?`,pay-tot,`${n} × ${it[1]} = ${tot}. Then ${pay} − ${tot} = AED ${pay-tot}.`,'AED')}
  const it=r.sample(ITEMS,3),tot=it[0][1]+it[1][1]+it[2][1];return N(`What is the total for ${it[0][0]} (AED ${it[0][1]}), ${it[1][0]} (AED ${it[1][1]}) and ${it[2][0]} (AED ${it[2][1]})?`,tot,`${it[0][1]} + ${it[1][1]} = ${it[0][1]+it[1][1]}. Then add ${it[2][1]}: AED ${tot}.`,'AED')}},
{id:'percent',t:'Percentages and discounts',s:'10% first, then build',
 pts:['Percent means “out of 100”. 50% is a half, 25% is a quarter, 10% is a tenth.','Find 10% first: move the decimal point one place to the left. 10% of 80 is 8.','Build the rest from 10%: 20% is double it, 5% is half of it, 15% is 10% + 5%.','For a discount, find the percentage, then take it away from the price.'],
 ex:[['15% of AED 60','10% = 6 and 5% = 3, so 15% = AED 9.'],['AED 80 with 20% off','10% = 8, so 20% = 16. Then 80 − 16 = AED 64.']],
 tip:'To find what percentage 40 is of 50: 40 ÷ 50 = 0.8, which is 80%.',
 gen:r=>{const k=r.int(0,3);
  if(k===0){const p=r.pick([5,10,15,20,25,30,50]),b=r.pick([40,60,80,120,160,200,240]);return N(`What is ${p}% of AED ${b}?`,b*p/100,`10% of ${b} is ${b/10}. Build ${p}% from that: AED ${money(b*p/100)}.`,'AED')}
  if(k===1){const p=r.pick([10,20,25,30,50]),b=r.pick([80,120,160,200,240,300]);return N(`A perfume costs AED ${b}. Today it has ${p}% off. What is the new price?`,b-b*p/100,`${p}% of ${b} = ${b*p/100}. Then ${b} − ${b*p/100} = AED ${b-b*p/100}.`,'AED')}
  if(k===2){let t,p;do{t=r.pick([20,40,50,80]);p=r.pick([25,50,60,75,80])}while((t*p)%100);const s=t*p/100;return N(`Your sales target is ${t} items. You sold ${s}. What percentage of the target did you reach?`,p,`${s} ÷ ${t} = ${p/100}, which is ${p}%.`,'%')}
  const p=r.pick([5,10,20]),b=r.pick([60,80,100,140,200]);return N(`A meal deal costs AED ${b}. The price goes up by ${p}%. What is the new price?`,b+b*p/100,`${p}% of ${b} = ${b*p/100}. Then ${b} + ${b*p/100} = AED ${b+b*p/100}.`,'AED')}},
{id:'currency',t:'Currency exchange',s:'Dollars, euros and dirhams',
 pts:['The US dollar is fixed at about 3.67 dirhams. So USD 1 = AED 3.67.','To change dollars into dirhams, multiply by the rate: USD 50 × 3.67 = AED 183.50.','To change dirhams into dollars, divide by the rate: AED 110 ÷ 3.67 is about USD 30.','If a passenger pays in dollars, change the dollars into dirhams first. Then work out the change.'],
 ex:[['USD 50 in AED','50 × 3.67: 50 × 3 = 150 and 50 × 0.67 = 33.50. Total AED 183.50.'],['Pays USD 20 for an item of AED 55','20 × 3.67 = 73.40. Then 73.40 − 55 = AED 18.40 change.']],
 tip:'The question always gives you the rate. Use that rate, even if you know a different one.',
 gen:r=>{const k=r.int(0,4);
  if(k===0){const u=r.pick([10,20,30,40,50,100]);return N(`1 USD = 3.67 AED. How many dirhams is USD ${u}?`,+(u*3.67).toFixed(2),`${u} × 3.67 = AED ${money(+(u*3.67).toFixed(2))}.`,'AED')}
  if(k===1){const u=r.pick([10,20,50]),c=r.pick([15,25,30,35,55,60].filter(x=>x<u*3.67-2));return N(`A passenger pays USD ${u} for an item that costs AED ${c}. Use 1 USD = 3.67 AED. How much change do you give in dirhams?`,+(u*3.67-c).toFixed(2),`${u} × 3.67 = ${money(+(u*3.67).toFixed(2))}. Then ${money(+(u*3.67).toFixed(2))} − ${c} = AED ${money(+(u*3.67-c).toFixed(2))}.`,'AED')}
  if(k===2){const e=r.pick([15,20,25,30,45,60]);return N(`1 EUR = 4 AED. An item costs AED ${e*4}. How much is that in euros?`,e,`${e*4} ÷ 4 = EUR ${e}.`,'EUR')}
  if(k===3){const e=r.pick([10,20,50]),c=r.pick([12,18,25,28,36].filter(x=>x<e*4));return N(`A passenger gives you EUR ${e} for a snack that costs AED ${c}. Use 1 EUR = 4 AED. How much change do you give in dirhams?`,e*4-c,`${e} × 4 = ${e*4}. Then ${e*4} − ${c} = AED ${e*4-c}.`,'AED')}
  const u=r.pick([20,30,40,50,60]),a=Math.round(u*3.67);return mc(r,`About how many US dollars is AED ${a}? Use 1 USD = 3.67 AED.`,'About USD '+u,['About USD '+(u+10),'About USD '+(u-10),'About USD '+Math.round(a*3.67),'About USD '+(u+25)],`${a} ÷ 3.67 is about ${u}.`)}},
{id:'duration',t:'Flight time',s:'From take-off to landing',
 pts:['Count from the departure time to the next full hour. Then count the full hours. Then add the minutes that are left.','13:40 to 16:05: 20 minutes to 14:00, then 2 hours to 16:00, then 5 minutes. Total 2 h 25 min.','If the flight goes past midnight, count to 00:00 first, then count from 00:00.','To find the landing time, add the hours first, then the minutes.'],
 ex:[['Leaves 13:40, lands 16:05','20 min + 2 h + 5 min = 2 h 25 min.'],['Leaves 22:50, lands 03:15 next day','22:50 to 00:00 is 1 h 10 min. 00:00 to 03:15 is 3 h 15 min. Total 4 h 25 min.']],
 tip:'This is the flydubai “flight timing” question. You get about 2 minutes for each one.',
 gen:r=>{const k=r.int(0,2);
  if(k===0){const d=r.int(28,70)*10+r.pick([0,5]),f=r.int(13,70)*5,a=d+f;return mc(r,`A flight leaves at ${t24(d)} and lands at ${t24(a)} in the same time zone. How long is the flight?`,dur(f),[dur(f+60),dur(Math.abs(f-60)||30),dur(f+10),dur(f+40),dur(Math.abs(f-20)||15)],`Count from ${t24(d)} to the next full hour, add the full hours, then add the minutes left: ${dur(f)}.`)}
  if(k===1){const d=r.int(126,142)*10,f=1440-d+r.int(6,66)*5,a=d+f;return mc(r,`A flight leaves at ${t24(d)} and lands at ${t24(a)} the next day, in the same time zone. How long is the flight?`,dur(f),[dur(f+60),dur(f-60),dur(f+20),dur(f-10),dur(1440-f)],`${t24(d)} to 00:00 is ${dur(1440-d)}. 00:00 to ${t24(a)} is ${dur(a-1440)}. Total ${dur(f)}.`)}
  const d=r.int(30,100)*10+r.pick([0,5]),f=r.int(14,80)*5;return mc(r,`A flight leaves at ${t24(d)} and takes ${dur(f)}. What time does it land, in the same time zone?`,t24(d+f),uniqT(r,d+f,[d+f+60,d+f-60,d+f+10,d+f-30,d+f+20]).map(t24),`Add the hours, then the minutes: ${t24(d)} + ${dur(f)} = ${t24(d+f)}.`)}},
{id:'zones',t:'Time zones',s:'Local time when you land',
 pts:['Step 1: add the flight time to the departure time. This gives the landing time in departure-city time.','Step 2: change to local time. If the city is behind, take the hours away. If it is ahead, add them.','West of the UAE is usually behind (London, Cairo). East is ahead (Karachi, Bangkok).','The question tells you the difference. You do not need to remember it.'],
 ex:[['Leaves Dubai 08:00, flight 7 h 30 min, London is 4 hours behind','08:00 + 7 h 30 min = 15:30 Dubai time. 15:30 − 4 h = 11:30 in London.'],['It is 15:00 in Dubai. Bangkok is 3 hours ahead','15:00 + 3 h = 18:00 in Bangkok.']],
 tip:'Write the Dubai-time answer first. Most mistakes come from doing both steps at once.',
 gen:r=>{const k=r.int(0,2),z=r.pick(ZONES),ab=Math.abs(z[1]),bh=z[1]<0?'behind':'ahead of',hub=r.pick(HUBS);
  if(k===0){const f=r.pick(z[2]),d=r.int(20,Math.floor((1380-f-Math.max(0,z[1]*60))/15))*15,loc=d+f+z[1]*60;return mc(r,`A flight leaves ${hub} at ${t24(d)} ${hub} time. The flight takes ${dur(f)}. ${z[0]} is ${ab} ${ab===1?'hour':'hours'} ${bh} ${hub}. What is the local time in ${z[0]} when it lands?`,t24(loc),uniqT(r,loc,[d+f,d+f-z[1]*60,loc+60,loc-60,loc+30]).map(t24),`${t24(d)} + ${dur(f)} = ${t24(d+f)} ${hub} time. Then ${z[1]<0?'take away':'add'} ${ab} h: ${t24(loc)} in ${z[0]}.`)}
  if(k===1){const t=r.int(24,76)*15,loc=t+z[1]*60;return mc(r,`It is ${t24(t)} in ${hub}. ${z[0]} is ${ab} ${ab===1?'hour':'hours'} ${bh} ${hub}. What time is it in ${z[0]}?`,t24(loc),uniqT(r,loc,[t-z[1]*60,t,loc+60,loc-60]).map(t24),`${z[1]<0?'Behind means take away':'Ahead means add'}: ${t24(t)} ${z[1]<0?'−':'+'} ${ab} h = ${t24(loc)}.`)}
  const loc=r.int(28,76)*15,t=loc-z[1]*60;return mc(r,`You land in ${z[0]} at ${t24(loc)} local time. ${z[0]} is ${ab} ${ab===1?'hour':'hours'} ${bh} ${hub}. What time is it in ${hub}?`,t24(t),uniqT(r,t,[loc+z[1]*60,loc,t+60,t-60]).map(t24),`${z[0]} is ${bh.replace(' of','')}, so ${hub} is ${ab} h ${z[1]<0?'later':'earlier'}: ${t24(t)}.`)}},
{id:'report',t:'Report time and duty',s:'Working back from departure',
 pts:['Crew report before the flight. Take the report gap away from the departure time.','Take away the hours first, then the minutes: 06:10 − 1 h = 05:10, then − 30 min = 04:40.','Duty time runs from report time to the end of duty. Count it like a flight time.','For rest, add the rest hours to the time you finish. Go past midnight if you need to.'],
 ex:[['Departs 06:10, report 1 h 30 min before','06:10 − 1 h = 05:10. 05:10 − 30 min = 04:40.'],['Report 04:40, finish 13:25','04:40 to 05:00 is 20 min. 05:00 to 13:00 is 8 h. Then 25 min. Total 8 h 45 min.']],
 tip:'When you take away minutes and it goes below zero, borrow an hour: 05:10 − 30 min = 04:40.',
 gen:r=>{const k=r.int(0,3);
  if(k===0){const d=r.int(20,88)*15+r.pick([0,5,10]),g=r.pick([60,75,90,105,120]);return mc(r,`Your flight departs at ${t24(d)}. Report time is ${dur(g)} before departure. What time do you report?`,t24(d-g),uniqT(r,d-g,[d+g,d-g+60,d-g-60,d-g+30,d-g-15]).map(t24),`${t24(d)} − ${dur(g)} = ${t24(d-g)}.`)}
  if(k===1){const s=r.int(16,52)*15+r.pick([0,5,10]),l=r.int(60,140)*5;return mc(r,`You report at ${t24(s)} and finish duty at ${t24(s+l)}. How long is your duty?`,dur(l),[dur(l+60),dur(l-60),dur(l+15),dur(l-25),dur(l+30)],`Count from ${t24(s)} to ${t24(s+l)}: ${dur(l)}.`)}
  if(k===2){const d=r.int(28,90)*15+r.pick([0,5]),g=r.pick([35,40,45,50]);return mc(r,`Boarding starts ${g} minutes before a ${t24(d)} departure. When does boarding start?`,t24(d-g),uniqT(r,d-g,[d+g,d-g+60,d-g-10,d-g+10,d-g-60]).map(t24),`${t24(d)} − ${g} min = ${t24(d-g)}.`)}
  const e=r.int(68,94)*15,rs=r.pick([10,11,12]);return mc(r,`You finish duty at ${t24(e)}. You must rest for at least ${rs} hours. What is the earliest time you can report again?`,t24(e+rs*60)+' the next day',uniqT(r,e+rs*60,[e+rs*60+60,e+rs*60-60,e+rs*60-120,e+rs*60+30]).map(x=>t24(x)+' the next day'),`${t24(e)} + ${rs} h = ${t24(e+rs*60)} the next day.`)}},
{id:'speed',t:'Speed, distance and averages',s:'How fast, how far, how many',
 pts:['Speed = distance ÷ time. 3,000 km in 4 hours is 3,000 ÷ 4 = 750 km/h.','Distance = speed × time. 800 km/h for 3 hours is 2,400 km.','Time = distance ÷ speed. 2,400 km at 800 km/h takes 3 hours.','Average = add everything, then divide by how many numbers there are.'],
 ex:[['3,000 km in 4 hours','3,000 ÷ 4 = 750 km/h.'],['Sales of 12, 18 and 15 items on three flights','12 + 18 + 15 = 45. Then 45 ÷ 3 = 15 items a flight.']],
 tip:'Cover the one you want in the triangle D over S × T, and the other two show you what to do.',
 gen:r=>{const k=r.int(0,3),s=r.pick([600,700,750,800,850,900]),t=r.int(2,7);
  if(k===0)return N(`An aircraft flies ${money(s*t)} km in ${t} hours. What is its average speed?`,s,`${money(s*t)} ÷ ${t} = ${s} km/h.`,'km/h');
  if(k===1)return N(`An aircraft flies at ${s} km/h for ${t} hours. How far does it fly?`,s*t,`${s} × ${t} = ${money(s*t)} km.`,'km');
  if(k===2)return N(`A flight covers ${money(s*t)} km at ${s} km/h. How many hours does it take?`,t,`${money(s*t)} ÷ ${s} = ${t} hours.`,'hours');
  const m=r.int(11,24),a=m+r.int(-5,5),b=m+r.int(-4,4),c=3*m-a-b;return N(`You sold ${a}, ${b} and ${c} items on three flights. What is the average for one flight?`,m,`${a} + ${b} + ${c} = ${3*m}. Then ${3*m} ÷ 3 = ${m}.`,'items')}},
{id:'crew',t:'Crew and service problems',s:'Passengers, meals and rounding up',
 pts:['Read slowly and write down the numbers. Decide the step: add, take away, multiply or divide.','When the answer is people or seats, always round up. 3.48 crew means 4 crew.','Change seconds into minutes by dividing by 60: 1,680 seconds ÷ 60 = 28 minutes.','For “20% ordered a special meal”, find 10% first and double it.'],
 ex:[['At least 1 crew for every 50 seats, 174 seats','174 ÷ 50 = 3.48. You cannot have part of a person, so round up to 4 crew.'],['56 passengers at 30 seconds each','56 × 30 = 1,680 seconds. 1,680 ÷ 60 = 28 minutes.']],
 tip:'If the question has two steps, write the first answer down before you start the second.',
 gen:r=>{const k=r.int(0,4);
  if(k===0){const c=r.int(3,6),e=r.int(28,58);return N(`${c*e} passengers and ${c} crew share the service equally. How many passengers does each crew member serve?`,e,`${c*e} ÷ ${c} = ${e} passengers.`,'passengers')}
  if(k===1){const s=r.pick([112,138,162,174,189,212,236,268]);return N(`The rule is at least 1 cabin crew for every 50 seats. How many crew are needed for an aircraft with ${s} seats?`,Math.ceil(s/50),`${s} ÷ 50 = ${(s/50).toFixed(2)}. Round up for people: ${Math.ceil(s/50)} crew.`,'crew')}
  if(k===2){const p=r.pick([40,48,56,60,72,84]),sc=r.pick([30,45]);return N(`You serve one passenger every ${sc} seconds. How many minutes do you need for ${p} passengers?`,p*sc/60,`${p} × ${sc} = ${money(p*sc)} seconds. ${money(p*sc)} ÷ 60 = ${p*sc/60} minutes.`,'minutes')}
  if(k===3){let p,pc;do{p=r.pick([120,150,160,180,200]);pc=r.pick([10,20,25,30])}while((p*pc)%100);return N(`A flight has ${p} passengers. ${pc}% of them ordered a special meal. How many special meals is that?`,p*pc/100,`${pc}% of ${p} = ${p*pc/100} meals.`,'meals')}
  const col=r.pick([12,14,16]),n=r.int(2,4);return N(`One trolley holds ${col} trays in each of its 3 columns. How many trays do ${n} full trolleys hold?`,col*3*n,`One trolley: ${col} × 3 = ${col*3}. Then ${col*3} × ${n} = ${col*3*n} trays.`,'trays')}},
{id:'sales',t:'Sales, commission and pay',s:'Targets and real crew pay',
 pts:['Total sales = number of items × price of one item.','Commission is a percentage of your sales. 5% of AED 1,140: 10% is 114, so 5% is AED 57.','Monthly pay = basic salary + (flying hours × hourly flying pay).','To find how much is left to reach a target, take your sales away from the target.'],
 ex:[['12 perfumes at AED 95, with 5% commission','12 × 95 = 1,140. 5% of 1,140 = AED 57.'],['Emirates: basic AED 4,980 and AED 69.6 an hour for 90 hours','90 × 69.6 = 6,264. Then 4,980 + 6,264 = AED 11,244.']],
 tip:'Air Arabia crew have sales targets. Being quick with money is a real advantage there.',
 gen:r=>{const k=r.int(0,4);
  if(k===0){const n=r.int(6,15),p=r.pick([45,60,75,85,95,110]);return N(`You sell ${n} perfumes at AED ${p} each. What are your total sales?`,n*p,`${n} × ${p} = AED ${money(n*p)}.`,'AED')}
  if(k===1){const s=r.pick([600,800,1140,1200,1500,2000,2400]),c=r.pick([5,10]);return N(`Your sales today are AED ${money(s)}. You earn ${c}% commission. How much commission do you earn?`,s*c/100,`10% of ${money(s)} is ${money(s/10)}${c===5?', so 5% is half of that':''}: AED ${money(s*c/100)}.`,'AED')}
  if(k===2){const h=r.pick([80,85,90,95,100]),f=Math.round(h*69.6);return N(`Basic salary is AED 4,980. Flying pay is AED 69.6 an hour. You fly ${h} hours this month. What is your total pay?`,4980+f,`${h} × 69.6 = ${money(f)}. Then 4,980 + ${money(f)} = AED ${money(4980+f)}.`,'AED')}
  if(k===3){const t=r.pick([1500,2000,2500,3000]),s=t-r.int(11,70)*10;return N(`Your sales target is AED ${money(t)}. So far you have sold AED ${money(s)}. How much more do you need to sell?`,t-s,`${money(t)} − ${money(s)} = AED ${money(t-s)}.`,'AED')}
  const p=r.pick([40,60,80,120]),n=r.int(5,15),c=r.pick([5,10]);return N(`You sell ${n} items at AED ${p} each and earn ${c}% commission. How much commission do you earn?`,n*p*c/100,`${n} × ${p} = ${money(n*p)}. ${c}% of ${money(n*p)} = AED ${money(n*p*c/100)}.`,'AED')}}
];
function numQs(idxs,n){const r=fresh(),seen=new Set(),out=[];let g=0;
  while(out.length<n&&g++<200){const i=idxs[out.length%idxs.length],q=NUM[i].gen(r);q.tag=NUM[i].id;if(q.kind==='mc'&&q.o.length<3)continue;if(!seen.has(q.q)){seen.add(q.q);out.push(q)}}
  return out}
function numDone(res,idx){
  const st=S.num.stat=S.num.stat||{};res.items.forEach(i=>{const k=i.q.tag;st[k]=st[k]||{c:0,w:0};if(i.ok)st[k].c++;else st[k].w++});let html='';
  if(idx!=null){const T=NUM[idx];S.num.best[T.id]=Math.max(S.num.best[T.id]||0,res.pct);
    if(res.pct>=PASS&&idx===S.num.cur&&idx<NUM.length-1){S.num.cur=idx+1;html=`<div class="note note--good">${ic('seal-check')}<span>Topic passed. Next topic: <strong>${esc(NUM[idx+1].t)}</strong>.</span></div>`}
    else if(res.pct<PASS)html=`<div class="note note--warn">${ic('lightbulb')}<span>You need ${PASS}% to move on. Read the worked examples again, then try new questions.</span></div>`}
  save();return html;
}
function numTopicQuiz(idx){const T=NUM[idx];Quiz.start({sec:'numbers',title:'Numerical · '+T.t,questions:numQs([idx],8),meta:{l:T.id},again:'num-quiz',againLabel:'New questions on this topic',onDone:res=>numDone(res,idx)})}
function numDrill(){
  const cur=S.num.cur,idxs=[];for(let i=0;i<5;i++)idxs.push(cur);
  const prev=[];for(let i=0;i<cur;i++)prev.push(i);const r=fresh();
  const weak=prev.slice().sort((a,b)=>(S.num.best[NUM[a].id]||0)-(S.num.best[NUM[b].id]||0));
  for(let i=0;i<5;i++)idxs.push(prev.length?(i<2?weak[i%weak.length]:r.pick(prev)):cur);
  Quiz.start({sec:'numbers',title:'Daily numerical drill',questions:fresh().shuffle(numQs(idxs,10)),meta:{l:'mix'},again:'num-drill',againLabel:'New drill',onDone:res=>numDone(res,null)});
}
function numExam(){
  const top=Math.min(NUM.length-1,Math.max(S.num.cur,3)),idxs=[];for(let i=0;i<10;i++)idxs.push(Math.round(i*top/9));
  Quiz.start({sec:'numbers',title:'Timed numerical test',questions:numQs(idxs,10),secs:720,feedback:'end',meta:{l:'exam'},again:'num-exam',againLabel:'New timed test',onDone:res=>numDone(res,null)});
}
VIEWS.numbers=()=>{
  const n=U.num,td=attOn(dkey(),'numbers'),all=S.att.filter(a=>a.s==='numbers');
  if(n.open!=null){const T=NUM[n.open],b=S.num.best[T.id];
    return `<div class="wrap"><button class="btn btn--ghost btn--s" style="align-self:flex-start" data-act="num-open" data-i="">${ic('arrow-left')}All topics</button>
      <div class="stack--s stack"><p class="small muted num">Topic ${n.open+1} of ${NUM.length}</p><h1>${esc(T.t)}</h1><p class="lead">${esc(T.s)}</p></div>
      <div class="card stack"><h3>How to do it</h3><ol class="steps">${T.pts.map(x=>`<li><span>${esc(x)}</span></li>`).join('')}</ol></div>
      ${T.ex.map(x=>`<div class="card card--soft stack--s stack"><p class="small muted">Worked example</p><p style="font-size:18px;font-weight:650">${esc(x[0])}</p><p>${esc(x[1])}</p></div>`).join('')}
      <div class="note">${ic('lightbulb')}<span>${esc(T.tip)}</span></div>
      <div class="cluster"><button class="btn" data-act="num-quiz" data-i="${n.open}">${ic('exam')}Test me: 8 questions</button>${bestChip(b)}</div>
      <p class="small muted">No calculator. Airlines do not publish calculator rules, so practise without one. Use paper if you need it.</p></div>`}
  return `<div class="wrap">${pageHero('numbers',`Numerical`,`The maths airlines test: money, percentages, the 24-hour clock and flight times. Start easy, get harder.`)}
    ${learnSeg()}
    <div class="grid2">
      <button class="tile tile--lime" data-act="num-drill"><span class="tile__ic">${ic('lightning')}</span><span class="tile__t">Daily drill</span><span class="tile__rule"></span><span class="tile__m">10 questions, no clock${td.length?' · today '+pctOf(td)+'%':''}</span></button>
      <button class="tile tile--block" data-act="num-exam"><span class="tile__ic">${ic('timer')}</span><span class="tile__t">Timed test</span><span class="tile__rule"></span><span class="tile__m">10 questions in 12 minutes</span></button>
    </div>
    <div class="sect-h"><h2>Topics, easy to hard</h2><span class="small muted num">${Object.keys(S.num.best).filter(k=>S.num.best[k]>=PASS).length} of ${NUM.length} passed</span></div>
    <div class="card card--pad0 list">${NUM.map((T,i)=>{const b=S.num.best[T.id];
      return `<button class="row${b>=PASS?' done':''}" data-act="num-open" data-i="${i}"><span class="row__ic num" style="font-weight:700">${b>=PASS?ic('check'):i+1}</span>
        <span class="grow"><span class="row__t">${esc(T.t)}</span><span class="row__s" style="display:block">${esc(T.s)}</span></span>
        <span class="row__end">${i===S.num.cur?'<span class="chip chip--lime" style="height:26px;font-size:12.5px">Now</span>':''}${bestChip(b)}${ic('caret-right')}</span></button>`}).join('')}</div>
    <p class="small muted">${all.length?`${all.length} numerical tests taken, ${pctOf(all)}% on average. `:''}Pass a topic with ${PASS}% to move to the next one. You can open any topic at any time.</p>
  </div>`;
};
ACT['num-open']=el=>{const v=el.dataset.i===''?null:+el.dataset.i;swap(()=>{U.num.open=v;render();$('#main').scrollTop=0},v==null?'back':'fwd')};
ACT['num-quiz']=el=>numTopicQuiz(el&&el.dataset.i!=null&&el.dataset.i!==''?+el.dataset.i:Math.max(0,NUM.findIndex(t=>U.quiz&&U.quiz.cfg.meta&&t.id===U.quiz.cfg.meta.l)));
ACT['num-drill']=()=>numDrill();
ACT['num-exam']=()=>numExam();
LEAVE.numbers=()=>{U.num.open=null};
