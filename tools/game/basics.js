// ============ SALES BASICS: THE FREE NEIGHBORHOOD ============
// A rep with no company gets one street: seven trainings and a boss, the basics of the SLAB door-to-door
// guide (pest control). Each training is Chad presenting a slideshow: he rolls in, the slide builds, he
// says his piece. It is drawn by the page, so there is no video to host. A quiz follows, like any lesson.
// The lessons are plain data (BASICS) so the neighborhood UI can draw them however it likes; today they
// run on the street every company's lessons use. Pro neighborhoods are listed in SLAB_HOODS with no
// lessons yet. Shown to solo reps once plans are visible to them (APP.plan; src/game/boot.ts PLANS_LIVE).

const BASICS_UNIT = 'Sales Basics';
const BASICS = [
  { id:'basics-1', title:'Win by a nose', mins:3,
    slides:[
      { h:'WIN BY A NOSE', icon:'ph-flag-checkered', pts:['The winning horse is only a nose faster', 'It takes home about 10x the prize'], say:'Listen up, rook. The top guy on the board isn’t ten times better than you. He’s a nose better. In everything.' },
      { h:'SMALL EDGE, BIG GAP', icon:'ph-chart-line-up', pts:['3–4% better at each step of the sale', 'Stacked all summer, that’s the top 10%'], say:'A little better opener. A little better close. One more hour. Stack that for four months and it’s not even close.' },
      { h:'MORE DOORS, MORE SALES', icon:'ph-door-open', pts:['About 200 accounts a summer takes every scheduled hour', 'The 500+ guys knock 1–3 hours extra a day'], say:'More doors, more conversations, more sales. That’s it. That’s the secret. You’re welcome.' },
      { h:'ONE EXTRA HOUR', icon:'ph-clock-countdown', pts:['1 extra hour a day = about 100 hours a summer', 'Worth roughly $5,000–7,500'], say:'One hour a day. That’s a used truck by August, bro. One hour less costs you the same truck.' },
      { h:'DON’T WAIT ON THE PORCH', icon:'ph-timer', pts:['Ring, wait 10 sec. Knock 4 times, wait 10 sec.', 'Ring once more as you walk off. That’s it'], say:'Rookies stand there forever. A minute at a hundred doors is an hour and a half gone. Twenty seconds, then walk.' },
      { h:'DO THIS TODAY', icon:'ph-target', pts:['Set a door goal before you start', 'Use the 20-second rule at every door'], say:'Pick a number of doors, write it down, beat it. Tomorrow beat it again. That’s the whole game.' },
    ],
    quiz:[
      { q:'What does "win by a nose" mean for a sales rep?', o:['Top reps are only a little better in each area, and it adds up', 'Top reps are naturally gifted', 'You only need one great skill'], a:0, e:'Small edges in every part of the job compound into a huge gap.' },
      { q:'You knock and nobody comes. What do you do?', o:['Wait a full minute so you don’t miss anyone', 'Ring, wait 10 seconds, knock 4 times, wait 10, ring once more as you leave', 'Walk away right after the first knock'], a:1, e:'The 20-second rule. Waiting a minute at 100 doors burns over an hour and a half.' },
      { q:'About how much is one extra hour a day worth over a summer?', o:['About 20 hours, a few hundred dollars', 'About 100 hours, roughly $5,000–7,500', 'Nothing, the best hours are in the evening'], a:1, e:'One extra hour a day adds about 100 hours. One hour less costs the same.' },
    ] },
  { id:'basics-2', title:'Know your why', mins:21,
    slides:[
      { h:'KNOW YOUR WHY', icon:'ph-compass', pts:['Who are you in 10 years? What does that life look like?', 'When you drift, ask: “Why does staying focused matter right now?”'], say:'Door forty. It’s hot. Nobody’s home. This is where your why does the knocking for you.' },
      { h:'THE THREE LEVELS OF A WHY', icon:'ph-stack', pts:['DEEP: wants. Money, a truck, school', 'DEEPER: fears. Pain you run from', 'DEEPEST: character. Who you become'], say:'Money gets you up in June. Fear gets you through July. Cade Sunderland’s Golden Door summer, his why was “How much pain can I endure?” Deepest one, bro.' },
      { h:'START WITH WHY', icon:'ph-play-circle', video:{ yt:'u4ZoJKF_VuA', mins:18, by:'Simon Sinek, TEDx' }, pts:['People don’t buy what you do', 'They buy why you do it'], say:'Okay, real talk. Watch this whole thing. No skipping, I’ll know. Then we keep going.' },
      { h:'SALES ARE SPIRITUAL', icon:'ph-sparkle', pts:['People feel your energy before they hear a word', 'Expect the yes, on door 1 and door 100'], say:'Don’t laugh, bro. Doubt leaks. Belief leaks too. They feel which one you brought onto the porch.' },
      { h:'GET OUT OF THE CAR', icon:'ph-car-simple', pts:['Sitting in the A/C, “looking for a better area”', 'Gas station runs. That’s avoidance'], say:'The hardest door of the day is the car door. Nobody ever sold a contract from the driver’s seat.' },
      { h:'MARATHON, NOT A SPRINT', icon:'ph-person-simple-run', pts:['Willpower runs out. Habits don’t', 'Make August your best month'], say:'Nobody wins the summer in one day. Build the habits in week one and let them carry you to August.' },
      { h:'TYPE OUT YOUR WHY', icon:'ph-pencil-simple', input:'why', pts:[], say:'Type it out. A real one, not just “money.” I’ll hang it on your wall in Home base so you see it every day.' },
    ],
    quiz:[
      { q:'Which is the deepest level of a why?', o:['Wants: money, a new truck, school paid off', 'Fears: the pain you’re running from', 'Character: who you’re becoming'], a:2, e:'Wants and fears get you going. Character keeps you going: “How much pain can I endure?”' },
      { q:'In “Start with why”, what does Simon Sinek say people buy?', o:['What you do', 'Why you do it', 'The lowest price'], a:1, e:'People don’t buy what you do, they buy why you do it. Customers feel the why behind your pitch.' },
      { q:'After a rough morning you want to drive around and find a “better” area. What is that?', o:['Smart area management', 'Avoidance. Get back on the doors', 'A good time for a break'], a:1, e:'Driving around for a better area is one of the signs of avoidance. There’s no such thing as a bad area.' },
    ] },
  { id:'basics-3', title:'First impressions', mins:3,
    slides:[
      { h:'15 SECONDS', icon:'ph-timer', pts:['That’s your first impression', 'The goal: earn the next 20 seconds'], say:'You get fifteen seconds, rook. They decide if you’re shady before you finish saying your name.' },
      { h:'CREATE YOUR OFFICE', icon:'ph-house-line', pts:['Knock, then step back a few feet', 'Stand at an angle, on the side away from the screen door’s hinges'], say:'Knock and back up. Nobody likes a dude in their doorway. Stand at an angle so you can point at the neighbors.' },
      { h:'CONFIDENCE', icon:'ph-eye', pts:['Stand tall, hands still, about 3 seconds of eye contact on your intro', 'They object? Keep eye contact and smile. Never look down'], say:'Confidence is the whole first impression, bro. Look them in the eye. Three seconds, not ten. Ten is how you get the cops called.' },
      { h:'SMILE AND NOD', icon:'ph-smiley', pts:['Smile like a pro, not like you’re desperate', 'Nod slightly when you ask for a yes'], say:'Smile. Nod when you ask. They nod back and don’t even know why. It’s basically a superpower.' },
      { h:'HAND ON THE KNOB?', icon:'ph-door', pts:['Step back and point: the neighbors, the wasp nest', '“Who is it?” through the door: answer softer, not louder'], say:'Door half shut means they’re in control. Step back, point at stuff. Get them looking at their house, not at you.' },
      { h:'DO THIS TODAY', icon:'ph-target', pts:['Knock, two steps back, angle toward the neighbors', 'Every door, until you don’t have to think about it'], say:'Do it at every door today. By tonight your feet will do it on their own.' },
    ],
    quiz:[
      { q:'After you knock, where do you stand?', o:['Right at the door so they can hear you', 'A few feet back, at an angle, on the side away from the screen door’s hinges', 'At the bottom of the driveway'], a:1, e:'Step back and stand at an angle. It’s inviting, and you can point to the neighbors and the house.' },
      { q:'Someone says “Who is it?” through a closed door. What do you do?', o:['Say your name and company a little softer', 'Say it louder so they can hear', 'Leave a flyer and go'], a:0, e:'Answer softly. People open the door to hear you.' },
      { q:'She opens the door halfway and keeps her hand on the knob. Your move?', o:['Step closer so she can’t shut it', 'Step back and point out the neighbors you’re treating or pests you saw on the way up', 'Talk faster'], a:1, e:'She’s keeping control. Get her looking at her house and her neighbors, and she’ll come out from behind the door.' },
    ] },
  { id:'basics-4', title:'How you sound', mins:11,
    slides:[
      { h:'SAME WORDS, DIFFERENT RESULT', icon:'ph-waveform', pts:['Same script, different tone, different result', 'It’s not just what you say. It’s how you say it'], say:'Give me Jerry Seinfeld’s jokes and I’m still not funny, bro. Same words. It’s how he says them.' },
      { h:'WATCH: HORMOZI ON TONE', icon:'ph-play-circle', video:{ url:'https://www.youtube.com/watch?v=OmDv6-651SM', mins:8, by:'Alex Hormozi' }, pts:['“My simple voice tweak that exploded our revenue”'], say:'This guy runs companies doing $85 million a year. Watch the whole thing. I’ll be right here. Probably.' },
      { h:'EMPHASIS CHANGES MEANING', icon:'ph-megaphone', pts:['“I can take care of you TOMORROW.”', '“I can take care of YOU tomorrow.”'], say:'Same words, different meaning. Hit the word you want them to walk away with.' },
      { h:'IMPORTANT? GO LOWER AND SLOWER', icon:'ph-speaker-low', pts:['Drop your voice and slow down on what matters', 'Fast and up only when you want excitement'], say:'Loud and fast sounds like a salesman. Low and slow sounds like this is important. Because it is.' },
      { h:'SAY THIS, NOT THAT', icon:'ph-swap', pts:['“Take care of”, not “sign you up”', '“Products” and “treat”, not “chemicals” and “spray”'], say:'Words matter, king. Nobody wants chemicals sprayed. Everybody wants their home taken care of.' },
      { h:'BE ASSUMPTIVE', icon:'ph-check-circle', pts:['After each key point: “Does that make sense?” and nod', 'Don’t go quiet. Roll into “What was your first name?”'], say:'Don’t finish your pitch and stare at them. Silence is a yes-or-no question. Keep it moving and grab their name.' },
      { h:'A SALE IS A TRANSFER OF BELIEF', icon:'ph-seal-check', pts:['You can’t give belief you don’t have', 'Know you’re their best shot, and mean well'], say:'People believe how you say it, not what you say. If you don’t believe in it, they can feel it.' },
      { h:'DO THIS TODAY', icon:'ph-target', pts:['Record your pitches. Find the door where you were hot', 'Replay it. Copy your own tone and pauses'], say:'When you’re on a heater, that’s your game tape. Great reps don’t go cold. They replay the heater.' },
    ],
    quiz:[
      { q:'The top rep’s script works for him but not for you. What’s the most likely reason?', o:['The script only works in his area', 'Same words, said a different way: tone, pauses and emphasis', 'You need a longer script'], a:1, e:'Hormozi: if the words are right and it’s not closing, they’re being said the wrong way.' },
      { q:'You’re making your most important point. How should you sound?', o:['Louder and faster so they get excited', 'Lower and slower so they know it matters', 'The same as the rest of the pitch'], a:1, e:'Drop your voice and slow down on what matters. Talking fast sounds nervous.' },
      { q:'Hormozi says a sale is a transfer of...', o:['Money', 'Information', 'Belief'], a:2, e:'If you don’t believe in it, you can’t transfer it. People feel it in how you say it.' },
    ] },
  { id:'basics-5', title:'Before you knock, and the opener', mins:3,
    slides:[
      { h:'THE SIX STEPS', icon:'ph-list-numbers', pts:['Engage · Bandwagon · Golden question', 'Build value · Close · Resolve concerns'], say:'Every sale needs these ingredients. It’s like baking a cake: some guys are chocolate, others are vanilla, but everybody needs the sugar, baby.' },
      { h:'BEFORE YOU KNOCK', icon:'ph-magnifying-glass', pts:['Look for ants, webs and wasp nests on the walk up', 'Use what you see in your intro'], say:'Scout the house on the way up. Ant hill by the driveway? That’s your opener, bro. Free material.' },
      { h:'ENGAGE', icon:'ph-hand-waving', pts:['“Hey, you’re the homeowner, right?”', '“I’m ___ with ___. Did any of your neighbors tell you what’s going on?”'], say:'First ten seconds make or break it. Be a real person. Say who you are and get them talking.' },
      { h:'WHY YOU’RE KNOCKING', icon:'ph-megaphone', pts:['“The reason I’m knocking on your door...”', 'You’re the messenger, not the salesman'], say:'Respect their time. Tell them why you’re on their porch before they have to ask.' },
      { h:'NAME DROP. REAL NAMES ONLY', icon:'ph-users-three', pts:['Someone you just sold, then a current customer', 'Never invent a neighbor'], say:'“I was just over at the Johnsons’.” Only if you were. Fake a neighbor and you deserve the door slam.' },
      { h:'DO THIS TODAY', icon:'ph-target', pts:['Find one pest sign on every walk up', 'Open with it: “Saw the wasp nest by your garage...”'], say:'One thing per house. A web, an ant hill, a nest. Point at it in your first ten seconds.' },
    ],
    quiz:[
      { q:'What should you do on the walk up to the door?', o:['Check your phone', 'Look for signs of pests you can use in your intro', 'Rehearse the price'], a:1, e:'Ants on the walkway, webs, wasp nests in the eaves: use what you see to open.' },
      { q:'Which opener matches the guide?', o:['“Do you have a minute to talk?”', '“Hey, you’re the homeowner, right? I’m ___ with ___.”', '“Are you interested in pest control?”'], a:1, e:'Confirm the homeowner, say who you are, then why you’re there. Never ask closed questions that give an easy no.' },
      { q:'You haven’t sold anyone on this street yet. Can you say “the Johnsons next door just signed up”?', o:['Yes, it builds trust', 'No. Only name real customers or people you really talked to', 'Yes, if you don’t say their first name'], a:1, e:'Never invent a neighbor or imply someone is a customer when they aren’t.' },
    ] },
  { id:'basics-6', title:'Bandwagon and the golden question', mins:3,
    slides:[
      { h:'BANDWAGON', icon:'ph-users-four', pts:['People trust what their street is doing', '“The reason the Johnsons went with us is...”'], say:'Nobody wants to be first. Everybody wants to be next. Tell them who’s already in.' },
      { h:'KEEP IT HONEST', icon:'ph-seal-check', pts:['Never give false information to get a sale', 'Real neighbors, real reasons'], say:'Real ones only. One lie on a street and the whole street knows by dinner.' },
      { h:'THE GOLDEN QUESTION', icon:'ph-currency-circle-dollar', pts:['“How much is it?”', 'It means they’re interested'], say:'When they ask the price, that’s not an objection, rook. That’s the door opening.' },
      { h:'DON’T BLURT THE NUMBER', icon:'ph-hand-palm', pts:['Answer with a question first', '“Good question. Have you had pest control before?”'], say:'Say a number now and that’s all they hear. Ask if they’ve had pest control before. Then explain how it works.' },
      { h:'THEN THE PRICE', icon:'ph-tag', pts:['Explain the service: once a season, four times a year', 'Then the price, with today’s reason to act'], say:'Value first. Price second. Flip the order and you’re just a guy saying numbers on a porch.' },
      { h:'DO THIS TODAY', icon:'ph-target', pts:['“How much?” → “Good question. Had pest control before?”', '“We come once a season, four times a year. Make sense?”'], say:'Say it out loud ten times in the car before your first door. Then it comes out on its own.' },
    ],
    quiz:[
      { q:'What is the bandwagon step?', o:['Offering a group discount', 'Building trust by showing that their neighbors use you', 'Riding with your team to the area'], a:1, e:'People trust what their street is already doing. Use real neighbors.' },
      { q:'The customer asks “How much is it?” What does that tell you?', o:['They’re about to say no', 'They’re interested', 'You talked too long'], a:1, e:'It’s the golden question. It shows interest and gives you the chance to build value.' },
      { q:'“How much is it?” What do you say first?', o:['The monthly price', '“I’ll get to that later.”', '“Good question. Have you had pest control before?”'], a:2, e:'Don’t blurt a number. Explain how the service works so they hear value before price.' },
    ] },
  { id:'basics-7', title:'Build value and ask for the sale', mins:3,
    slides:[
      { h:'FEATURES AND BENEFITS', icon:'ph-gift', pts:['Say what you’ll do, then why it matters', '“What this means to you is...”'], say:'“We sweep the eaves” means nothing. “No more wasps by your front door” means something.' },
      { h:'PICK THREE, SAY “I”', icon:'ph-number-circle-three', pts:['The three features that matter for this house', '“I need to treat around the base of the house...”'], say:'Three things. Not twelve. And say I, not “the tech.” They’re buying you, bro.' },
      { h:'ASK FOR THE SALE', icon:'ph-handshake', pts:['Give a choice of two times', '“Would 4 to 6 or 5 to 7 work better?”'], say:'Don’t ask “so what do you think?” You’ll get “let me think about it.” Give them two times and let them pick.' },
      { h:'CLOSE ON BUYING SIGNS', icon:'ph-traffic-signal', pts:['“How long does it take?” Hand off the door. Nodding', 'Showing you their bugs. Close right then'], say:'Green light? Go. Don’t finish your speech. The second they show you the ants in the kitchen, you ask.' },
      { h:'EVERYONE IS A NO AT FIRST', icon:'ph-repeat', pts:['The best reps close on the first try about 30% of the time', 'Most sales take four or five closes'], say:'First ask is almost always a no. That’s normal. Stay cool, add value, ask again.' },
      { h:'DO THIS TODAY', icon:'ph-target', pts:['Ask a yes-or-yes question at every door:', '“Seeing the wasps more in the front or the back?”'], say:'They have to think about where the bugs are instead of saying no.' },
      { h:'THAT’S ALL I GOT', icon:'ph-hand-waving', pts:['That was the basics, not the playbook', 'The real training lives in SLAB Pro'], say:'Real talk, rook. That’s all I got. I’m no expert, I just know a thing or two. The guys who actually crush it? They’re in Pro.' },
    ],
    quiz:[
      { q:'Which line sells a benefit instead of a feature?', o:['“We sweep the eaves.”', '“We use a backpack sprayer.”', '“We knock down the nests, so wasps stop building by your front door.”'], a:2, e:'Say what you’ll do, then what it means to them.' },
      { q:'Halfway through your pitch she asks, “How long does it take?” What do you do?', o:['Finish your whole pitch first', 'Treat it as a buying sign and close: “It’s quick. Would 2 or 5 work better tomorrow?”', 'Tell her to think it over'], a:1, e:'Close on buying signs, wherever you are in the pitch.' },
      { q:'You ask for the sale and they say no. What does that usually mean?', o:['Move on to the next door', 'They need more value. Add a reason and ask again', 'Lower the price right away'], a:1, e:'Most sales take four or five closes. Everyone is a no at first.' },
    ] },
];

