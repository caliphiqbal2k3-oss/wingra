/* ---------- WINGRA: Cabin English part 2 (service, difficult passengers, medical and emergency) + advanced reading ---------- */
CABIN.push(
{id:'service',t:'Service English',s:'Offering, serving, saying no, special meals and duty-free',ic:'hand-waving',
 when:['This is the English you use most on every flight: during boarding, the meal and drinks service, and duty-free sales.','The pattern is always: greet, offer, listen, confirm, thank. Polite but short, because the trolley has many rows to serve.','Recruiters test it in role-plays, for example serving a passenger whose meal choice has run out.'],
 groups:[
  {h:'Offering and serving',items:[
   ['Would you like chicken or fish this evening?','Offering a choice.','At the meal service. Offer the options clearly instead of asking “What do you want?”'],
   ['Can I get you anything to drink?','Offering drinks.','During the drinks round or when a passenger looks for crew.'],
   ['Here you are. Enjoy your meal.','Handing something over.','Every time you place a tray or cup in front of a passenger.'],
   ['Would you like some more coffee?','Offering a refill.','During a second round with the coffee pot.']]},
  {h:'Saying no and offering an alternative',items:[
   ['I’m afraid the chicken has run out. May I offer you the pasta instead?','Polite no + an alternative.','When a meal choice has finished. Never just say “No chicken.”'],
   ['I’m sorry, we’re not able to serve hot drinks during turbulence, but I’ll bring one as soon as the seat belt sign is off.','A safety reason + a promise.','When a rule stops you from serving. Explain briefly and say when it will be possible.'],
   ['Let me check that for you.','You do not know yet, but you will find out.','When you are not sure: a seat change, an extra blanket, connection information.']]},
  {h:'Special meals and allergies',items:[
   ['Did you pre-order a special meal?','Checking for meals ordered before the flight.','Before the main service, with the special-meal list.'],
   ['Do you have any allergies we should know about?','Asking about allergies.','When a passenger asks what is in the food, or mentions an allergy.'],
   ['This meal contains nuts. I’ll check the other options for you.','Warning about an ingredient.','When a passenger has a nut allergy. Never guess: check the meal labels.']]},
  {h:'Duty-free sales',items:[
   ['Would you like to see our duty-free offers today?','Opening a sale politely.','When the sales trolley comes through the cabin.'],
   ['This perfume is twenty percent cheaper than at the airport.','Giving a reason to buy.','When a passenger is interested. One clear benefit is enough.'],
   ['How would you like to pay: cash or card?','Closing the sale.','When the passenger has chosen. Say the total clearly first.']]}],
 qs:[['The fish has run out. What is the best reply?',['No fish.','I’m afraid the fish has run out. May I offer you the chicken instead?','Fish is finished, sorry.','You should have ordered earlier.'],1,'Polite no + an alternative.'],
  ['Which is the best way to offer drinks?',['What do you want?','Can I get you anything to drink?','Drink?','Tell me your drink.'],1,'A polite offer with “Can I get you…”.'],
  ['A passenger asks if the meal has nuts and you are not sure. What do you say?',['I think it’s fine.','Let me check the label for you.','No, it doesn’t.','Just try it.'],1,'Never guess with allergies: check.'],
  ['Hot drinks cannot be served during turbulence. What do you say?',['No.','It’s the rule.','I’m sorry, we can’t serve hot drinks during turbulence, but I’ll bring one as soon as the seat belt sign is off.','Wait.'],2,'Reason + promise.'],
  ['What does “Let me check that for you” show?',['You will find out and come back','You refuse to help','The answer is no','You are busy'],0,'It shows willingness to help.'],
  ['When do you check pre-ordered special meals?',['Before the main meal service','After landing','During boarding only','Never'],0,'Special meals are served first, so check before the service.'],
  ['How should you close a duty-free sale?',['Say the total, then ask how they would like to pay','Ask them to hurry','Leave the trolley','Ask for a tip'],0,'Say the total clearly, then: “Cash or card?”'],
  ['Which phrase is best when handing over a meal?',['Take it.','Here you are. Enjoy your meal.','There.','Your food.'],1,'Polite and warm.']]},
{id:'difficult',t:'Difficult passengers',s:'Angry, nervous, drunk or refusing to follow rules',ic:'smiley',
 when:['Use this English when a passenger is upset, scared, drunk, rude or refuses to follow a safety rule.','The method: stay calm, listen, show you understand, explain clearly, offer what you can, and set a firm limit if needed. Report serious cases to the senior crew.','Assessment days almost always include a role-play like this. Recruiters watch your calm voice and your words as much as the solution.'],
 groups:[
  {h:'Listen and show you understand',items:[
   ['I completely understand how frustrating this must be.','Showing empathy.','When a passenger is angry about a delay, a lost bag or a cold meal. Say it before you explain.'],
   ['Thank you for telling me. Let me see what I can do.','Taking the complaint seriously.','Right after the passenger explains the problem.'],
   ['I’m sorry this has happened.','Apologising for the situation, without blaming anyone.','At the start of most complaints.']]},
  {h:'Nervous passengers',items:[
   ['It’s completely normal to feel nervous. The bumps are like a car on a rough road.','Reassuring a nervous flyer.','During turbulence, when a passenger is scared.'],
   ['I’ll check on you again in a few minutes.','Promising support.','After reassuring someone. Then really do it.']]},
  {h:'Setting a firm, polite limit',items:[
   ['For your safety, I need you to take your seat now, please.','A firm request with a reason.','When a passenger refuses to sit during turbulence or landing.'],
   ['I’m not able to serve you any more alcohol today, but I can bring you some water or juice.','Refusing alcohol politely.','When a passenger has had too much to drink.'],
   ['If this continues, I will have to inform the captain.','The final warning.','Only after polite requests have failed. Say it calmly, not as a threat.']]},
  {h:'What NOT to say',items:[
   ['Not “Calm down!” → say “I understand. Let’s sort this out together.”','“Calm down” usually makes people angrier.','Any time someone is upset.'],
   ['Not “That’s not my job.” → say “Let me find the right person to help you.”','Never push the passenger away.','When something is outside your role.'],
   ['Not “You’re wrong.” → say “I see your point. Here’s what I can do.”','Avoid arguing.','When a passenger has the facts wrong.']]}],
 qs:[['A passenger is angry about a two-hour delay. What should you say first?',['Calm down.','I completely understand how frustrating this must be.','It’s not our fault.','Everyone is waiting.'],1,'Show empathy first.'],
  ['A passenger refuses to sit during turbulence. What is the best request?',['Sit down now!','For your safety, I need you to take your seat now, please.','Do what you want.','Please, please, sit.'],1,'Firm, polite and with a reason.'],
  ['A nervous flyer grips the seat during bumps. What do you say?',['Don’t be silly.','It’s completely normal to feel nervous. I’ll check on you again in a few minutes.','Nothing.','Turbulence can be dangerous.'],1,'Reassure and promise support.'],
  ['What should you say instead of “Calm down!”?',['Relax!','I understand. Let’s sort this out together.','Stop shouting.','Be quiet.'],1,'Empathy instead of an order.'],
  ['A passenger has had too much alcohol. What do you say?',['No more for you!','I’m not able to serve you any more alcohol today, but I can bring you some water or juice.','You’re drunk.','Buy it in duty-free.'],1,'Refuse politely and offer something else.'],
  ['When should you say “If this continues, I will have to inform the captain”?',['At the start of every conversation','Only after polite requests have failed','Never','When the passenger is nervous'],1,'It is the last step, said calmly.'],
  ['Something is outside your role. What do you say?',['That’s not my job.','Let me find the right person to help you.','Ask someone else.','I don’t know.'],1,'Never push the passenger away.'],
  ['Who do you report a serious incident to?',['The senior cabin crew','Another passenger','Nobody','The airport shop'],0,'Report to the senior crew member.']]},
{id:'medical',t:'Medical and emergency English',s:'Symptoms, asking for a doctor and reporting fast',ic:'warning',
 when:['Use this English when a passenger feels unwell or something serious happens on board.','You must ask simple, clear questions, give calm instructions and report quickly and accurately to the senior crew.','Recruiters ask “What would you do if a passenger collapsed?” They want clear steps: check, get help, report, reassure.'],
 groups:[
  {h:'Asking about symptoms',items:[
   ['Are you feeling all right? Can you tell me what’s wrong?','Starting the check.','When a passenger looks pale, sweaty or unwell.'],
   ['Where does it hurt? When did it start?','Finding out the problem.','For pain: chest, stomach, head.'],
   ['Do you have any medical conditions or take any medication?','Asking about health background.','Before any first aid, especially with chest pain or breathing problems.'],
   ['Are you diabetic? Have you eaten today?','Checking for low blood sugar.','When a passenger is shaky, confused or sweating.']]},
  {h:'Getting help',items:[
   ['Ladies and gentlemen, if there is a doctor or nurse on board, please make yourself known to the cabin crew.','Asking for a medical professional.','The announcement for a serious medical case.'],
   ['Please stay with the passenger and keep talking to them.','Instruction to a colleague or family member.','While you collect the first aid kit or oxygen.']]},
  {h:'Reporting to the senior crew',items:[
   ['Passenger in 23C, about sixty, chest pain for ten minutes, conscious, taking heart medication.','A fast, clear report: seat, who, what, how long, condition.','Your first message to the senior crew. Short and factual.'],
   ['I have given oxygen and the doctor from 14A is with him now.','Reporting what has been done.','Updates every few minutes.']]},
  {h:'Useful medical words',items:[
   ['dizzy / faint','Feeling that you might fall or lose consciousness.','“I feel dizzy.” Lay the passenger down if possible.'],
   ['unconscious','Not awake and not responding.','Check breathing and call for help immediately.'],
   ['allergic reaction','The body reacting badly to food, medicine or insects.','Look for swelling, rash or difficulty breathing.'],
   ['nauseous','Feeling that you are going to vomit.','Offer a sick bag and water.']]}],
 qs:[['A passenger looks pale and sweaty. What do you ask first?',['Why are you like this?','Are you feeling all right? Can you tell me what’s wrong?','Do you want food?','Sit down.'],1,'Start with a gentle, open check.'],
  ['Which is the correct announcement for a doctor?',['Doctor, come here!','If there is a doctor or nurse on board, please make yourself known to the cabin crew.','Anyone medical?','We need help now!'],1,'The standard, calm announcement.'],
  ['What does “dizzy” mean?',['Feeling that you might fall','Very hungry','Very happy','Feeling cold'],0,'Dizzy = feeling unsteady, as if you might fall.'],
  ['Which report is best for the senior crew?',['A man is sick.','Passenger in 23C, about sixty, chest pain for ten minutes, conscious.','Someone needs help somewhere.','Row 23 has a problem.'],1,'Seat, who, what, how long, condition.'],
  ['A passenger is shaky and confused. What might you ask?',['Are you diabetic? Have you eaten today?','Are you tired?','Do you want duty-free?','Are you afraid?'],0,'These can be signs of low blood sugar.'],
  ['What does “unconscious” mean?',['Not awake and not responding','Sleeping well','Angry','Hungry'],0,'Check breathing and call for help immediately.'],
  ['What should you ask before giving first aid for chest pain?',['Do you have any medical conditions or take any medication?','What is your job?','Where are you going?','Do you like the meal?'],0,'Medical background matters.'],
  ['“Nauseous” means…',['Feeling that you are going to vomit','Feeling very cold','Feeling very sleepy','Feeling angry'],0,'Offer a sick bag and water.']]}
);
/* harder reading passages (used when your reading level is Advanced or Expert) */
const ADV_PASSAGES=[
{title:'Why airlines oversell flights',text:'Most airlines sell slightly more tickets than there are seats, a practice known as overbooking. They do this because, on an average flight, a small percentage of passengers do not turn up. If everyone does arrive, the airline first asks for volunteers to take a later flight in exchange for compensation, such as a hotel night or travel vouchers. Only if there are not enough volunteers are passengers denied boarding, usually those who checked in last. Critics argue that the practice is unfair, while airlines claim it keeps ticket prices lower for everyone.',
 qs:[['Why do airlines overbook flights?',['Some passengers do not turn up','To make planes heavier','Because seats are broken','To annoy passengers'],0,'A small percentage of passengers do not turn up.'],
  ['What happens first when every passenger arrives?',['The airline asks for volunteers','The last passengers are removed','The flight is cancelled','The plane waits'],0,'It first asks for volunteers.'],
  ['Who is usually denied boarding?',['Those who checked in last','Business class passengers','Children','Crew members'],0,'Usually those who checked in last.'],
  ['What does “compensation” mean in the text?',['Something given to make up for a problem','A type of ticket','A fine','A seat'],0,'For example a hotel night or vouchers.'],
  ['What is the airlines’ argument?',['It keeps ticket prices lower','It is more exciting','It is required by law','It helps the crew'],0,'They claim it keeps prices lower for everyone.']]},
{title:'Jet lag and the body clock',text:'Jet lag happens when you cross several time zones quickly and your body clock no longer matches the local time. You may feel tired during the day, wide awake at night, and find it hard to concentrate. Flying east is generally harder than flying west, because it is easier for the body to stay up later than to fall asleep earlier. Experienced crew manage it by drinking plenty of water, avoiding heavy meals before sleep, and getting daylight at the right time. Some take short naps, but they keep them under thirty minutes so that they can still sleep at night.',
 qs:[['What causes jet lag?',['Crossing time zones quickly','Eating too much','Long queues','Bad weather'],0,'The body clock no longer matches local time.'],
  ['Why is flying east harder?',['Falling asleep earlier is harder than staying up later','The flights are longer','There is less food','It is colder'],0,'The text explains this directly.'],
  ['Why do crew keep naps under thirty minutes?',['So they can still sleep at night','Because of rules','To save time','Because beds are small'],0,'Short naps protect night sleep.'],
  ['Which is NOT mentioned as a way to manage jet lag?',['Taking sleeping pills','Drinking plenty of water','Getting daylight','Avoiding heavy meals'],0,'Sleeping pills are not mentioned.'],
  ['What does “concentrate” mean?',['Focus your attention','Sleep deeply','Eat quickly','Travel far'],0,'To focus your attention.']]},
{title:'A lesson in teamwork',text:'During a busy flight to Karachi, a new cabin crew member noticed that the galley was running out of hot water just before the second meal service. Instead of trying to solve it alone, she told the senior crew member immediately. Together they reorganised the service: tea and coffee were served first in the forward cabin, while the rear galley heated more water. The service finished only five minutes late, and no passenger complained. In the debrief afterwards, the senior crew member praised her for speaking up early, explaining that small problems become big ones when people stay silent.',
 qs:[['What problem did the new crew member notice?',['The galley was running out of hot water','A passenger was ill','The meals were cold','The trolley was broken'],0,'Running out of hot water.'],
  ['What did she do first?',['Told the senior crew member','Fixed it herself','Ignored it','Told the passengers'],0,'She told the senior crew member immediately.'],
  ['How late was the service?',['Five minutes','Thirty minutes','One hour','It was not late'],0,'Only five minutes late.'],
  ['What is a “debrief”?',['A meeting after a task to discuss how it went','A short flight','A type of meal','A safety check'],0,'The meeting afterwards.'],
  ['What is the main message of the story?',['Speak up early about small problems','Always work alone','Never serve tea','Passengers always complain'],0,'Small problems become big when people stay silent.']]},
{title:'The sterile flight deck',text:'During critical phases of flight, mainly take-off, landing and any time the aircraft is below 10,000 feet, a “sterile flight deck” rule applies. This means that the pilots must not be disturbed with anything that is not essential for safety. Cabin crew therefore avoid calling the flight deck about routine service matters during these phases. However, they must still report anything that could affect safety, such as smoke, a medical emergency or a passenger behaving dangerously. Knowing the difference between what can wait and what cannot is an essential crew skill.',
 qs:[['When does the sterile flight deck rule apply?',['During critical phases such as take-off and landing','During the meal service','Only at night','Before boarding'],0,'Take-off, landing and below 10,000 feet.'],
  ['What does “sterile” mean in this text?',['Free from non-essential interruptions','Very clean','Empty','Cold'],0,'No non-essential disturbance.'],
  ['Which of these should still be reported during take-off?',['Smoke in the cabin','A passenger wants a blanket','The duty-free stock','A meal choice'],0,'Anything that affects safety.'],
  ['Which crew skill does the text call essential?',['Knowing what can wait and what cannot','Serving quickly','Speaking many languages','Selling duty-free'],0,'The last sentence.'],
  ['What does the word “However” introduce?',['An exception to the rule','A new topic','An example of service','A conclusion'],0,'They must still report safety matters.']]},
{title:'Cultural awareness on board',text:'On a single flight, crew may serve passengers from more than twenty countries. Gestures and habits that are polite in one culture can be rude in another. In some cultures, using the left hand to give food is impolite; in others, direct eye contact can feel too strong. Crew are trained to stay neutral: they smile, speak clearly, use both hands or the right hand when serving, and avoid jokes that may not translate. Above all, they observe passengers and adapt, rather than assuming that everyone shares the same customs.',
 qs:[['Why do crew need cultural awareness?',['Passengers come from many countries','It is a new law','To sell more','Because flights are long'],0,'More than twenty countries on one flight.'],
  ['Which hand do crew use when serving?',['Both hands or the right hand','Only the left hand','It does not matter','Neither'],0,'Both hands or the right hand.'],
  ['Why do crew avoid some jokes?',['They may not translate','They are too long','Passengers are tired','They are not allowed to talk'],0,'Jokes may not translate across cultures.'],
  ['What does “adapt” mean here?',['Change your behaviour to suit the situation','Stay exactly the same','Leave the cabin','Speak louder'],0,'They observe and adapt.'],
  ['What is the writer’s main point?',['Observe passengers instead of assuming everyone is the same','All cultures are the same','Never smile','Eye contact is always rude'],0,'The last sentence.']]},
{title:'Why window blinds are opened for landing',text:'Before take-off and landing, cabin crew ask passengers to open their window blinds. Many passengers think this is about the view, but the real reasons are safety. With the blinds open, crew can see outside and spot dangers such as fire or debris in the event of an emergency. It also helps passengers’ eyes adjust to the outside light, so that if an evacuation is needed, they can see more quickly. In addition, rescue teams outside can look into the cabin. A simple request therefore has several important purposes.',
 qs:[['What do many passengers think the reason is?',['The view','Saving energy','Cooling the cabin','Selling duty-free'],0,'Many think it is about the view.'],
  ['How do open blinds help in an emergency?',['Crew can see dangers outside','The plane flies faster','Passengers sleep better','It is quieter'],0,'Crew can spot fire or debris.'],
  ['Why does eye adjustment matter?',['Passengers can see faster during an evacuation','It looks nicer','It saves fuel','It helps reading'],0,'Their eyes are ready for the outside light.'],
  ['Who else benefits from open blinds?',['Rescue teams outside','The pilots only','Airport shops','No one'],0,'Rescue teams can look into the cabin.'],
  ['What does “debris” mean?',['Broken pieces of material','Rain','Passengers','Bags'],0,'Broken pieces, for example from damage.']]}
];
(function(){const base=engDay;engDay=function(day){const d=base(day),lv=S.place&&S.place.levels?S.place.levels.reading:0;
  if(lv>=2&&day%2===1){const A=ADV_PASSAGES[Math.floor(day/2)%ADV_PASSAGES.length],r=R('adv-'+day);d.passage={title:A.title,text:A.text,adv:true,qs:A.qs.map(q=>shuffleQ(gq(q),r))}}
  return d}})();