const BASICS_BOSS = { name:'Dana the Homeowner', look:{ skin:1, hair:'bob', hairColor:2, face:'none', top:'cardigan', hat:'none', pants:'jeans', shoes:'slippers', extra:'none' },
  intro:'Dana opens the door halfway, phone in hand. This is the whole door, start to finish.',
  rounds:[
    { say:'Hi. Can I help you?', o:[
      { t:'Hey, you’re the homeowner, right? I’m with SLAB Pest. Did any of your neighbors tell you what’s going on out here?', tier:'best' },
      { t:'Hi! Do you have a minute to talk about pest control?', tier:'ok' },
      { t:'Hi, are you interested in pest control?', tier:'bad' } ],
      tip:'Engage: confirm the homeowner, say who you are, and get them talking. Closed questions hand them an easy no.' },
    { say:'No, nobody said anything. We’re not really seeing bugs.', o:[
      { t:'Sure, most people aren’t seeing much inside right now. It’s mainly outside. I just set up the Parkers two doors down. Let me show you what I noticed by your walkway.', tier:'best' },
      { t:'Well, bugs are everywhere this time of year.', tier:'ok' },
      { t:'Trust me, you have bugs.', tier:'bad' } ],
      tip:'Agree, name a real neighbor, and move. The bandwagon does the convincing for you.' },
    { say:'Okay... so how much is it?', o:[
      { t:'Good question. Have you had pest control before? Do you know how it works?', tier:'best' },
      { t:'It depends on the size of the house.', tier:'ok' },
      { t:'It’s $149 to start and $45 a month.', tier:'bad' } ],
      tip:'The golden question means she’s interested. Answer with a question and explain the service before the number.' },
    { say:'No, we’ve never had it. What do you actually do?', o:[
      { t:'I need to treat the foundation all the way around and knock down the nests in your eaves. What this means to you is the ants and wasps stay outside where they belong. Make sense?', tier:'best' },
      { t:'We sweep the eaves, spray the perimeter, granulate the yard, treat inside, the garage, the attic...', tier:'ok' },
      { t:'We spray chemicals around the house to kill everything.', tier:'bad' } ],
      tip:'Pick the features that matter for her house, say “I”, and finish with what it means to her.' },
    { say:'Hmm. I should probably talk to my husband first.', o:[
      { t:'Totally get it, my family’s the same way. He wants those ants gone too, right? Since I’m already here, would you mind giving him a quick call so we can get you done with the Parkers?', tier:'best' },
      { t:'No problem. What time is he home? I’ll swing back right before dark and answer his questions.', tier:'ok' },
      { t:'No worries, I’ll put you on the schedule and you can tell him tonight.', tier:'bad' } ],
      tip:'Most one-spouse sign-ups cancel when the other spouse finds out. Get him on the phone now, or come back before dark. The spouse is a whole street in Pro.' },
  ] };

// The neighborhoods, for whoever draws them (see the hand-off note). Lessons are filled in as they are written.
window.SLAB_HOODS = [
  { id:'basics', name:BASICS_UNIT, theme:'suburb', plan:'free', industry:'pest', soon:false, lessons:BASICS.map(l => ({ id:l.id, title:l.title, mins:l.mins })), boss:{ id:'basics-boss', name:BASICS_BOSS.name } },
  ...[['mindset', 'Mindset'], ['body-language', 'Body language'], ['tone', 'Tone and delivery'], ['area', 'Working your area'], ['objections-price', 'Objections: price'], ['objections-spouse', 'Objections: the spouse'], ['objections-competitor', 'Objections: already have a company'], ['objections-diy', 'Objections: I do it myself'], ['smokescreens', 'Smokescreens'], ['switchovers', 'Switchovers'], ['closing', 'Closing and keeping the sale'], ['pest-school', 'Pest control school'], ['top-pitches', 'Top rep pitches']]
    .map(([id, name]) => ({ id, name, theme:null, plan:'pro', industry:'pest', soon:true, lessons:[], boss:null })),
];

function basicsOn(){ return !!(APP && APP.me.solo && PLAN); }
// the Pro trainings (prohoods.js) play in the same player
const basicsById = (id) => BASICS.find(l => l.id === id) || (window.PRO_LESSON_BY_ID ? window.PRO_LESSON_BY_ID(id) : null);

// ---- the training: Chad and his slideshow ----
document.head.insertAdjacentHTML('beforeend', `<style>
  /* the slide icons: the page embeds only icons it uses elsewhere, so these ride along (Phosphor, fill) */
  .ct-ico.ph-car-simple{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yNDAsMTA0SDIyOS4yTDIwMS40Miw0MS41QTE2LDE2LDAsMCwwLDE4Ni44LDMySDY5LjJhMTYsMTYsMCwwLDAtMTQuNjIsOS41TDI2LjgsMTA0SDE2YTgsOCwwLDAsMCwwLDE2aDh2ODBhMTYsMTYsMCwwLDAsMTYsMTZINjRhMTYsMTYsMCwwLDAsMTYtMTZ2LThoOTZ2OGExNiwxNiwwLDAsMCwxNiwxNmgyNGExNiwxNiwwLDAsMCwxNi0xNlYxMjBoOGE4LDgsMCwwLDAsMC0xNlpNNDQuMzEsMTA0LDY5LjIsNDhIMTg2LjhsMjQuODksNTZaIi8+PC9zdmc+");}
  .ct-ico.ph-chart-line-up{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMTYsNDBINDBBMTYsMTYsMCwwLDAsMjQsNTZWMjAwYTE2LDE2LDAsMCwwLDE2LDE2SDIxNmExNiwxNiwwLDAsMCwxNi0xNlY1NkExNiwxNiwwLDAsMCwyMTYsNDBaTTIwMCwxOTJINTZhOCw4LDAsMCwxLTgtOFY3MmE4LDgsMCwwLDEsMTYsMHY3Ni42OWwzNC4zNC0zNC4zNWE4LDgsMCwwLDEsMTEuMzIsMEwxMjgsMTMyLjY5LDE3Mi42OSw4OEgxNDRhOCw4LDAsMCwxLDAtMTZoNDhhOCw4LDAsMCwxLDgsOHY0OGE4LDgsMCwwLDEtMTYsMFY5OS4zMWwtNTAuMzQsNTAuMzVhOCw4LDAsMCwxLTExLjMyLDBMMTA0LDEzMS4zMWwtNDAsNDBWMTc2SDIwMGE4LDgsMCwwLDEsMCwxNloiLz48L3N2Zz4=");}
  .ct-ico.ph-check-circle{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMjgsMjRBMTA0LDEwNCwwLDEsMCwyMzIsMTI4LDEwNC4xMSwxMDQuMTEsMCwwLDAsMTI4LDI0Wm00NS42Niw4NS42Ni01Niw1NmE4LDgsMCwwLDEtMTEuMzIsMGwtMjQtMjRhOCw4LDAsMCwxLDExLjMyLTExLjMyTDExMiwxNDguNjlsNTAuMzQtNTAuMzVhOCw4LDAsMCwxLDExLjMyLDExLjMyWiIvPjwvc3ZnPg==");}
  .ct-ico.ph-clock-countdown{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMDgsOTZhMTIsMTIsMCwxLDEsMTIsMTJBMTIsMTIsMCwwLDEsMjA4LDk2Wk0xOTYsNzJhMTIsMTIsMCwxLDAtMTItMTJBMTIsMTIsMCwwLDAsMTk2LDcyWm0yOC42Niw1NmE4LDgsMCwwLDAtOC42Myw3LjMxQTg4LjEyLDg4LjEyLDAsMSwxLDEyMC42Niw0MCw4LDgsMCwwLDAsMTE5LjM0LDI0LDEwNC4xMiwxMDQuMTIsMCwxLDAsMjMyLDEzNi42Niw4LDgsMCwwLDAsMjI0LjY2LDEyOFpNMTI4LDU2YTcyLDcyLDAsMSwxLTcyLDcyQTcyLjA4LDcyLjA4LDAsMCwxLDEyOCw1NlptLTgsNzJhOCw4LDAsMCwwLDgsOGg0OGE4LDgsMCwwLDAsMC0xNkgxMzZWODBhOCw4LDAsMCwwLTE2LDBabTQwLTgwYTEyLDEyLDAsMSwwLTEyLTEyQTEyLDEyLDAsMCwwLDE2MCw0OFoiLz48L3N2Zz4=");}
  .ct-ico.ph-compass{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMjgsMjRBMTA0LDEwNCwwLDEsMCwyMzIsMTI4LDEwNC4xMSwxMDQuMTEsMCwwLDAsMTI4LDI0Wm01MS41OCw1Ny43OS0zMiw2NGE0LjA4LDQuMDgsMCwwLDEtMS43OSwxLjc5bC02NCwzMmE0LDQsMCwwLDEtNS4zNy01LjM3bDMyLTY0YTQuMDgsNC4wOCwwLDAsMSwxLjc5LTEuNzlsNjQtMzJBNCw0LDAsMCwxLDE3OS41OCw4MS43OVoiLz48L3N2Zz4=");}
  .ct-ico.ph-currency-circle-dollar{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMjgsMjRBMTA0LDEwNCwwLDEsMCwyMzIsMTI4LDEwNC4xMSwxMDQuMTEsMCwwLDAsMTI4LDI0Wm0xMiwxNTJoLTR2OGE4LDgsMCwwLDEtMTYsMHYtOEgxMDRhOCw4LDAsMCwxLDAtMTZoMzZhMTIsMTIsMCwwLDAsMC0yNEgxMTZhMjgsMjgsMCwwLDEsMC01Nmg0VjcyYTgsOCwwLDAsMSwxNiwwdjhoMTZhOCw4LDAsMCwxLDAsMTZIMTE2YTEyLDEyLDAsMCwwLDAsMjRoMjRhMjgsMjgsMCwwLDEsMCw1NloiLz48L3N2Zz4=");}
  .ct-ico.ph-door{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMzIsMjE2SDIwOFY0MGExNiwxNiwwLDAsMC0xNi0xNkg2NEExNiwxNiwwLDAsMCw0OCw0MFYyMTZIMjRhOCw4LDAsMCwwLDAsMTZIMjMyYTgsOCwwLDAsMCwwLTE2Wm0tNjgtNzJhMTIsMTIsMCwxLDEsMTItMTJBMTIsMTIsMCwwLDEsMTY0LDE0NFoiLz48L3N2Zz4=");}
  .ct-ico.ph-door-open{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMzIsMjE2SDIwOFY0MGExNiwxNiwwLDAsMC0xNi0xNkg2NEExNiwxNiwwLDAsMCw0OCw0MFYyMTZIMjRhOCw4LDAsMCwwLDAsMTZIMjMyYTgsOCwwLDAsMCwwLTE2Wm0tNjQsMEg2NFY0MEgxNjhabS00MC04NGExMiwxMiwwLDEsMSwxMiwxMkExMiwxMiwwLDAsMSwxMjgsMTMyWiIvPjwvc3ZnPg==");}
  .ct-ico.ph-eye{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yNDcuMzEsMTI0Ljc2Yy0uMzUtLjc5LTguODItMTkuNTgtMjcuNjUtMzguNDFDMTk0LjU3LDYxLjI2LDE2Mi44OCw0OCwxMjgsNDhTNjEuNDMsNjEuMjYsMzYuMzQsODYuMzVDMTcuNTEsMTA1LjE4LDksMTI0LDguNjksMTI0Ljc2YTgsOCwwLDAsMCwwLDYuNWMuMzUuNzksOC44MiwxOS41NywyNy42NSwzOC40QzYxLjQzLDE5NC43NCw5My4xMiwyMDgsMTI4LDIwOHM2Ni41Ny0xMy4yNiw5MS42Ni0zOC4zNGMxOC44My0xOC44MywyNy4zLTM3LjYxLDI3LjY1LTM4LjRBOCw4LDAsMCwwLDI0Ny4zMSwxMjQuNzZaTTEyOCwxNjhhNDAsNDAsMCwxLDEsNDAtNDBBNDAsNDAsMCwwLDEsMTI4LDE2OFoiLz48L3N2Zz4=");}
  .ct-ico.ph-flag-checkered{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMjcuMzIsNDguNzVBOCw4LDAsMCwwLDIxOC43Niw1MGMtMjgsMjQuMjItNTEuNzIsMTIuNDgtNzkuMjEtMS4xM0MxMTEuMDcsMzQuNzYsNzguNzgsMTguNzksNDIuNzYsNTBoMEE4LDgsMCwwLDAsNDAsNTZWMjI0YTgsOCwwLDAsMCwxNiwwVjE3OS43N2MyNi43OS0yMS4xNiw0OS44Ny05Ljc1LDc2LjQ1LDMuNDEsMTYuNCw4LjExLDM0LjA2LDE2Ljg1LDUzLDE2Ljg1LDEzLjkzLDAsMjguNTQtNC43NSw0My44Mi0xOGE4LDgsMCwwLDAsMi43Ni02VjU2QTgsOCwwLDAsMCwyMjcuMzIsNDguNzVaTTU2LDE2MC40NFYxMDkuODhjMTYuODUtMTEuMjgsMzIuNjQtMTEuNTksNDgtNy4zNHY1MS43NEM4OC44NywxNTAuNDcsNzIuODcsMTUwLjcxLDU2LDE2MC40NFpNMTA0LDUwLjg3YzkuMjUsMi44MywxOC42MSw3LjQ1LDI4LjQ1LDEyLjMyLDExLjI2LDUuNTcsMjMuMTEsMTEuNDMsMzUuNTUsMTQuNTZ2NTEuNzRjMTUuMzUsNC4yNSwzMS4xNCwzLjk0LDQ4LTcuMzV2NTAuMTFjLTE2Ljg3LDEzLjMyLTMyLjI3LDEzLjcyLTQ4LDguOTFWMTI5LjQ5Yy0yMS42Mi02LTQyLjM4LTIxLTY0LTI2Ljk1WiIvPjwvc3ZnPg==");}
  .ct-ico.ph-gift{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMTYsNzJIMTgwLjkyYy4zOS0uMzMuNzktLjY1LDEuMTctMUEyOS41MywyOS41MywwLDAsMCwxOTIsNDkuNTcsMzIuNjIsMzIuNjIsMCwwLDAsMTU4LjQ0LDE2LDI5LjUzLDI5LjUzLDAsMCwwLDEzNywyNS45MWE1NC45NCw1NC45NCwwLDAsMC05LDE0LjQ4LDU0Ljk0LDU0Ljk0LDAsMCwwLTktMTQuNDhBMjkuNTMsMjkuNTMsMCwwLDAsOTcuNTYsMTYsMzIuNjIsMzIuNjIsMCwwLDAsNjQsNDkuNTcsMjkuNTMsMjkuNTMsMCwwLDAsNzMuOTEsNzFjLjM4LjMzLjc4LjY1LDEuMTcsMUg0MEExNiwxNiwwLDAsMCwyNCw4OHYzMmExNiwxNiwwLDAsMCwxNiwxNnY2NGExNiwxNiwwLDAsMCwxNiwxNmg2MGE0LDQsMCwwLDAsNC00VjEyMEg0MFY4OGg4MHYzMmgxNlY4OGg4MHYzMkgxMzZ2OTJhNCw0LDAsMCwwLDQsNGg2MGExNiwxNiwwLDAsMCwxNi0xNlYxMzZhMTYsMTYsMCwwLDAsMTYtMTZWODhBMTYsMTYsMCwwLDAsMjE2LDcyWk04NC41MSw1OWExMy42OSwxMy42OSwwLDAsMS00LjUtMTBBMTYuNjIsMTYuNjIsMCwwLDEsOTYuNTksMzJoLjQ5YTEzLjY5LDEzLjY5LDAsMCwxLDEwLDQuNWM4LjM5LDkuNDgsMTEuMzUsMjUuMiwxMi4zOSwzNC45MkMxMDkuNzEsNzAuMzksOTQsNjcuNDMsODQuNTEsNTlabTg3LDBjLTkuNDksOC40LTI1LjI0LDExLjM2LTM1LDEyLjRDMTM3LjcsNjAuODksMTQxLDQ1LjUsMTQ5LDM2LjUxYTEzLjY5LDEzLjY5LDAsMCwxLDEwLTQuNWguNDlBMTYuNjIsMTYuNjIsMCwwLDEsMTc2LDQ5LjA4LDEzLjY5LDEzLjY5LDAsMCwxLDE3MS40OSw1OVoiLz48L3N2Zz4=");}
  .ct-ico.ph-hand-palm{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMTYsMTA0djQ4YTg4LDg4LDAsMCwxLTE3NiwwVjY0YTE2LDE2LDAsMCwxLDMyLDB2NTZhOCw4LDAsMCwwLDE2LDBWMzJhMTYsMTYsMCwwLDEsMzIsMHY4MGE4LDgsMCwwLDAsMTYsMFY0OGExNiwxNiwwLDAsMSwzMiwwdjgwLjY3QTQ4LjA4LDQ4LjA4LDAsMCwwLDEyOCwxNzZhOCw4LDAsMCwwLDE2LDAsMzIsMzIsMCwwLDEsMzItMzIsOCw4LDAsMCwwLDgtOFYxMDRhMTYsMTYsMCwwLDEsMzIsMFoiLz48L3N2Zz4=");}
  .ct-ico.ph-hand-waving{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMTkuMzEsOTguNDZBODgsODgsMCwxLDEsNjcuMDgsMTg2Ljc3aDBMMjYuMTUsMTE1Ljg4YTE2LDE2LDAsMCwxLDI3LjY5LTE2TDcyLjQsMTMyYTgsOCwwLDAsMCwxMy44Ni04TDQ3LDU2QTE2LDE2LDAsMCwxLDc0LjY5LDQwTDExNCwxMDhhOCw4LDAsMSwwLDEzLjg1LThsLTMwLTUyYTE2LDE2LDAsMCwxLDI3LjcxLTE2TDE2NiwxMDIuMTJBNDguMjUsNDguMjUsMCwwLDAsMTUyLDEzNmE0Ny41OSw0Ny41OSwwLDAsMCw5LjYsMjguOCw4LDgsMCwxLDAsMTIuNzktOS42MUEzMiwzMiwwLDAsMSwxODEsMTEwLjI2YTgsOCwwLDAsMCwyLjE3LTEwLjQzTDE3MS43MSw4MGExNiwxNiwwLDAsMSwyNy43MS0xNmwxOS44OSwzNC40NlptLTI5LjM3LTU3QTQzLjc0LDQzLjc0LDAsMCwxLDIxNi43NCw2MmwuMzMuNTdhOCw4LDAsMCwwLDEzLjg2LThMMjMwLjYsNTRhNTkuNjQsNTkuNjQsMCwwLDAtMzYuNTQtMjgsOCw4LDAsMCwwLTQuMTIsMTUuNDZaTTc5LjU4LDIyNS43MkExMDMuNTgsMTAzLjU4LDAsMCwxLDUzLjkzLDE5NmE4LDgsMCwwLDAtMTMuODYsOCwxMTkuNTYsMTE5LjU2LDAsMCwwLDI5LjYsMzQuMjgsOCw4LDAsMCwwLDkuOTEtMTIuNTZaIi8+PC9zdmc+");}
  .ct-ico.ph-handshake{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yNTQuMywxMDcuOTEsMjI4Ljc4LDU2Ljg1YTE2LDE2LDAsMCwwLTIxLjQ3LTcuMTVMMTgyLjQ0LDYyLjEzLDEzMC4wNSw0OC4yN2E4LjE0LDguMTQsMCwwLDAtNC4xLDBMNzMuNTYsNjIuMTMsNDguNjksNDkuN2ExNiwxNiwwLDAsMC0yMS40Nyw3LjE1TDEuNywxMDcuOWExNiwxNiwwLDAsMCw3LjE1LDIxLjQ3bDI3LDEzLjUxLDU1LjQ5LDM5LjYzYTguMDYsOC4wNiwwLDAsMCwyLjcxLDEuMjVsNjQsMTZhOCw4LDAsMCwwLDcuNi0yLjFsNDAtNDAsMTUuMDgtMTUuMDgsMjYuNDItMTMuMjFhMTYsMTYsMCwwLDAsNy4xNS0yMS40NlptLTU0Ljg5LDMzLjM3TDE2NSwxMTMuNzJhOCw4LDAsMCwwLTEwLjY4LjYxQzEzNi41MSwxMzIuMjcsMTE2LjY2LDEzMCwxMDQsMTIyTDE0Ny4yNCw4MGgzMS44MWwyNy4yMSw1NC40MVptLTQxLjg3LDQxLjg2TDk5LjQyLDE2OC42MWwtNDkuMi0zNS4xNCwyOC01NkwxMjgsNjQuMjhsOS44LDIuNTktNDUsNDMuNjgtLjA4LjA5YTE2LDE2LDAsMCwwLDIuNzIsMjQuODFjMjAuNTYsMTMuMTMsNDUuMzcsMTEsNjQuOTEtNUwxODgsMTUyLjY2Wm0tMjUuNzIsMzQuOGE4LDgsMCwwLDEtNy43NSw2LjA2LDguMTMsOC4xMywwLDAsMS0xLjk1LS4yNEw4MC40MSwyMTMuMzNhNy44OSw3Ljg5LDAsMCwxLTIuNzEtMS4yNUw1MS4zNSwxOTMuMjZhOCw4LDAsMCwxLDkuMy0xM2wyNS4xMSwxNy45NEwxMjYsMjA4LjI0QTgsOCwwLDAsMSwxMzEuODIsMjE3Ljk0WiIvPjwvc3ZnPg==");}
  .ct-ico.ph-house-line{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yNDAsMjA4SDIyNFYxMzZsMi4zNCwyLjM0QTgsOCwwLDAsMCwyMzcuNjYsMTI3TDEzOS4zMSwyOC42OGExNiwxNiwwLDAsMC0yMi42MiwwTDE4LjM0LDEyN2E4LDgsMCwwLDAsMTEuMzIsMTEuMzFMMzIsMTM2djcySDE2YTgsOCwwLDAsMCwwLDE2SDI0MGE4LDgsMCwwLDAsMC0xNlptLTg4LDBIMTA0VjE2MGE0LDQsMCwwLDEsNC00aDQwYTQsNCwwLDAsMSw0LDRaIi8+PC9zdmc+");}
  .ct-ico.ph-list-numbers{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMDgsMzJINDhBMTYsMTYsMCwwLDAsMzIsNDhWMjA4YTE2LDE2LDAsMCwwLDE2LDE2SDIwOGExNiwxNiwwLDAsMCwxNi0xNlY0OEExNiwxNiwwLDAsMCwyMDgsMzJaTTU2Ljg0LDc1LjU4YTgsOCwwLDAsMSwzLjU4LTEwLjc0bDE2LThBOCw4LDAsMCwxLDg4LDY0djQ4YTgsOCwwLDAsMS0xNiwwVjc2Ljk0bC00LjQyLDIuMjJBOCw4LDAsMCwxLDU2Ljg0LDc1LjU4Wk05MiwxODBhOCw4LDAsMCwxLDAsMTZINjhhOCw4LDAsMCwxLTYuNC0xMi44bDIxLjY3LTI4Ljg5QTMuOTIsMy45MiwwLDAsMCw4NCwxNTJhNCw0LDAsMCwwLTcuNzctMS4zMyw4LDgsMCwwLDEtMTUuMDktNS4zNCwyMCwyMCwwLDEsMSwzNSwxOC41M0w4NCwxODBabTEwMCw0SDEyMGE4LDgsMCwwLDEsMC0xNmg3MmE4LDgsMCwwLDEsMCwxNlptMC00OEgxMjBhOCw4LDAsMCwxLDAtMTZoNzJhOCw4LDAsMCwxLDAsMTZabTAtNDhIMTIwYTgsOCwwLDAsMSwwLTE2aDcyYTgsOCwwLDAsMSwwLDE2WiIvPjwvc3ZnPg==");}
  .ct-ico.ph-magnifying-glass{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xNjgsMTEyYTU2LDU2LDAsMSwxLTU2LTU2QTU2LDU2LDAsMCwxLDE2OCwxMTJabTYxLjY2LDExNy42NmE4LDgsMCwwLDEtMTEuMzIsMGwtNTAuMDYtNTAuMDdhODgsODgsMCwxLDEsMTEuMzItMTEuMzFsNTAuMDYsNTAuMDZBOCw4LDAsMCwxLDIyOS42NiwyMjkuNjZaTTExMiwxODRhNzIsNzIsMCwxLDAtNzItNzJBNzIuMDgsNzIuMDgsMCwwLDAsMTEyLDE4NFoiLz48L3N2Zz4=");}
  .ct-ico.ph-megaphone{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMDAsNzJIMTYwLjJjLTIuOTEtLjE3LTUzLjYyLTMuNzQtMTAxLjkxLTQ0LjI0QTE2LDE2LDAsMCwwLDMyLDQwVjIwMGExNiwxNiwwLDAsMCwyNi4yOSwxMi4yNWMzNy43Ny0zMS42OCw3Ny00MC43Niw5My43MS00My4zdjMxLjcyQTE2LDE2LDAsMCwwLDE1OS4xMiwyMTRsMTEsNy4zM0ExNiwxNiwwLDAsMCwxOTQuNSwyMTJsMTEuNzctNDQuMzZBNDgsNDgsMCwwLDAsMjAwLDcyWk0xNzksMjA3Ljg5bDAsLjExLTExLTcuMzNWMTY4aDIxLjZaTTIwMCwxNTJIMTY4Vjg4aDMyYTMyLDMyLDAsMSwxLDAsNjRaIi8+PC9zdmc+");}
  .ct-ico.ph-number-circle-three{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMjgsMjRBMTA0LDEwNCwwLDEsMCwyMzIsMTI4LDEwNC4xMSwxMDQuMTEsMCwwLDAsMTI4LDI0Wm0tNCwxNjRhMzUuNzEsMzUuNzEsMCwwLDEtMjUuNzEtMTAuODFBOCw4LDAsMSwxLDEwOS43MSwxNjYsMjAsMjAsMCwxLDAsMTI0LDEzMmE4LDgsMCwwLDEtNi41NS0xMi41OUwxMzYuNjMsOTJIMTA0YTgsOCwwLDAsMSwwLTE2aDQ4YTgsOCwwLDAsMSw2LjU1LDEyLjU5bC0yMSwzMEEzNiwzNiwwLDAsMSwxMjQsMTg4WiIvPjwvc3ZnPg==");}
  .ct-ico.ph-pencil-simple{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMjcuMzEsNzMuMzcsMTgyLjYzLDI4LjY4YTE2LDE2LDAsMCwwLTIyLjYzLDBMMzYuNjksMTUyQTE1Ljg2LDE1Ljg2LDAsMCwwLDMyLDE2My4zMVYyMDhhMTYsMTYsMCwwLDAsMTYsMTZIOTIuNjlBMTUuODYsMTUuODYsMCwwLDAsMTA0LDIxOS4zMUwyMjcuMzEsOTZhMTYsMTYsMCwwLDAsMC0yMi42M1pNMTkyLDEwOC42OCwxNDcuMzEsNjRsMjQtMjRMMjE2LDg0LjY4WiIvPjwvc3ZnPg==");}
  .ct-ico.ph-person-simple-run{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMjAsNTZhMzIsMzIsMCwxLDEsMzIsMzJBMzIsMzIsMCwwLDEsMTIwLDU2Wm0xMDMuMjgsNzQuMDhhOCw4LDAsMCwwLTEwLjYtNGMtLjI1LjEyLTI2LjcxLDEwLjcyLTcyLjE4LTIwLjE5LTUyLjI5LTM1LjU0LTg4LTcuNzctODkuNTEtNi41N2E4LDgsMCwxLDAsMTAsMTIuNDhjLjI2LS4yMSwyNS4xMi0xOS41LDY0LjA3LDMuMjctNC4yNSwxMy4zNS0xMi43NiwzMS44Mi0yNS4yNSw0Ny0xOC41NiwyMi40OC00MS4xMSwzMi41Ni02NywzMEE4LDgsMCwwLDAsMzEuMiwyMDhhOTIuMjksOTIuMjksMCwwLDAsOS4zNC40N2MyNy4zOCwwLDUyLTEyLjM4LDcxLjYzLTM2LjE4LjU3LS42OSwxLjE0LTEuNCwxLjY5LTIuMUMxMzMuMzEsMTc1LjI5LDE2OCwxOTAuMywxNjgsMjMyYTgsOCwwLDAsMCwxNiwwYzAtMjQuNjUtMTAuMDgtNDUuMzUtMjkuMTUtNTkuODZhMTA0LjI5LDEwNC4yOSwwLDAsMC0zMS4zMS0xNS44MUExNjkuMzEsMTY5LjMxLDAsMCwwLDEzOSwxMjRjMjYuMTQsMTYuMDksNDYuODQsMjAsNjAuNjksMjAsMTIuMTgsMCwxOS4wNi0zLDE5LjY3LTMuMjhBOCw4LDAsMCwwLDIyMy4yOCwxMzAuMDhaIi8+PC9zdmc+");}
  .ct-ico.ph-play-circle{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMjgsMjRBMTA0LDEwNCwwLDEsMCwyMzIsMTI4LDEwNC4xMSwxMDQuMTEsMCwwLDAsMTI4LDI0Wm00MC41NSwxMTAuNTgtNTIsMzZBOCw4LDAsMCwxLDEwNCwxNjRWOTJhOCw4LDAsMCwxLDEyLjU1LTYuNThsNTIsMzZhOCw4LDAsMCwxLDAsMTMuMTZaIi8+PC9zdmc+");}
  .ct-ico.ph-repeat{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yNCwxMjhBNzIuMDgsNzIuMDgsMCwwLDEsOTYsNTZoOTZWNDBhOCw4LDAsMCwxLDEzLjY2LTUuNjZsMjQsMjRhOCw4LDAsMCwxLDAsMTEuMzJsLTI0LDI0QTgsOCwwLDAsMSwxOTIsODhWNzJIOTZhNTYuMDYsNTYuMDYsMCwwLDAtNTYsNTYsOCw4LDAsMCwxLTE2LDBabTIwMC04YTgsOCwwLDAsMC04LDgsNTYuMDYsNTYuMDYsMCwwLDEtNTYsNTZINjRWMTY4YTgsOCwwLDAsMC0xMy42Ni01LjY2bC0yNCwyNGE4LDgsMCwwLDAsMCwxMS4zMmwyNCwyNEE4LDgsMCwwLDAsNjQsMjE2VjIwMGg5NmE3Mi4wOCw3Mi4wOCwwLDAsMCw3Mi03MkE4LDgsMCwwLDAsMjI0LDEyMFoiLz48L3N2Zz4=");}
  .ct-ico.ph-seal-check{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMjUuODYsMTAyLjgyYy0zLjc3LTMuOTQtNy42Ny04LTkuMTQtMTEuNTctMS4zNi0zLjI3LTEuNDQtOC42OS0xLjUyLTEzLjk0LS4xNS05Ljc2LS4zMS0yMC44Mi04LTI4LjUxcy0xOC43NS03Ljg1LTI4LjUxLThjLTUuMjUtLjA4LTEwLjY3LS4xNi0xMy45NC0xLjUyLTMuNTYtMS40Ny03LjYzLTUuMzctMTEuNTctOS4xNEMxNDYuMjgsMjMuNTEsMTM4LjQ0LDE2LDEyOCwxNnMtMTguMjcsNy41MS0yNS4xOCwxNC4xNGMtMy45NCwzLjc3LTgsNy42Ny0xMS41Nyw5LjE0Qzg4LDQwLjY0LDgyLjU2LDQwLjcyLDc3LjMxLDQwLjhjLTkuNzYuMTUtMjAuODIuMzEtMjguNTEsOFM0MSw2Ny41NSw0MC44LDc3LjMxYy0uMDgsNS4yNS0uMTYsMTAuNjctMS41MiwxMy45NC0xLjQ3LDMuNTYtNS4zNyw3LjYzLTkuMTQsMTEuNTdDMjMuNTEsMTA5LjcyLDE2LDExNy41NiwxNiwxMjhzNy41MSwxOC4yNywxNC4xNCwyNS4xOGMzLjc3LDMuOTQsNy42Nyw4LDkuMTQsMTEuNTcsMS4zNiwzLjI3LDEuNDQsOC42OSwxLjUyLDEzLjk0LjE1LDkuNzYuMzEsMjAuODIsOCwyOC41MXMxOC43NSw3Ljg1LDI4LjUxLDhjNS4yNS4wOCwxMC42Ny4xNiwxMy45NCwxLjUyLDMuNTYsMS40Nyw3LjYzLDUuMzcsMTEuNTcsOS4xNEMxMDkuNzIsMjMyLjQ5LDExNy41NiwyNDAsMTI4LDI0MHMxOC4yNy03LjUxLDI1LjE4LTE0LjE0YzMuOTQtMy43Nyw4LTcuNjcsMTEuNTctOS4xNCwzLjI3LTEuMzYsOC42OS0xLjQ0LDEzLjk0LTEuNTIsOS43Ni0uMTUsMjAuODItLjMxLDI4LjUxLThzNy44NS0xOC43NSw4LTI4LjUxYy4wOC01LjI1LjE2LTEwLjY3LDEuNTItMTMuOTQsMS40Ny0zLjU2LDUuMzctNy42Myw5LjE0LTExLjU3QzIzMi40OSwxNDYuMjgsMjQwLDEzOC40NCwyNDAsMTI4UzIzMi40OSwxMDkuNzMsMjI1Ljg2LDEwMi44MlptLTUyLjIsNi44NC01Niw1NmE4LDgsMCwwLDEtMTEuMzIsMGwtMjQtMjRhOCw4LDAsMCwxLDExLjMyLTExLjMyTDExMiwxNDguNjlsNTAuMzQtNTAuMzVhOCw4LDAsMCwxLDExLjMyLDExLjMyWiIvPjwvc3ZnPg==");}
  .ct-ico.ph-smiley{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMjgsMjRBMTA0LDEwNCwwLDEsMCwyMzIsMTI4LDEwNC4xMSwxMDQuMTEsMCwwLDAsMTI4LDI0Wk05Miw5NmExMiwxMiwwLDEsMS0xMiwxMkExMiwxMiwwLDAsMSw5Miw5NlptODIuOTIsNjBjLTEwLjI5LDE3Ljc5LTI3LjM5LDI4LTQ2LjkyLDI4cy0zNi42My0xMC4yLTQ2LjkyLTI4YTgsOCwwLDEsMSwxMy44NC04YzcuNDcsMTIuOTEsMTkuMjEsMjAsMzMuMDgsMjBzMjUuNjEtNy4xLDMzLjA4LTIwYTgsOCwwLDEsMSwxMy44NCw4Wk0xNjQsMTIwYTEyLDEyLDAsMSwxLDEyLTEyQTEyLDEyLDAsMCwxLDE2NCwxMjBaIi8+PC9zdmc+");}
  .ct-ico.ph-sparkle{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMDgsMTQ0YTE1Ljc4LDE1Ljc4LDAsMCwxLTEwLjQyLDE0Ljk0TDE0NiwxNzhsLTE5LDUxLjYyYTE1LjkyLDE1LjkyLDAsMCwxLTI5Ljg4LDBMNzgsMTc4bC01MS42Mi0xOWExNS45MiwxNS45MiwwLDAsMSwwLTI5Ljg4TDc4LDExMGwxOS01MS42MmExNS45MiwxNS45MiwwLDAsMSwyOS44OCwwTDE0NiwxMTBsNTEuNjIsMTlBMTUuNzgsMTUuNzgsMCwwLDEsMjA4LDE0NFpNMTUyLDQ4aDE2VjY0YTgsOCwwLDAsMCwxNiwwVjQ4aDE2YTgsOCwwLDAsMCwwLTE2SDE4NFYxNmE4LDgsMCwwLDAtMTYsMFYzMkgxNTJhOCw4LDAsMCwwLDAsMTZabTg4LDMyaC04VjcyYTgsOCwwLDAsMC0xNiwwdjhoLThhOCw4LDAsMCwwLDAsMTZoOHY4YTgsOCwwLDAsMCwxNiwwVjk2aDhhOCw4LDAsMCwwLDAtMTZaIi8+PC9zdmc+");}
  .ct-ico.ph-speaker-low{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xNjAsMzIuMjVWMjIzLjY5YTguMjksOC4yOSwwLDAsMS0zLjkxLDcuMTgsOCw4LDAsMCwxLTktLjU2bC02NS41Ny01MUE0LDQsMCwwLDEsODAsMTc2LjE2Vjc5Ljg0YTQsNCwwLDAsMSwxLjU1LTMuMTVsNjUuNTctNTFhOCw4LDAsMCwxLDEwLC4xNkE4LjI3LDguMjcsMCwwLDEsMTYwLDMyLjI1Wk02MCw4MEgzMkExNiwxNiwwLDAsMCwxNiw5NnY2NGExNiwxNiwwLDAsMCwxNiwxNkg2MGE0LDQsMCwwLDAsNC00Vjg0QTQsNCwwLDAsMCw2MCw4MFpNMTk4LDEwMS41NmE4LDgsMCwxLDAtMTIsMTAuNTgsMjQsMjQsMCwwLDEsMCwzMS43Miw4LDgsMCwxLDAsMTIsMTAuNTgsNDAsNDAsMCwwLDAsMC01Mi44OFoiLz48L3N2Zz4=");}
  .ct-ico.ph-stack{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMjAsMTY5LjA5bC05Miw1My42NUwzNiwxNjkuMDlBOCw4LDAsMCwwLDI4LDE4Mi45MWw5Niw1NmE4LDgsMCwwLDAsOC4wNiwwbDk2LTU2QTgsOCwwLDEsMCwyMjAsMTY5LjA5WiIvPjxwYXRoIGQ9Ik0yMjAsMTIxLjA5bC05Miw1My42NUwzNiwxMjEuMDlBOCw4LDAsMCwwLDI4LDEzNC45MWw5Niw1NmE4LDgsMCwwLDAsOC4wNiwwbDk2LTU2QTgsOCwwLDEsMCwyMjAsMTIxLjA5WiIvPjxwYXRoIGQ9Ik0yOCw4Ni45MWw5Niw1NmE4LDgsMCwwLDAsOC4wNiwwbDk2LTU2YTgsOCwwLDAsMCwwLTEzLjgybC05Ni01NmE4LDgsMCwwLDAtOC4wNiwwbC05Niw1NmE4LDgsMCwwLDAsMCwxMy44MloiLz48L3N2Zz4=");}
  .ct-ico.ph-swap{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMjQsNDhWMTUyYTE2LDE2LDAsMCwxLTE2LDE2SDExMnYxNmE4LDgsMCwwLDEtMTMuNjYsNS42NmwtMjQtMjRhOCw4LDAsMCwxLDAtMTEuMzJsMjQtMjRBOCw4LDAsMCwxLDExMiwxMzZ2MTZoOTZWNDhIOTZ2OGE4LDgsMCwwLDEtMTYsMFY0OEExNiwxNiwwLDAsMSw5NiwzMkgyMDhBMTYsMTYsMCwwLDEsMjI0LDQ4Wk0xNjgsMTkyYTgsOCwwLDAsMC04LDh2OEg0OFYxMDRoOTZ2MTZhOCw4LDAsMCwwLDEzLjY2LDUuNjZsMjQtMjRhOCw4LDAsMCwwLDAtMTEuMzJsLTI0LTI0QTgsOCwwLDAsMCwxNDQsNzJWODhINDhhMTYsMTYsMCwwLDAtMTYsMTZWMjA4YTE2LDE2LDAsMCwwLDE2LDE2SDE2MGExNiwxNiwwLDAsMCwxNi0xNnYtOEE4LDgsMCwwLDAsMTY4LDE5MloiLz48L3N2Zz4=");}
  .ct-ico.ph-tag{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yNDMuMzEsMTM2LDE0NCwzNi42OUExNS44NiwxNS44NiwwLDAsMCwxMzIuNjksMzJINDBhOCw4LDAsMCwwLTgsOHY5Mi42OUExNS44NiwxNS44NiwwLDAsMCwzNi42OSwxNDRMMTM2LDI0My4zMWExNiwxNiwwLDAsMCwyMi42MywwbDg0LjY4LTg0LjY4YTE2LDE2LDAsMCwwLDAtMjIuNjNaTTg0LDk2QTEyLDEyLDAsMSwxLDk2LDg0LDEyLDEyLDAsMCwxLDg0LDk2WiIvPjwvc3ZnPg==");}
  .ct-ico.ph-target{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMjEuODcsODMuMTZBMTA0LjEsMTA0LjEsMCwxLDEsMTk1LjY3LDQ5bDIyLjY3LTIyLjY4YTgsOCwwLDAsMSwxMS4zMiwxMS4zMkwxNjcuNiw5OS43MWgwbC0zNy43MSwzNy43MS0yMy45NSwyMy45NWE0MCw0MCwwLDAsMCw2Mi0zNS42Nyw4LDgsMCwxLDEsMTYtLjksNTYsNTYsMCwwLDEtOTUuNSw0Mi43OWgwYTU2LDU2LDAsMCwxLDczLjEzLTg0LjQzTDE4NC4zLDYwLjM5YTg3Ljg4LDg3Ljg4LDAsMSwwLDIzLjEzLDI5LjY3LDgsOCwwLDAsMSwxNC40NC02LjlaIi8+PC9zdmc+");}
  .ct-ico.ph-timer{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0xMjgsNDBhOTYsOTYsMCwxLDAsOTYsOTZBOTYuMTEsOTYuMTEsMCwwLDAsMTI4LDQwWm00NS42Niw2MS42Ni00MCw0MGE4LDgsMCwwLDEtMTEuMzItMTEuMzJsNDAtNDBhOCw4LDAsMCwxLDExLjMyLDExLjMyWk05NiwxNmE4LDgsMCwwLDEsOC04aDQ4YTgsOCwwLDAsMSwwLDE2SDEwNEE4LDgsMCwwLDEsOTYsMTZaIi8+PC9zdmc+");}
  .ct-ico.ph-traffic-signal{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMTYsMTQ0SDIwMFY4MGgxNmE4LDgsMCwwLDAsMC0xNkgyMDBWNDBhMTYsMTYsMCwwLDAtMTYtMTZINzJBMTYsMTYsMCwwLDAsNTYsNDBWNjRINDBhOCw4LDAsMCwwLDAsMTZINTZ2NjRINDBhOCw4LDAsMCwwLDAsMTZINTZ2NTZhMTYsMTYsMCwwLDAsMTYsMTZIMTg0YTE2LDE2LDAsMCwwLDE2LTE2VjE2MGgxNmE4LDgsMCwwLDAsMC0xNlptLTg4LTI4YTI4LDI4LDAsMSwxLDI4LTI4QTI4LDI4LDAsMCwxLDEyOCwxMTZabTAsMjRhMjgsMjgsMCwxLDEtMjgsMjhBMjgsMjgsMCwwLDEsMTI4LDE0MFoiLz48L3N2Zz4=");}
  .ct-ico.ph-users-four{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMzAuNCwyMTkuMTlBOCw4LDAsMCwxLDIyNCwyMzJIMzJhOCw4LDAsMCwxLTYuNC0xMi44QTY3Ljg4LDY3Ljg4LDAsMCwxLDUzLDE5Ny41MWE0MCw0MCwwLDEsMSw1My45MywwLDY3LjQyLDY3LjQyLDAsMCwxLDIxLDE0LjI5LDY3LjQyLDY3LjQyLDAsMCwxLDIxLTE0LjI5LDQwLDQwLDAsMSwxLDUzLjkzLDBBNjcuODUsNjcuODUsMCwwLDEsMjMwLjQsMjE5LjE5Wk0yNy4yLDEyNi40YTgsOCwwLDAsMCwxMS4yLTEuNiw1Miw1MiwwLDAsMSw4My4yLDAsOCw4LDAsMCwwLDEyLjgsMCw1Miw1MiwwLDAsMSw4My4yLDAsOCw4LDAsMCwwLDEyLjgtOS42MUE2Ny44NSw2Ny44NSwwLDAsMCwyMDMsOTMuNTFhNDAsNDAsMCwxLDAtNTMuOTMsMCw2Ny40Miw2Ny40MiwwLDAsMC0yMSwxNC4yOSw2Ny40Miw2Ny40MiwwLDAsMC0yMS0xNC4yOSw0MCw0MCwwLDEsMC01My45MywwQTY3Ljg4LDY3Ljg4LDAsMCwwLDI1LjYsMTE1LjIsOCw4LDAsMCwwLDI3LjIsMTI2LjRaIi8+PC9zdmc+");}
  .ct-ico.ph-users-three{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik02NC4xMiwxNDcuOGE0LDQsMCwwLDEtNCw0LjJIMTZhOCw4LDAsMCwxLTcuOC02LjE3LDguMzUsOC4zNSwwLDAsMSwxLjYyLTYuOTNBNjcuNzksNjcuNzksMCwwLDEsMzcsMTE3LjUxYTQwLDQwLDAsMSwxLDY2LjQ2LTM1LjgsMy45NCwzLjk0LDAsMCwxLTIuMjcsNC4xOEE2NC4wOCw2NC4wOCwwLDAsMCw2NCwxNDRDNjQsMTQ1LjI4LDY0LDE0Ni41NCw2NC4xMiwxNDcuOFptMTgyLTguOTFBNjcuNzYsNjcuNzYsMCwwLDAsMjE5LDExNy41MWE0MCw0MCwwLDEsMC02Ni40Ni0zNS44LDMuOTQsMy45NCwwLDAsMCwyLjI3LDQuMThBNjQuMDgsNjQuMDgsMCwwLDEsMTkyLDE0NGMwLDEuMjgsMCwyLjU0LS4xMiwzLjhhNCw0LDAsMCwwLDQsNC4ySDI0MGE4LDgsMCwwLDAsNy44LTYuMTdBOC4zMyw4LjMzLDAsMCwwLDI0Ni4xNywxMzguODlabS04OSw0My4xOGE0OCw0OCwwLDEsMC01OC4zNywwQTcyLjEzLDcyLjEzLDAsMCwwLDY1LjA3LDIxMiw4LDgsMCwwLDAsNzIsMjI0SDE4NGE4LDgsMCwwLDAsNi45My0xMkE3Mi4xNSw3Mi4xNSwwLDAsMCwxNTcuMTksMTgyLjA3WiIvPjwvc3ZnPg==");}
  .ct-ico.ph-waveform{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMTYsNDBINDBBMTYsMTYsMCwwLDAsMjQsNTZWMjAwYTE2LDE2LDAsMCwwLDE2LDE2SDIxNmExNiwxNiwwLDAsMCwxNi0xNlY1NkExNiwxNiwwLDAsMCwyMTYsNDBaTTcyLDE1MmE4LDgsMCwwLDEtMTYsMFYxMDRhOCw4LDAsMCwxLDE2LDBabTMyLDMyYTgsOCwwLDAsMS0xNiwwVjcyYTgsOCwwLDAsMSwxNiwwWm0zMi0xNmE4LDgsMCwwLDEtMTYsMFY4OGE4LDgsMCwwLDEsMTYsMFptMzItMTZhOCw4LDAsMCwxLTE2LDBWMTA0YTgsOCwwLDAsMSwxNiwwWm0zMiw4YTgsOCwwLDAsMS0xNiwwVjk2YTgsOCwwLDAsMSwxNiwwWiIvPjwvc3ZnPg==");}
  /* solo reps: the leaderboard title is the pixel face, centered, with no line under it; a bigger SLAB logo up top */
  html.solo #page-leaderboard .page-head{ text-align:center; margin-bottom:18px; }
  html.solo #page-leaderboard .page-title{ font:400 24px/1.3 'Press Start 2P', ui-monospace, monospace; letter-spacing:.06em; margin-right:-.06em; color:#F4711E; text-shadow:3px 3px 0 #000; }
  html.solo #page-leaderboard .page-sub{ display:none; }
  html.solo .topbar .brand .slab-logo{ height:36px; }
  /* the locked Vault: the clips sit behind the door, not over its rim */
  .vault-wrap .vault-peek{ z-index:0; }
  .vault-wrap .vault{ z-index:1; }
  .lv-real.ct{ aspect-ratio:auto; height:362px; background:#101014; user-select:none; -webkit-user-select:none; cursor:pointer; }
  .ct-screen{ position:absolute; left:14px; right:14px; top:12px; height:178px; padding:14px 14px 10px; border-radius:6px; background:#f3f2ee; color:#141416; box-shadow:0 0 0 3px #2a2a30, 0 10px 24px rgba(0,0,0,.5); overflow:hidden; }
  .ct-screen::before{ content:''; position:absolute; left:0; right:0; top:0; height:5px; background:#F4711E; }
  .ct-h{ margin:2px 0 10px; font:400 23px/1.05 'Anton', 'Barlow', sans-serif; letter-spacing:.02em; }
  .ct-pt{ display:flex; gap:8px; margin:0 0 7px; padding-right:54px; font:600 13.5px/1.3 'Barlow', sans-serif; opacity:0; transform:translateX(-8px); transition:opacity .3s, transform .3s; }
  .ct-pt.in{ opacity:1; transform:none; }
  .ct-pt::before{ content:''; flex:none; width:7px; height:7px; margin-top:5px; background:#F4711E; }
  .ct-ico{ position:absolute; right:12px; bottom:10px; font-size:46px; color:#F4711E; opacity:0; transform:scale(.4) rotate(-20deg); transition:opacity .35s, transform .45s cubic-bezier(.3,1.6,.5,1); }
  .ct-ico.in{ opacity:1; transform:none; }
  .ct-n{ position:absolute; left:14px; bottom:8px; font:700 10px/1 'Courier Prime', monospace; letter-spacing:.14em; color:#8a8a86; }
  .ct-floor{ position:absolute; left:0; right:0; bottom:0; height:56px; background:linear-gradient(#1d1d22, #17171b); border-top:2px solid #2a2a30; z-index:3; box-shadow:0 -6px 12px rgba(0,0,0,.35); }
  /* Chad peeks up from behind the floor: only his head and shoulders show */
  .ct-chad{ position:absolute; bottom:22px; left:0; width:150px; height:137px; transition:transform .3s cubic-bezier(.4,0,.3,1); z-index:2; }
  .ct-say{ position:absolute; left:146px; right:12px; bottom:66px; min-height:58px; padding:9px 11px; border-radius:12px 12px 12px 2px; background:#26262c; color:#f3f2ee; font:500 13px/1.35 'Barlow', sans-serif; z-index:3; transition:left .5s, right .5s; }
  .ct-say.flip{ left:12px; right:146px; border-radius:12px 12px 2px 12px; }
  .ct-bar{ position:absolute; left:14px; right:14px; bottom:10px; display:flex; gap:5px; z-index:4; }
  .ct-bar i{ flex:1; height:4px; border-radius:2px; background:rgba(255,255,255,.16); } .ct-bar i.on{ background:#F4711E; }
  .ct-tap{ position:absolute; left:80px; right:80px; bottom:28px; text-align:center; font:700 10px/1 'Courier Prime', monospace; letter-spacing:.14em; color:rgba(255,255,255,.5); z-index:4; }
  /* back / next: they show once Chad has finished talking */
  .ct-nav{ position:absolute; left:12px; right:12px; bottom:21px; display:flex; justify-content:space-between; z-index:4; pointer-events:none; }
  .ct-nav button{ min-width:74px; border:0; border-radius:8px; padding:7px 12px; background:#2a2a31; color:#f3f2ee; font:700 12px/1 'Barlow', sans-serif; letter-spacing:.04em; cursor:pointer;
    opacity:0; transform:translateY(4px); transition:opacity .2s, transform .2s; pointer-events:none; }
  .ct-nav .ct-next{ background:#F4711E; color:#0b0b0d; font-weight:800; }
  .ct-nav button.on{ opacity:1; transform:none; pointer-events:auto; }
  .ct-end{ position:absolute; inset:0; z-index:5; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; background:rgba(12,12,15,.88); color:#f3f2ee; font:700 16px/1.3 'Barlow', sans-serif; text-align:center; }
  .ct-end button{ border:0; border-radius:10px; padding:10px 16px; background:#26262c; color:#f3f2ee; font:600 13px/1 'Barlow', sans-serif; cursor:pointer; }
  .ct-end .ct-ad{ max-width:270px; margin:0 0 2px; color:rgba(243,242,238,.75); font:500 13px/1.4 'Barlow', sans-serif; }
  .ct-end button.go{ background:#F4711E; color:#0b0b0d; font-weight:800; }
  /* a video slide: the player fills the screen and Chad waits until it has played through */
  .ct-screen.vid{ padding:0; background:#000; }
  .ct-screen.vid .ct-h, .ct-screen.vid .ct-pts, .ct-screen.vid .ct-ico, .ct-screen.vid .ct-n{ display:none; }
  .ct-vid{ position:absolute; inset:5px 0 0; }
  .ct-vid iframe{ width:100%; height:100%; border:0; display:block; }
  .ct-vbar{ position:absolute; left:0; right:0; bottom:0; height:4px; background:rgba(255,255,255,.15); z-index:2; }
  .ct-vbar i{ display:block; height:100%; width:0; background:#F4711E; transition:width .5s linear; }
  /* the why: typed in on the last slide of Know your why */
  .ct-screen.why .ct-ico{ display:none; }
  .ct-why{ display:flex; flex-direction:column; gap:8px; }
  .ct-why textarea{ width:100%; height:78px; box-sizing:border-box; resize:none; border:2px solid #d8d6cf; border-radius:8px; padding:8px 10px; background:#fff; color:#141416; font:500 14px/1.35 'Barlow', sans-serif; }
  .ct-why textarea:focus{ outline:none; border-color:#F4711E; }
  .ct-why button{ align-self:flex-start; border:0; border-radius:8px; padding:8px 14px; background:#141416; color:#f3f2ee; font:700 12.5px/1 'Barlow', sans-serif; cursor:pointer; }
  .ct-why button:disabled{ opacity:.4; }
  .ct-why small{ color:#8a8a86; font:600 11px/1.2 'Barlow', sans-serif; }
  /* Home base: the why hangs on the wall as a plaque */
  .why-plaque{ position:absolute; z-index:5; left:16px; right:16px; bottom:calc(env(safe-area-inset-bottom, 0px) + 16px); display:flex; align-items:center; gap:12px; padding:11px 14px; border:0; cursor:pointer;
    border-radius:4px; background:linear-gradient(#3b2a16, #24180b); box-shadow:inset 0 0 0 2px #daae5d, inset 0 0 0 4px #24180b, 0 8px 18px rgba(0,0,0,.55); text-align:left; }
  .why-plaque b{ flex:none; color:#daae5d; font:400 9px/1.3 'Press Start 2P', monospace; letter-spacing:.08em; padding-right:12px; border-right:2px solid rgba(218,174,93,.45); }
  .why-plaque span{ flex:1; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; color:#f3e3c0; font:italic 700 13px/1.3 'Courier Prime', monospace; }
  #why-wrap{ z-index:90; }
  .why-head{ position:relative; display:flex; justify-content:center; align-items:center; margin:6px 0 16px; }
  .why-head h2{ margin:0; font:400 18px/1.2 'Press Start 2P', monospace; letter-spacing:.06em; color:#daae5d; text-align:center; }
  .why-head button{ position:absolute; right:0; top:50%; transform:translateY(-50%); border:1px solid rgba(255,255,255,.22); border-radius:999px; padding:7px 12px; background:none; color:var(--text, #fff); font:700 12px/1 'Barlow', sans-serif; cursor:pointer; display:flex; align-items:center; gap:5px; }
  .why-view{ font:italic 700 21px/1.4 'Courier Prime', monospace; color:var(--text, #fff); margin:0 0 6px; white-space:pre-wrap; text-align:center; }
  .why-by{ margin:0 0 20px; text-align:center; color:var(--text-dim, #9a9a9a); font:700 10px/1.2 'Barlow', sans-serif; letter-spacing:.18em; text-transform:uppercase; }
  .why-edit textarea{ width:100%; height:110px; box-sizing:border-box; resize:none; border:2px solid #3a3a40; border-radius:10px; padding:10px 12px; background:#16161a; color:#fff; font:italic 700 16px/1.4 'Courier Prime', monospace; margin:0 0 6px; }
  .why-edit textarea:focus{ outline:none; border-color:#F4711E; }
  #why-wrap .why-edit ~ .pl-go[data-close]{ margin-top:6px; background:none; color:var(--text-dim, #9a9a9a); }
  .why-edit small{ display:block; min-height:16px; margin:0 0 12px; color:var(--text-dim, #9a9a9a); font:600 12px/1.3 'Barlow', sans-serif; }
</style>`);

function basicsPlay(host, ref, onDone){
  const data = basicsById(ref.id); if (!data || !host) return;
  host.classList.add('ct'); host.classList.toggle('pro', !!data.pro);
  host.innerHTML = `<div class="ct-screen"><div class="ct-h"></div><div class="ct-pts"></div><i class="ph-fill ct-ico" aria-hidden="true"></i><div class="ct-n"></div></div>
    <div class="ct-floor"></div><canvas class="ct-chad" width="184" height="168" aria-hidden="true"></canvas>
    <div class="ct-say" aria-live="polite"></div><div class="ct-tap"></div><div class="ct-nav"><button type="button" class="ct-prev">‹ Back</button><button type="button" class="ct-next">Next ›</button></div><div class="ct-bar">${data.slides.map(() => '<i></i>').join('')}</div>`;
  const cv = host.querySelector('.ct-chad'), say = host.querySelector('.ct-say');
  const look = { ...CHAD_LOOK, ride:'segway' };
  let i = -1, x = 0, flip = false, talking = false, tick = 0, typing = null, moving = false, dead = false;
  // Chad's portrait sheet (chad.js): 0 grin, 1 blink, 2-3 a sip of his can, 4 mouth shut, 5-6 mouth open
  const TALK = [5, 4, 6, 5, 4, 6, 4, 5];
  let sip = 0, nextSip = 40 + Math.floor(Math.random() * 30), blinkAt = 12;
  const draw = () => {
    if (dead) return;
    let f = 0;
    if (talking) f = TALK[tick % TALK.length];
    else if (!moving) {
      if (sip > 0) { f = sip > 4 || sip === 1 ? 2 : 3; sip--; }
      else if (tick >= nextSip) { sip = 6; nextSip = tick + 60 + Math.floor(Math.random() * 40); f = 2; }
      else if (tick >= blinkAt) { f = 1; blinkAt = tick + 14 + Math.floor(Math.random() * 14); }
    }
    const frames = chadFrames(), img = frames && frames[f];
    const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height);
    if (img) g.drawImage(img, 0, 0, cv.width, cv.height);
  };
  const loop = setInterval(() => { if (!document.contains(host) || !host.classList.contains('ct')) { dead = true; clearInterval(loop); clearInterval(typing); return; } tick++; draw(); navSync(); }, 170);
  const type = (text) => {
    clearInterval(typing); say.textContent = ''; talking = true;
    let n = 0;
    typing = setInterval(() => { n += 2; say.textContent = text.slice(0, n); if (n >= text.length) { clearInterval(typing); typing = null; talking = false; } }, reduceMotion ? 1 : 28);
  };
  let gate = null;
  const prev = host.querySelector('.ct-prev'), next = host.querySelector('.ct-next'), tapEl = host.querySelector('.ct-tap');
  const last = data.slides.length - 1;
  const navSync = () => {
    const ready = !typing && !moving && !host.querySelector('.ct-end'), open = !gate || gate.done();
    next.classList.toggle('on', ready && open); prev.classList.toggle('on', ready && i > 0);
    next.textContent = i >= last ? 'Finish ›' : 'Next ›';
    tapEl.style.visibility = gate && !gate.done() ? 'visible' : 'hidden';
  };
  prev.onclick = (e) => { e.stopPropagation(); if (!prev.classList.contains('on')) return; show(i - 1); };
  next.onclick = (e) => { e.stopPropagation(); if (!next.classList.contains('on')) return; if (i >= last) end(); else show(i + 1); };
  const show = (n) => {
    i = n;
    const s = data.slides[i], w = host.clientWidth || 340;
    if (gate) { gate.stop(); gate = null; }
    const scr = host.querySelector('.ct-screen'); scr.classList.remove('vid', 'why', 'gold', 'fig'); scr.querySelectorAll('.ct-vid, .ct-why, .ct-fig, .ct-gold, .ct-more').forEach(e => e.remove());
    tapEl.textContent = '';
    if (s.video && s.video.upload) gate = basicsUploadGate(host, s.video, ref);
    else if (s.video && s.video.yt) gate = basicsVideoGate(host, s.video, ref);
    else if (s.video && s.video.url) gate = basicsLinkGate(host, s.video, ref);
    else if (s.input === 'why') gate = basicsWhyGate(host);
    host.querySelector('.ct-h').textContent = s.h;
    host.querySelector('.ct-pts').innerHTML = s.pts.map(p => `<div class="ct-pt">${esc(p)}</div>`).join('');
    // Pro slides: a gold nugget's credit, a drawing beside the points, an optional link
    if (s.gold) { scr.classList.add('gold'); host.querySelector('.ct-h').insertAdjacentHTML('beforebegin', `<div class="ct-gold">Gold nugget · ${esc(s.gold)}</div>`); }
    if (s.fig && typeof proFig === 'function') { scr.classList.add('fig'); scr.insertAdjacentHTML('beforeend', proFig(s.fig)); }
    if (s.more) { const m = document.createElement('div'); m.className = 'ct-more'; m.innerHTML = `<button type="button">▶ ${esc(s.more.label)}</button>`;
      m.querySelector('button').onclick = (e) => { e.stopPropagation(); haptic('tap'); if (APP && typeof appCall === 'function') appCall('adOpen', { url:s.more.url }).catch(() => {}); else window.open(s.more.url, '_blank'); };
      host.querySelector('.ct-pts').after(m); }
    const ico = host.querySelector('.ct-ico'); ico.className = 'ph-fill ct-ico ' + s.icon;
    host.querySelector('.ct-n').textContent = `${i + 1} / ${data.slides.length}`;
    host.querySelectorAll('.ct-bar i').forEach((b, k) => b.classList.toggle('on', k <= i));
    // Chad rolls to the other side of the room on every slide
    const right = i % 2 === 1, to = right ? w - 148 : -2;
    const from = x; moving = !reduceMotion && Math.abs(to - x) > 4; x = to;
    if (moving) {
      cv.style.transform = `translate(${from}px, 140px)`;
      setTimeout(() => { if (dead || i !== n) return; cv.style.transition = 'none'; cv.style.transform = `translate(${to}px, 140px)`; cv.getBoundingClientRect(); cv.style.transition = ''; cv.style.transform = `translate(${to}px, 0)`; }, 320);
    } else cv.style.transform = `translate(${to}px, 0)`;
    say.classList.toggle('flip', right); say.textContent = '';
    setTimeout(() => { if (dead || i !== n) return; moving = false; type(s.say); }, moving ? 700 : 60);
    host.querySelectorAll('.ct-pt').forEach((p, k) => setTimeout(() => p.classList.add('in'), 350 + k * 550));
    setTimeout(() => ico.classList.add('in'), 500);
    haptic('tap');
  };
  const end = () => {
    onDone();
    const e = document.createElement('div'); e.className = 'ct-end';
    // the last training: before the boss, a word about what Pro has (Free reps only)
    const ad = ref.id === BASICS[BASICS.length - 1].id && chadOn() && typeof openGoPro === 'function';
    e.innerHTML = ad
      ? '<div>That’s the basics, rook.<br>Quiz, then Dana.</div><p class="ct-ad">Want the real playbook first? SLAB Pro has Marshall Hawkes’ AI coach, the whole Vault of real doors, and the Pro neighborhoods.</p><button type="button" class="go">See SLAB Pro</button><button type="button" class="again">Watch it again</button>'
      : '<div>That’s the training, rook.<br>Quiz time.</div><button type="button" class="again">Watch it again</button>';
    e.querySelector('.again').onclick = (ev) => { ev.stopPropagation(); e.remove(); show(0); };
    const go = e.querySelector('.go'); if (go) go.onclick = (ev) => { ev.stopPropagation(); haptic('tap'); openGoPro('You finished the Sales Basics trainings.'); };
    host.appendChild(e);
  };
  host.onclick = () => {
    if (host.querySelector('.ct-end')) return;
    if (typing) { clearInterval(typing); typing = null; talking = false; say.textContent = data.slides[i].say; host.querySelectorAll('.ct-pt, .ct-ico').forEach(p => p.classList.add('in')); return; }
    if (gate && !gate.done()) gate.nudge();
  };
  draw(); show(0);
  // Free reps: an ad under the training (adsOn() is false for Pro and company reps)
  if (typeof adMount === 'function') adMount(host.closest('.lv-panel'), 'lesson', 'beforeend');
}
// ...and one under each quiz question of a Sales Basics training
if (typeof showQuestion === 'function') {
  const basicsBaseQuestion = showQuestion;
  showQuestion = function(){
    basicsBaseQuestion();
    if (typeof adMount === 'function' && lesson.ref && basicsById(lesson.ref.id)) adMount($('lv-body').querySelector('.lv-panel'), 'quiz', 'beforeend');
  };
}

// ---- a video inside a training: it plays through before Chad moves on ----
// YouTube runs through the SLAB site's player page (bridge.js ytPlayer). With &lock=1 that page hides YouTube's
// controls, pulls the video back if anyone scrubs ahead, and posts its progress here. A rep who has watched it
// through once (or is reviewing a finished lesson) can skip. If the player page never reports (an older copy of
// the site), the slide opens after the video's full length instead.
const basicsWatchedKey = (yt) => 'slab.watched.' + yt + '.' + ((APP && APP.me.id) || '');
// ---- an uploaded SLAB video (training_videos, e.g. Marshall's): plays in the slide, through to the end ----
function basicsUploadGate(host, v, ref){
  let finished = (ref && ref.status === 'done'); try { finished = finished || localStorage.getItem(basicsWatchedKey(v.upload)) === '1'; } catch (e) {}
  const scr = host.querySelector('.ct-screen'); scr.classList.add('vid');
  const box = document.createElement('div'); box.className = 'ct-vid';
  box.innerHTML = '<div class="lv-real-wait">Loading video…</div><div class="ct-vbar"><i></i></div>';
  box.addEventListener('click', (e) => e.stopPropagation());
  scr.appendChild(box);
  const bar = box.querySelector('.ct-vbar i'), tap = host.querySelector('.ct-tap');
  const label = () => { tap.textContent = finished ? 'TAP ▸' : 'WATCH IT ALL'; };
  const done = () => { if (finished) return; finished = true; try { localStorage.setItem(basicsWatchedKey(v.upload), '1'); } catch (e) {} bar.style.width = '100%'; label(); haptic('success'); };
  let max = 0, vid = null;
  const mount = (url) => {
    if (!url || !document.contains(box)) { if (document.contains(box)) { box.querySelector('.lv-real-wait').textContent = 'Video could not load.'; done(); } return; }
    vid = document.createElement('video'); vid.src = url; vid.controls = true; vid.playsInline = true; vid.setAttribute('playsinline', ''); vid.autoplay = true;
    vid.addEventListener('timeupdate', () => { if (vid.currentTime > max + 2.5) vid.currentTime = max; else max = Math.max(max, vid.currentTime);   // no skipping ahead
      if (vid.duration > 0) bar.style.width = Math.min(100, max / vid.duration * 100) + '%'; if (vid.duration > 0 && max >= vid.duration - 2) done(); });
    vid.addEventListener('ended', done);
    box.querySelector('.lv-real-wait').replaceWith(vid);
  };
  if (APP && typeof appCall === 'function') appCall('videoUrl', { id:v.upload }).then(mount).catch(() => mount(null)); else mount(null);
  label();
  return { done: () => finished, nudge: () => {}, stop: () => { if (vid) vid.pause(); } };
}
function basicsVideoGate(host, v, ref){
  let seen = false, finished = (ref && ref.status === 'done'); try { finished = finished || localStorage.getItem(basicsWatchedKey(v.yt)) === '1'; } catch (e) {}
  const scr = host.querySelector('.ct-screen'); scr.classList.add('vid');
  const box = document.createElement('div'); box.className = 'ct-vid';
  const clip = (v.start ? `&start=${v.start | 0}` : '') + (v.end ? `&end=${v.end | 0}` : '');
  box.innerHTML = `<iframe src="${YT_PLAYER}?v=${encodeURIComponent(v.yt)}&autoplay=1&lock=1${clip}" allow="autoplay; encrypted-media" title="${esc(v.by || 'Video')}"></iframe><div class="ct-vbar"><i></i></div>`;
  box.addEventListener('click', (e) => e.stopPropagation());
  scr.appendChild(box);
  const bar = box.querySelector('.ct-vbar i'), tap = host.querySelector('.ct-tap');
  const label = (left) => { tap.textContent = finished ? 'TAP ▸' : left != null ? `WATCH IT ALL · ${Math.ceil(left / 60)} MIN` : 'WATCH IT ALL'; };
  const done = () => { if (finished) return; finished = true; try { localStorage.setItem(basicsWatchedKey(v.yt), '1'); } catch (e) {} bar.style.width = '100%'; label(); haptic('success'); };
  const onMsg = (e) => {
    const d = e.data; if (!d || typeof d !== 'object' || !d.slabYt || !/slabtraining\.com$/.test(String(e.origin).replace(/^https?:\/\//, ''))) return;
    seen = true; clearTimeout(fallback);
    if (d.d > 0) { bar.style.width = Math.min(100, d.max / d.d * 100) + '%'; if (!finished) label(d.d - d.max); }
    if (d.ended) done();
  };
  window.addEventListener('message', onMsg);
  // an older player page sends nothing: open after the full running time
  let fallback = setTimeout(() => { if (seen || finished) return; let left = v.mins * 60; label(left);
    fallback = setInterval(() => { left -= 5; if (left <= 0) { clearInterval(fallback); done(); } else label(left); }, 5000); }, 20000);
  label();
  return { done: () => finished, nudge: () => { tap.animate && tap.animate([{ transform:'translateX(0)' }, { transform:'translateX(-6px)' }, { transform:'translateX(6px)' }, { transform:'none' }], 260); },
    stop: () => { window.removeEventListener('message', onMsg); clearTimeout(fallback); clearInterval(fallback); } };
}

// ---- a video that can't play inside the app (its owner turned embedding off): watch it on YouTube ----
// The slide opens once the rep has been away for the video's running time since tapping the button. The time
// counts from the tap and is kept on the phone, so leaving the app to watch doesn't lose it.
const basicsLinkKey = (url) => 'slab.linkwatch.' + url.replace(/\W+/g, '').slice(-24) + '.' + ((APP && APP.me.id) || '');
function basicsLinkGate(host, v, ref){
  let finished = (ref && ref.status === 'done'); try { finished = finished || localStorage.getItem(basicsLinkKey(v.url)) === 'done'; } catch (e) {}
  const need = v.mins * 60 * 1000 * 0.9, tap = host.querySelector('.ct-tap');
  const scr = host.querySelector('.ct-screen'); scr.classList.add('why');
  const box = document.createElement('div'); box.className = 'ct-why';
  box.innerHTML = `<div><button type="button"><i class="ph-fill ph-play" aria-hidden="true"></i> Watch on YouTube (${v.mins} min)</button></div>`;
  box.addEventListener('click', (e) => e.stopPropagation());
  scr.querySelector('.ct-pts').after(box);
  const started = () => { try { return +localStorage.getItem(basicsLinkKey(v.url)) || 0; } catch (e) { return 0; } };
  const label = () => {
    if (finished) { tap.textContent = 'TAP ▸'; return; }
    const t0 = started(); if (!t0) { tap.textContent = 'WATCH IT FIRST'; return; }
    const left = need - (Date.now() - t0);
    if (left <= 0) { finished = true; try { localStorage.setItem(basicsLinkKey(v.url), 'done'); } catch (e) {} tap.textContent = 'TAP ▸'; haptic('success'); }
    else tap.textContent = `FINISH THE VIDEO · ${Math.ceil(left / 60000)} MIN`;
  };
  box.querySelector('button').addEventListener('click', () => {
    haptic('tap');
    if (!started()) try { localStorage.setItem(basicsLinkKey(v.url), String(Date.now())); } catch (e) {}
    if (APP && typeof appCall === 'function') appCall('adOpen', { url:v.url }).catch(() => {}); else window.open(v.url, '_blank');
    label();
  });
  const tick = setInterval(label, 5000), vis = () => { if (!document.hidden) label(); };
  document.addEventListener('visibilitychange', vis);
  label();
  return { done: () => { label(); return finished; }, nudge: () => {}, stop: () => { clearInterval(tick); document.removeEventListener('visibilitychange', vis); } };
}

// ---- the rep's why: typed on the last slide of Know your why, kept on the account, hung in Home base ----
// Saved in the rep's own sign-in profile (src/game/GameScreen.tsx saveWhy/getWhy), so it follows them to a new
// phone and the website can use it for reminders. Only the rep can read it.
const WHY_MIN = 12;
const basicsWhyKey = () => 'slab.why.' + ((APP && APP.me.id) || '');
let basicsWhyText = null;
try { basicsWhyText = localStorage.getItem(basicsWhyKey()); } catch (e) {}
function basicsWhy(){ return basicsWhyText || ''; }
if (APP && APP.me.solo && typeof appCall === 'function') appCall('getWhy').then(w => { if (typeof w === 'string' && w) { basicsWhyText = w; try { localStorage.setItem(basicsWhyKey(), w); } catch (e) {} whyPlaqueRefresh(); } }).catch(() => {});
function basicsSaveWhy(text){
  basicsWhyText = text; try { localStorage.setItem(basicsWhyKey(), text); } catch (e) {}
  whyPlaqueRefresh();
  return appCall('saveWhy', { why:text });
}
function basicsWhyGate(host){
  let saved = basicsWhy().length >= WHY_MIN;
  const scr = host.querySelector('.ct-screen'); scr.classList.add('why');
  const box = document.createElement('div'); box.className = 'ct-why';
  box.innerHTML = `<textarea maxlength="280" placeholder="My why is..." aria-label="Your why"></textarea><div><button type="button">${saved ? 'Saved' : 'Save my why'}</button> <small></small></div>`;
  box.addEventListener('click', (e) => e.stopPropagation());
  scr.querySelector('.ct-pts').after(box);
  const ta = box.querySelector('textarea'), btn = box.querySelector('button'), note = box.querySelector('small'), tap = host.querySelector('.ct-tap');
  ta.value = basicsWhy();
  const sync = () => { const t = ta.value.trim(); btn.disabled = t.length < WHY_MIN || (saved && t === basicsWhy()); if (!saved || t !== basicsWhy()) btn.textContent = 'Save my why'; tap.textContent = saved ? 'TAP ▸' : 'SAVE IT TO GO ON'; };
  ta.addEventListener('input', () => { note.textContent = ta.value.trim().length < WHY_MIN ? 'A sentence or two.' : ''; sync(); });
  btn.addEventListener('click', () => {
    const t = ta.value.trim(); if (t.length < WHY_MIN) return;
    btn.disabled = true; btn.textContent = 'Saving...';
    basicsSaveWhy(t).catch(() => {}).then(() => { saved = true; btn.textContent = 'Saved'; note.textContent = 'It’s on your wall in Home base.'; haptic('success'); ta.blur(); sync(); });
  });
  sync();
  return { done: () => saved, nudge: () => ta.focus(), stop: () => {} };
}
function whyPlaqueRefresh(){
  document.querySelectorAll('.why-plaque span').forEach(s => { s.textContent = basicsWhy() ? '“' + basicsWhy() + '”' : 'Finish “Know your why” to hang it here.'; });
}
function openWhy(){
  const w = basicsWhy();
  const first = (APP && APP.me && (APP.me.name || '').split(' ')[0]) || '';
  const { wrap, close } = planSheet(`<div class="why-head"><h2>MY WHY</h2>${w ? '<button type="button" data-why-edit><i class="ph ph-pencil-simple" aria-hidden="true"></i>Edit</button>' : ''}</div>
    <div class="why-body">${w ? `<p class="why-view">“${esc(w)}”</p><p class="why-by">${first ? '— ' + esc(first) : ''}</p>` : '<p class="ss-sub" style="text-align:center">You haven’t written it yet. It’s the last part of the “Know your why” training.</p>'}</div>
    <button class="pl-go" type="button" data-close>Back to work</button>`, 'why-wrap');
  const ed = wrap.querySelector('[data-why-edit]');
  if (ed) ed.onclick = (e) => {
    e.stopPropagation(); haptic('tap'); ed.remove();
    const body = wrap.querySelector('.why-body');
    body.className = 'why-body why-edit';
    body.innerHTML = `<textarea maxlength="280" aria-label="My why"></textarea><small></small><button class="pl-go" type="button" data-why-save>Save my why</button>`;
    const ta = body.querySelector('textarea'), note = body.querySelector('small'), save = body.querySelector('[data-why-save]');
    ta.value = basicsWhy(); ta.focus();
    const sync = () => { const t = ta.value.trim(); save.disabled = t.length < WHY_MIN || t === basicsWhy(); note.textContent = t.length < WHY_MIN ? 'A real one. At least a sentence.' : ''; };
    ta.oninput = sync; sync();
    wrap.querySelector('button[data-close]').textContent = 'Cancel';
    save.onclick = (ev) => {
      ev.stopPropagation(); const t = ta.value.trim(); if (t.length < WHY_MIN) return;
      save.disabled = true; save.textContent = 'Saving…';
      basicsSaveWhy(t).then(() => { haptic('success'); close(); setTimeout(openWhy, 340); })
        .catch(err => { save.disabled = false; save.textContent = 'Save my why'; note.textContent = (err && err.message) || 'Could not save. Try again.'; });
    };
  };
  return { wrap, close };
}
// Home base belongs to solo.js; the plaque is added when its room opens, on the wall at the top left
if (APP && APP.me.solo) appSafe('why plaque', () => {
  const phone = $('phone'); if (!phone) return;
  new MutationObserver(() => {
    const hb = phone.querySelector(':scope > .hb'); if (!hb || hb.querySelector('.why-plaque')) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'why-plaque'; b.setAttribute('aria-label', 'My why');
    b.innerHTML = '<b>MY WHY</b><span></span>';
    b.addEventListener('click', (e) => { e.stopPropagation(); haptic('tap'); openWhy(); });
    hb.appendChild(b); whyPlaqueRefresh();
  }).observe(phone, { childList:true });
});

// ---- put the neighborhood on the street ----
if (APP && basicsOn() && !(APP.features.companyLessons && APP.lessons && APP.lessons.length)) appSafe('sales basics', () => {
  const done = new Set(APP.doneLessons || []);
  // in order, no skipping: each training opens once the one before it is passed. A "vet" level would open every
  // door and the boss at once (normalizePath, bossStatus), so Sales Basics treats every rep as a rookie.
  if (ME.level === 'vet') ME.level = 'rookie';
  let open = true;
  const subs = BASICS.map((l, k) => {
    const status = done.has(l.id) ? 'done' : open ? 'active' : 'locked';
    if (status !== 'done') open = false;
    return { id:l.id, title:`${k + 1}. ${l.title}`, description:null, status, video:{ type:'chad', url:null, duration:l.mins * 60 }, quiz:l.quiz, passMark:2 };
  });
  categories.splice(0, categories.length, { title:BASICS_UNIT, meta:`${BASICS.length} trainings`, subs });
  // the name screen's porch heckler is the Intro boss: keep his look before the bosses go, or the name screen
  // throws and Next never wires up (a new Free rep was stuck there)
  const heckLook = BOSSES['Intro'] && BOSSES['Intro'].look;
  Object.keys(BOSSES).forEach(k => delete BOSSES[k]);
  BOSSES[BASICS_UNIT] = BASICS_BOSS;
  if (heckLook && typeof heckle === 'function') { const baseHeckle = heckle; heckle = function(name){ BOSSES['Intro'] = { look:heckLook }; try { baseHeckle(name); } finally { delete BOSSES['Intro']; } }; }
  APP.labOpen = true;
  const banner = $('solo-banner'); if (banner) banner.remove();      // "the Lab opens when you join a company" no longer holds
});

// ---- after the boss: Chad admits that's all he's got ----
// Sales Basics is the free taste, not SLAB's real training. Once Dana is beaten, Chad says so and points at Pro.
function basicsChadSignOff(){
  if (!APP || !chadOn() || typeof planSheet !== 'function' || (typeof planIsPro === 'function' && planIsPro())) return;
  const { wrap, close } = planSheet(`
    <h2>Yeah... that’s all I got, dude.</h2>
    <p class="ss-sub">Real talk: I’m no expert. That was the basics, the stuff every rookie needs. If you actually want to level up your game, you need the real guys.</p>
    <div class="pl-list">
      <div><i class="ph-fill ph-chats-circle" aria-hidden="true"></i><span>Marshall Hawkes’ AI coach, as many questions as you want</span></div>
      <div><i class="ph-fill ph-lock-open" aria-hidden="true"></i><span>The whole Vault: full days of top reps on real doors</span></div>
      <div><i class="ph-fill ph-crown-simple" aria-hidden="true"></i><span>The Pro neighborhoods: objections, smokescreens, working your area</span></div>
    </div>
    <button class="pl-go" id="chad-signoff-go" type="button">Level up with SLAB Pro</button>
    <button class="pl-fine" type="button" data-close style="display:block;width:100%;margin-top:10px;background:none;border:0;color:inherit;cursor:pointer">Later</button>`, 'chad-signoff');
  wrap.querySelector('#chad-signoff-go').addEventListener('click', () => { haptic('tap'); close(); setTimeout(() => openGoPro('You beat Sales Basics.'), 340); });
}

// ---- the Vault opens when the boss falls ----
// A Free rep earns the Vault by finishing Sales Basics: all seven trainings, then Dana. Until then the Vault's
// own lock screen stays up (the page checks audioUnlockXP in several places, so we raise that out of reach
// and reword what it says). Pro reps and reps on a company are not held to this.
// Duncan 2026-12-17: the intro asks Rookie or Vet (soloLevel(), first-login thread, PR #175). Rookies pass every
// training and beat the boss; Vets pass one training. No answer yet counts as Rookie.
const BASICS_VAULT_XP = 1e9;
const basicsIsVet = () => { try { return typeof soloLevel === 'function' && soloLevel() === 'vet'; } catch (e) { return false; } };
const basicsDone = () => categories[0].subs.filter(s => s.status === 'done').length;
const basicsVaultLocked = () => !!(APP && basicsOn() && PLAN && PLAN.plan === 'free' && categories[0] && categories[0].title === BASICS_UNIT
  && (basicsIsVet() ? basicsDone() < 1 : !bossBeaten[BASICS_UNIT]));
const BASICS_VAULT_LINE_ROOKIE = 'Beat the Sales Basics boss to open the Vault.';
const BASICS_VAULT_LINE_VET = 'Pass one Sales Basics training to open the Vault.';
const basicsVaultLine = () => basicsIsVet() ? BASICS_VAULT_LINE_VET : BASICS_VAULT_LINE_ROOKIE;
if (APP && basicsOn()) appSafe('basics vault gate', () => {
  let was = basicsVaultLocked();
  const baseLocks = applyLockStates;
  applyLockStates = function(){
    const locked = basicsVaultLocked();
    audioUnlockXP = locked ? BASICS_VAULT_XP : (isVet() ? 0 : APP.features.vaultUnlockXp);
    baseLocks();
    if (locked) {
      const subs = categories[0].subs, n = subs.filter(s => s.status === 'done').length;
      const bar = $('recordings-lock-bar'), label = $('recordings-lock-xp');
      if (bar) bar.style.width = Math.round(n / (subs.length + 1) * 100) + '%';
      if (basicsIsVet()) {
        if (bar) bar.style.width = '0%';
        if (label) label.textContent = 'Vet: pass 1 training to open it';
      } else if (label) label.textContent = n < subs.length ? `${n} / ${subs.length} trainings, then the boss` : 'Trainings done. Beat the boss.';
    }
    if (was && !locked) {
      const won = !!bossBeaten[BASICS_UNIT];
      showToast(won ? 'You beat Sales Basics. The Vault is open' : 'Training passed. The Vault is open', 'ph-lock-open');
      try { applyVaultLock(); } catch (e) {}
      if (won) setTimeout(basicsChadSignOff, 1800);
    }
    was = locked;
  };
  const baseToast = showToast;
  showToast = function(text, icon){ return baseToast(basicsVaultLocked() && /The Vault opens at/.test(String(text)) ? basicsVaultLine() : text, icon); };
  // the plan can arrive or change after boot (a rep goes Pro, an admin flips the test switch)
  const baseChad = chadApply;
  chadApply = function(){ const r = baseChad.apply(this, arguments); try { applyLockStates(); applyVaultLock(); } catch (e) {} return r; };
  // a boss win does not always pay XP (a rematch), so check again whenever a fight closes
  document.addEventListener('click', () => { if (was) setTimeout(() => { try { if (!basicsVaultLocked()) applyLockStates(); } catch (e) {} }, 600); }, true);
  // Rookie or Vet picked in the intro, or arriving from the server
  document.addEventListener('slab:soloLevel', () => { try { applyLockStates(); applyVaultLock(); } catch (e) {} });
  applyLockStates(); try { applyVaultLock(); } catch (e) {}

  // ---- the welcome tour, for a rep whose coach is Chad ----
  const swap = (sel, fn) => { const t = TOUR.find(x => x.sel === sel); if (!t) return; const base = Object.getOwnPropertyDescriptor(t, 'text'); const get = () => (base.get ? base.get.call(t) : base.value);
    Object.defineProperty(t, 'text', { configurable:true, get(){ return fn(get()); }, set(){ /* the coach's name is filled in elsewhere; ours is worked out when read */ } }); };
  swap('#xp-pill', (b) => chadOn() ? 'This is your XP. Every training, quiz and boss adds to it, and more XP unlocks more gear.' : b);
  swap('#vx .vx-reps', (b) => basicsVaultLocked() ? 'This is the Vault: real pitches, full days of top reps knocking doors. ' + basicsVaultLine() : chadOn() ? 'This is the Vault: real pitches, full days of top reps knocking doors. Pick a rep and listen door by door while you drive.' : b);
  swap('.nav-marshall', (b) => chadOn() ? 'Tap Chad to text him a question. He knows the basics and you get three a day. Marshall answers in Pro.' : b);
  swap('.navbtn[data-page="library"]', () => 'The Lab is your Sales Basics street: seven trainings with Chad, then a boss fight. More neighborhoods open with Pro.');
});

// ============ ZAK IN THE VAULT (solo reps) ============
// Zak Kornfeld gets a card in every solo rep's Vault, beside the other top reps. His recorded days unlock by plan:
// Free hears his first day, Pro his first 10, and the Zak Pak (an add-on, not sold yet) every one of them.
// Until his recordings are loaded, the card says they're coming. His days are found by name, whatever id the
// server gives him; a Zak Pak rep is marked by PLAN.zakPak (or 'zak' in PLAN.addons) once the server sends it.
const ZAK_FREE_DAYS = 1, ZAK_PRO_DAYS = 10;
const zakPakOwned = () => !!(PLAN && (PLAN.zakPak || (Array.isArray(PLAN.addons) && PLAN.addons.includes('zak'))));
const zakDayLimit = () => zakPakOwned() ? Infinity : planIsPro() ? ZAK_PRO_DAYS : ZAK_FREE_DAYS;
let zakVaultId = null;
const zakDayOpen = (dayId) => {
  const d = VX.reps.find(r => r.id === dayId); if (!d || !zakVaultId || d.who !== zakVaultId) return true;
  return vxDaysOf(zakVaultId).findIndex(x => x.id === dayId) < zakDayLimit();
};
function zakPakPitch(){
  haptic('wrong');
  if (!planIsPro()) { openGoPro('Pro opens 10 of Zak’s days. The Zak Pak opens all of them.'); return; }
  planSheet(`<h2>The Zak Pak</h2><p class="ss-sub">Pro opens Zak’s first ${ZAK_PRO_DAYS} days. Every day he ever recorded, his live sales and his old Sunday trainings come with the Zak Pak, an add-on to Pro. It’s on the way.</p>
    <button class="pl-go" type="button" data-close>Got it</button>`, 'zak-pak');
}
if (APP && APP.me && APP.me.solo && PLAN && typeof VX !== 'undefined' && typeof ZK_COACH_SHEET === 'string' && ZK_COACH_SHEET.startsWith('data:image')) appSafe('zak in the vault', () => {
  if (VX.people === VX.reps) VX.people = VX.reps.slice();
  let p = VX.people.find(x => /^zak\b/i.test(String(x.name)));
  if (!p) VX.people.push(p = { id:'zak', name:'Zak Kornfeld', ini:'ZK', color:'#FF7A1A' });
  zakVaultId = p.id;
  buildAvatarFrames(ZK_COACH_SHEET).then(f => { avatarFrames.zakVault = f; try { vxRenderDays(); } catch (e) {} }).catch(() => {});
  VX_AVK[p.id] = 'zakVault'; VX_TAG[p.id] = VX_TAG[p.id] || '2x Golden Door Winner';
  const baseDays = vxRenderDays;
  vxRenderDays = function(){
    baseDays();
    if (vxRepOpen || vxDaysOf(zakVaultId).length) return;
    const card = document.querySelector(`#vx-days .vx-rc[data-rep="${zakVaultId}"]`); if (!card) return;
    const sm = card.querySelector('small'); if (sm) sm.textContent = 'Days coming soon';
    card.onclick = () => { haptic('tap'); showToast('Zak’s recorded days are on the way', 'ph-headphones'); };
  };
  const baseOpen = vxOpenDay;
  vxOpenDay = function(rid, n, t){ if (!zakDayOpen(rid)) return zakPakPitch(); return baseOpen(rid, n, t); };
  const basePass = vxPass;
  vxPass = function(c){ return zakDayOpen(c.rep) && basePass(c); };
  const baseRep = vxRenderRep;
  vxRenderRep = function(el, rid){
    baseRep(el, rid);
    if (rid !== zakVaultId || zakPakOwned()) return;
    el.querySelectorAll('.vx-day[data-day]').forEach(d => {
      if (zakDayOpen(d.dataset.day) || d.classList.contains('pro-locked')) return;
      d.classList.add('pro-locked');
      d.insertAdjacentHTML('beforeend', '<span class="pro-tag"><i class="ph-fill ph-lock-simple" aria-hidden="true"></i>ZAK PAK</span>');
      d.onclick = (e) => { e.stopPropagation(); zakPakPitch(); };
    });
  };
});
