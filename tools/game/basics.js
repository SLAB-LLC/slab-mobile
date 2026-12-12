// ============ SALES BASICS: THE FREE NEIGHBORHOOD ============
// A rep with no company gets one street: seven trainings and a boss, the basics of the SLAB door-to-door
// guide (pest control). Each training is Chad presenting a slideshow: he rolls in, the slide builds, he
// says his piece. It is drawn by the page, so there is no video to host. A quiz follows, like any lesson.
// The lessons are plain data (BASICS) so the neighborhood UI can draw them however it likes; today they
// run on the street every company's lessons use. Pro neighborhoods are listed in SLAB_HOODS with no
// lessons yet. Shown to solo reps once plans are visible to them (APP.plan; src/game/boot.ts PLANS_LIVE).

const BASICS_UNIT = 'Sales Basics';
const BASICS = [
  { id:'basics-1', title:'Win by a nose', mins:2,
    slides:[
      { h:'WIN BY A NOSE', icon:'ph-flag-checkered', pts:['The winning horse is a nose faster', 'It takes home about 10x the prize'], say:'Listen up, rook. The top guy on the board isn’t ten times better than you. He’s a nose better. In everything.' },
      { h:'SMALL EDGE, BIG GAP', icon:'ph-chart-line-up', pts:['A little better at each step', 'The edges stack up all summer'], say:'A little better opener. A little better close. One more hour. Stack that for four months and it’s not even close.' },
      { h:'MORE DOORS, MORE SALES', icon:'ph-door-open', pts:['It’s a numbers game', 'Work every scheduled hour, at minimum'], say:'More doors, more conversations, more sales. That’s it. That’s the secret. You’re welcome.' },
      { h:'ONE EXTRA HOUR', icon:'ph-clock-countdown', pts:['1 extra hour a day', '= about 100 extra hours a summer'], say:'Top reps knock one to three hours past everybody else. One extra hour a day is a hundred hours by August.' },
      { h:'THERE IS NO “PRIME TIME”', icon:'ph-sun-horizon', pts:['Mornings make you the rep the street has seen', 'Hard work beats talent that won’t work'], say:'Don’t wait for the perfect hour, bro. The guy out at 10 a.m. is the guy the whole street already knows.' },
    ],
    quiz:[
      { q:'What does "win by a nose" mean for a sales rep?', o:['Top reps are only a little better in each area, and it adds up', 'Top reps are naturally gifted', 'You only need one great skill'], a:0, e:'Small edges in every part of the job compound into a huge gap.' },
      { q:'About how many extra hours does one more hour a day add over a summer?', o:['20', '100', '400'], a:1, e:'One extra hour a day is roughly 100 hours over a summer.' },
      { q:'When is "prime time" to sell?', o:['Only after 5 pm', 'Only on Saturdays', 'There isn’t one. Work the hours'], a:2, e:'Every hour counts. Morning knocking also makes you the visible rep in the neighborhood.' },
    ] },
  { id:'basics-2', title:'Know your why', mins:2,
    slides:[
      { h:'KNOW YOUR WHY', icon:'ph-compass', pts:['When your mind wanders, ask:', '“Why does it matter that I stay focused right now?”'], say:'Door forty. It’s hot. Nobody’s home. This is where your why does the knocking for you.' },
      { h:'PICTURE IT', icon:'ph-binoculars', pts:['Who are you in 10 years?', 'What does that life look like?'], say:'Mine’s a lake house and a second Segway. Yours can be whatever. But you gotta see it.' },
      { h:'PAIN MOVES PEOPLE', icon:'ph-fire', pts:['Avoiding pain motivates more than chasing pleasure', 'Remember what you’re working to get away from'], say:'Think about what you don’t want. Debt. Minimum wage. Moving back in with your mom. Now go knock.' },
      { h:'MARATHON, NOT A SPRINT', icon:'ph-person-simple-run', pts:['Willpower runs out. Habits don’t', 'Track your sales per hour'], say:'Nobody wins the summer in one day. Build the habits in week one and let them carry you.' },
      { h:'MAKE AUGUST YOUR BEST MONTH', icon:'ph-calendar-check', pts:['Raise your goal when you outgrow it', 'July and August separate great from good'], say:'By August you’ve done the pitch a thousand times. Everybody else is tired. That’s when you eat.' },
    ],
    quiz:[
      { q:'Your focus is slipping at the doors. What does the guide say to ask yourself?', o:['“How many doors are left?”', '“Why is it important for me to stay focused right now?”', '“Who else is selling today?”'], a:1, e:'Come back to your why. It’s what keeps you knocking.' },
      { q:'Why build habits early in the summer?', o:['Willpower is finite, so habits have to carry you', 'Managers check in week one', 'Habits matter less later on'], a:0, e:'Willpower runs out. Good habits keep working when it does.' },
      { q:'Which months separate great reps from good ones?', o:['May and June', 'July and August', 'The first two weeks'], a:1, e:'Make August your best month. To increase output, increase input.' },
    ] },
  { id:'basics-3', title:'First impressions', mins:2,
    slides:[
      { h:'15 SECONDS', icon:'ph-timer', pts:['That’s your first impression', 'The goal: earn the next 20 seconds'], say:'You get fifteen seconds, rook. They decide if you’re shady before you finish saying your name.' },
      { h:'CREATE YOUR OFFICE', icon:'ph-house-line', pts:['Knock, then step back a few feet', 'Stand at an angle, off the hinge side of the screen door'], say:'Knock and back up. Nobody likes a dude in their doorway. Stand at an angle so you can point at the neighbors.' },
      { h:'SHOW THE LOGO', icon:'ph-identification-badge', pts:['Let them see the logo on your shirt', 'It tells them you’re legit'], say:'Logo out, chest up. You’re a professional. You just also happen to look this good.' },
      { h:'EYE CONTACT', icon:'ph-eye', pts:['About 3 seconds while you introduce yourself', 'Glance at your logo when you say the company, then back'], say:'Three seconds of eye contact on the intro. Not ten. Ten is how you get the cops called.' },
      { h:'SMILE AND NOD', icon:'ph-smiley', pts:['Smile like a pro, not like you’re desperate', 'Nod slightly when you want a yes'], say:'Smile. Nod when you ask. They nod back and don’t even know why. It’s basically a superpower.' },
    ],
    quiz:[
      { q:'After you knock, where do you stand?', o:['Right at the door so they can hear you', 'A few feet back, at an angle, on the non-hinge side of the screen door', 'At the bottom of the driveway'], a:1, e:'Step back and stand at an angle. It’s inviting, and you can point to the neighbors and the house.' },
      { q:'How long do you hold eye contact while you introduce yourself?', o:['About 3 seconds', '10 seconds or more', 'Avoid eye contact'], a:0, e:'About three seconds. Longer starts to feel off-putting.' },
      { q:'What is the goal of your first 15 seconds?', o:['Get to the price', 'Earn the next 20 seconds', 'List every service'], a:1, e:'Earn more time. The more time they give you, the more likely you close.' },
    ] },
  { id:'basics-4', title:'How you sound', mins:2,
    slides:[
      { h:'HOW YOU SAY IT', icon:'ph-waveform', pts:['Volume, speed, pauses and tone', 'They change what your words mean'], say:'Okay this one hurts me personally. It’s not just what you say. It’s how you say it.' },
      { h:'TURN IT DOWN', icon:'ph-speaker-low', pts:['Confident people don’t need to be loud', 'Speak a little softer and they lean in'], say:'The loud salesman is a stereotype. Allegedly. Go a little softer and they have to pay attention.' },
      { h:'SLOW IT DOWN', icon:'ph-gauge', pts:['Nervous reps talk fast', 'Cut the “um”, “like” and “so”'], say:'New guys talk like they’re late for something. Slow down. Slow sounds like you’ve done this before.' },
      { h:'SAY THIS, NOT THAT', icon:'ph-swap', pts:['“Take care of”, not “sign you up”', '“Products” and “treat”, not “chemicals” and “spray”'], say:'Words matter, king. Nobody wants chemicals sprayed. Everybody wants their home taken care of.' },
      { h:'BE ASSUMPTIVE', icon:'ph-check-circle', pts:['Talk like they’re already getting it done', 'Don’t go quiet at the end. Roll into “What was your first name?”'], say:'Don’t finish your pitch and stare at them. Silence is a yes-or-no question. Keep it moving and grab their name.' },
    ],
    quiz:[
      { q:'What does talking fast usually tell the customer?', o:['You’re busy and important', 'You’re nervous', 'You know the product well'], a:1, e:'Nervous reps talk fast. Slowing down helps the customer relax and listen.' },
      { q:'Which phrase does the guide want you to use?', o:['“Sign you up”', '“Spray the chemicals”', '“Take care of”'], a:2, e:'Say take care of, products and treat. They land softer than sign up, chemicals and spray.' },
      { q:'You’ve finished explaining the service. What now?', o:['Pause and wait for their answer', 'Keep going and start the agreement: “What was your first name?”', 'Ask “So what do you think?”'], a:1, e:'A pause asks yes or no, and most people say no. Assume the sale and move to the next step.' },
    ] },
  { id:'basics-5', title:'Before you knock, and the opener', mins:3,
    slides:[
      { h:'THE SIX STEPS', icon:'ph-list-numbers', pts:['Engage · Bandwagon · Golden question', 'Build value · Close · Resolve concerns'], say:'Every sale is the same six steps. Today’s the first one. Don’t skip ahead, I see you.' },
      { h:'BEFORE YOU KNOCK', icon:'ph-magnifying-glass', pts:['Look for ants, webs and wasp nests on the walk up', 'Use what you see in your intro'], say:'Scout the house on the way up. Ant hill by the driveway? That’s your opener, bro. Free material.' },
      { h:'ENGAGE', icon:'ph-hand-waving', pts:['“Hey, you’re the homeowner, right?”', '“I’m ___ with ___. Did any of your neighbors tell you what’s going on?”'], say:'First ten seconds make or break it. Be a real person. Say who you are and get them talking.' },
      { h:'WHY YOU’RE KNOCKING', icon:'ph-megaphone', pts:['“The reason I’m knocking on your door...”', 'You’re the messenger, not the salesman'], say:'Respect their time. Tell them why you’re on their porch before they have to ask.' },
      { h:'NAME DROP. REAL NAMES ONLY', icon:'ph-users-three', pts:['Someone you just sold, then a current customer', 'Never invent a neighbor'], say:'“I was just over at the Johnsons’.” Only if you were. Fake a neighbor and you deserve the door slam.' },
    ],
    quiz:[
      { q:'What should you do on the walk up to the door?', o:['Check your phone', 'Look for signs of pests you can use in your intro', 'Rehearse the price'], a:1, e:'Ants on the walkway, webs, wasp nests in the eaves: use what you see to open.' },
      { q:'Which opener matches the guide?', o:['“Do you have a minute to talk?”', '“Hey, you’re the homeowner, right? I’m ___ with ___.”', '“Are you interested in pest control?”'], a:1, e:'Confirm the homeowner, say who you are, then why you’re there. Never ask closed questions that give an easy no.' },
      { q:'When is it okay to name-drop a neighbor?', o:['Only when it’s true: a real customer or someone you really spoke with', 'Any time, it builds trust', 'Never'], a:0, e:'Never invent a neighbor or imply someone is a customer when they aren’t.' },
    ] },
  { id:'basics-6', title:'Bandwagon and the golden question', mins:3,
    slides:[
      { h:'BANDWAGON', icon:'ph-users-four', pts:['People trust what their street is doing', '“The reason the Johnsons went with us is...”'], say:'Nobody wants to be first. Everybody wants to be next. Tell them who’s already in.' },
      { h:'KEEP IT HONEST', icon:'ph-seal-check', pts:['Never give false information to get a sale', 'Real neighbors, real reasons'], say:'Real ones only. One lie on a street and the whole street knows by dinner.' },
      { h:'THE GOLDEN QUESTION', icon:'ph-currency-circle-dollar', pts:['“How much is it?”', 'It means they’re interested'], say:'When they ask the price, that’s not an objection, rook. That’s the door opening.' },
      { h:'DON’T BLURT THE NUMBER', icon:'ph-hand-palm', pts:['Answer with a question first', '“Good question. Have you had pest control before?”'], say:'Say a number now and that’s all they hear. Ask if they’ve had pest control before. Then explain how it works.' },
      { h:'THEN THE PRICE', icon:'ph-tag', pts:['Explain the service: once a season, four times a year', 'Then the price, with today’s reason to act'], say:'Value first. Price second. Flip the order and you’re just a guy saying numbers on a porch.' },
    ],
    quiz:[
      { q:'What is the bandwagon step?', o:['Offering a group discount', 'Building trust by showing that their neighbors use you', 'Riding with your team to the area'], a:1, e:'People trust what their street is already doing. Use real neighbors.' },
      { q:'The customer asks “How much is it?” What does that tell you?', o:['They’re about to say no', 'They’re interested', 'You talked too long'], a:1, e:'It’s the golden question. It shows interest and gives you the chance to build value.' },
      { q:'How do you answer the golden question?', o:['Give the price right away', 'Say you’ll get to it later', 'With a question first, like “Have you had pest control before?”'], a:2, e:'Don’t blurt a number. Explain how the service works so they hear value before price.' },
    ] },
  { id:'basics-7', title:'Build value and ask for the sale', mins:3,
    slides:[
      { h:'FEATURES AND BENEFITS', icon:'ph-gift', pts:['Say what you’ll do, then why it matters', '“What this means to you is...”'], say:'“We sweep the eaves” means nothing. “No more wasps by your front door” means something.' },
      { h:'PICK THREE', icon:'ph-number-circle-three', pts:['The three features that matter for this house', 'Confused or bored customers don’t buy'], say:'Three things. Not twelve. The longer you talk, the more they think about dinner.' },
      { h:'OWN IT', icon:'ph-user-focus', pts:['Say “I”, “me” and “my”', '“I need to treat around the base of the house...”'], say:'They’re buying you, bro. Not “the tech.” Say “I need to treat this” and watch them nod.' },
      { h:'ASK FOR THE SALE', icon:'ph-handshake', pts:['Give a choice of two times', '“Would 4 to 6 or 5 to 7 work better?”'], say:'Don’t ask “so what do you think?” You’ll get “let me think about it.” Give them two times and let them pick.' },
      { h:'EVERYONE IS A NO AT FIRST', icon:'ph-repeat', pts:['Most sales take four or five asks', 'After each key point: “Does that make sense?”'], say:'First ask is almost always a no. That’s normal. Stay cool, add value, ask again. Now go fight the boss.' },
    ],
    quiz:[
      { q:'Which line sells a benefit instead of a feature?', o:['“We sweep the eaves.”', '“We use a backpack sprayer.”', '“We knock down the nests, so wasps stop building by your front door.”'], a:2, e:'Say what you’ll do, then what it means to them.' },
      { q:'How many features should you focus on at a door?', o:['Every one you offer', 'The three that matter most for that home', 'Only the price'], a:1, e:'Keep it simple. Customers don’t buy what they don’t understand.' },
      { q:'Which close does the guide recommend?', o:['“So what do you think?”', '“Would 4 to 6 or 5 to 7 work better?”', '“Do you want to think about it?”'], a:1, e:'A choice close assumes the sale and respects their schedule. Most sales take four or five asks.' },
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
      { t:'I need to treat the foundation all the way around and knock down the nests in your eaves. What this means to you is the ants and wasps stay outside, all year.', tier:'best' },
      { t:'We sweep the eaves, spray the perimeter, granulate the yard, treat inside, the garage, the attic...', tier:'ok' },
      { t:'We spray chemicals around the house to kill everything.', tier:'bad' } ],
      tip:'Pick the features that matter for her house, say “I”, and finish with what it means to her.' },
    { say:'Hmm. I should probably talk to my husband first.', o:[
      { t:'Totally get it. What do you think he’d want to know? I’m taking care of the Parkers tomorrow. Would 4 to 6 or 5 to 7 work better for you?', tier:'best' },
      { t:'No problem. When would be a good time to come back?', tier:'ok' },
      { t:'This deal is gone tomorrow, so you need to decide now.', tier:'bad' } ],
      tip:'That was a real objection, and you just met the hardest part of the job. Handling objections is a whole set of neighborhoods in Pro.' },
  ] };

// The neighborhoods, for whoever draws them (see the hand-off note). Lessons are filled in as they are written.
window.SLAB_HOODS = [
  { id:'basics', name:BASICS_UNIT, theme:'suburb', plan:'free', industry:'pest', soon:false, lessons:BASICS.map(l => ({ id:l.id, title:l.title, mins:l.mins })), boss:{ id:'basics-boss', name:BASICS_BOSS.name } },
  ...[['mindset', 'Mindset'], ['body-language', 'Body language'], ['tone', 'Tone and delivery'], ['area', 'Working your area'], ['objections-price', 'Objections: price'], ['objections-spouse', 'Objections: the spouse'], ['objections-competitor', 'Objections: already have a company'], ['objections-diy', 'Objections: I do it myself'], ['smokescreens', 'Smokescreens'], ['switchovers', 'Switchovers'], ['closing', 'Closing and keeping the sale'], ['pest-school', 'Pest control school'], ['top-pitches', 'Top rep pitches']]
    .map(([id, name]) => ({ id, name, theme:null, plan:'pro', industry:'pest', soon:true, lessons:[], boss:null })),
];

function basicsOn(){ return !!(APP && APP.me.solo && PLAN); }
const basicsById = (id) => BASICS.find(l => l.id === id);

// ---- the training: Chad and his slideshow ----
document.head.insertAdjacentHTML('beforeend', `<style>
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
  .ct-floor{ position:absolute; left:0; right:0; bottom:0; height:56px; background:linear-gradient(#1d1d22, #17171b); border-top:2px solid #2a2a30; }
  .ct-chad{ position:absolute; bottom:24px; left:0; width:150px; height:122px; image-rendering:pixelated; transition:transform .9s cubic-bezier(.4,0,.3,1); z-index:2; }
  .ct-say{ position:absolute; left:140px; right:12px; bottom:58px; min-height:58px; padding:9px 11px; border-radius:12px 12px 12px 2px; background:#26262c; color:#f3f2ee; font:500 13px/1.35 'Barlow', sans-serif; z-index:3; transition:left .5s, right .5s; }
  .ct-say.flip{ left:12px; right:140px; border-radius:12px 12px 2px 12px; }
  .ct-bar{ position:absolute; left:14px; right:14px; bottom:14px; display:flex; gap:5px; z-index:3; }
  .ct-bar i{ flex:1; height:4px; border-radius:2px; background:rgba(255,255,255,.16); } .ct-bar i.on{ background:#F4711E; }
  .ct-tap{ position:absolute; right:14px; bottom:26px; font:700 10px/1 'Courier Prime', monospace; letter-spacing:.14em; color:rgba(255,255,255,.45); z-index:3; }
  .ct-end{ position:absolute; inset:0; z-index:5; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; background:rgba(12,12,15,.88); color:#f3f2ee; font:700 16px/1.3 'Barlow', sans-serif; text-align:center; }
  .ct-end button{ border:0; border-radius:10px; padding:10px 16px; background:#26262c; color:#f3f2ee; font:600 13px/1 'Barlow', sans-serif; cursor:pointer; }
</style>`);

function basicsPlay(host, ref, onDone){
  const data = basicsById(ref.id); if (!data || !host) return;
  host.classList.add('ct');
  host.innerHTML = `<div class="ct-screen"><div class="ct-h"></div><div class="ct-pts"></div><i class="ph-fill ct-ico" aria-hidden="true"></i><div class="ct-n"></div></div>
    <div class="ct-floor"></div><canvas class="ct-chad" width="168" height="136" aria-hidden="true"></canvas>
    <div class="ct-say" aria-live="polite"></div><div class="ct-tap">TAP ▸</div><div class="ct-bar">${data.slides.map(() => '<i></i>').join('')}</div>`;
  const cv = host.querySelector('.ct-chad'), say = host.querySelector('.ct-say');
  const look = { ...CHAD_LOOK, ride:'segway' };
  let i = -1, x = 0, flip = false, talking = false, tick = 0, typing = null, moving = false, dead = false;
  const draw = () => {
    if (dead) return;
    const mood = talking && tick % 2 ? 'shout' : 'happy';
    if (chadBody || chadSeg.front) {
      if (cv.width !== 336) { cv.width = 336; cv.height = 272; cv.style.imageRendering = 'auto'; cv.style.width = '180px'; cv.style.height = '146px'; }
      const g = cv.getContext('2d'); g.clearRect(0, 0, 336, 272);
      chadRide(g, 168, 268 + (!moving && talking && tick % 2 ? -3 : 0), chadSeg.front ? 2.95 : 3.05, { dir: flip ? -1 : 1, moving, T: tick * 170 });
      return;
    }
    try { drawSprite(cv, look, { pose: moving ? 'side-' + (tick % 2) : 'idle', mood, flip: moving && flip, ride:true, bob: moving ? 0 : (tick % 4 === 0 ? 1 : 0) }); } catch (e) { drawSprite(cv, CHAD_LOOK, { mood }); }
  };
  const loop = setInterval(() => { if (!document.contains(host) || !host.classList.contains('ct')) { dead = true; clearInterval(loop); clearInterval(typing); return; } tick++; draw(); }, 170);
  const type = (text) => {
    clearInterval(typing); say.textContent = ''; talking = true;
    let n = 0;
    typing = setInterval(() => { n += 2; say.textContent = text.slice(0, n); if (n >= text.length) { clearInterval(typing); typing = null; talking = false; } }, reduceMotion ? 1 : 28);
  };
  const show = (n) => {
    i = n;
    const s = data.slides[i], w = host.clientWidth || 340;
    host.querySelector('.ct-h').textContent = s.h;
    host.querySelector('.ct-pts').innerHTML = s.pts.map(p => `<div class="ct-pt">${esc(p)}</div>`).join('');
    const ico = host.querySelector('.ct-ico'); ico.className = 'ph-fill ct-ico ' + s.icon;
    host.querySelector('.ct-n').textContent = `${i + 1} / ${data.slides.length}`;
    host.querySelectorAll('.ct-bar i').forEach((b, k) => b.classList.toggle('on', k <= i));
    // Chad rolls to the other side of the room on every slide
    const right = i % 2 === 1, to = right ? w - 148 : -2;
    flip = to < x; moving = !reduceMotion && Math.abs(to - x) > 4; x = to;
    cv.style.transform = `translateX(${x}px)`;
    say.classList.toggle('flip', right); say.textContent = '';
    setTimeout(() => { if (dead || i !== n) return; moving = false; type(s.say); }, moving ? 900 : 60);
    host.querySelectorAll('.ct-pt').forEach((p, k) => setTimeout(() => p.classList.add('in'), 350 + k * 550));
    setTimeout(() => ico.classList.add('in'), 500);
    haptic('tap');
  };
  const end = () => {
    onDone();
    const e = document.createElement('div'); e.className = 'ct-end';
    e.innerHTML = '<div>That’s the training, rook.<br>Quiz time.</div><button type="button">Watch it again</button>';
    e.querySelector('button').onclick = (ev) => { ev.stopPropagation(); e.remove(); show(0); };
    host.appendChild(e);
  };
  host.onclick = () => {
    if (host.querySelector('.ct-end')) return;
    if (typing) { clearInterval(typing); typing = null; talking = false; say.textContent = data.slides[i].say; host.querySelectorAll('.ct-pt, .ct-ico').forEach(p => p.classList.add('in')); return; }
    if (moving) return;
    if (i >= data.slides.length - 1) end(); else show(i + 1);
  };
  draw(); show(0);
}

// ---- put the neighborhood on the street ----
if (APP && basicsOn() && !(APP.features.companyLessons && APP.lessons && APP.lessons.length)) appSafe('sales basics', () => {
  const done = new Set(APP.doneLessons || []);
  let open = true;
  const subs = BASICS.map(l => {
    const status = done.has(l.id) ? 'done' : open ? 'active' : 'locked';
    if (status === 'active') open = false;
    return { id:l.id, title:l.title, description:null, status, video:{ type:'chad', url:null, duration:l.mins * 60 }, quiz:l.quiz, passMark:2 };
  });
  categories.splice(0, categories.length, { title:BASICS_UNIT, meta:`${BASICS.length} trainings`, subs });
  Object.keys(BOSSES).forEach(k => delete BOSSES[k]);
  BOSSES[BASICS_UNIT] = BASICS_BOSS;
  APP.labOpen = true;
  const banner = $('solo-banner'); if (banner) banner.remove();      // "the Lab opens when you join a company" no longer holds
});

// ---- the Vault opens when the boss falls ----
// A Free rep earns the Vault by finishing Sales Basics: all seven trainings, then Dana. Until then the Vault's
// own lock screen stays up (the page checks audioUnlockXP in several places, so we raise that out of reach
// and reword what it says). Pro reps and reps on a company are not held to this.
const BASICS_VAULT_XP = 1e9;
const basicsVaultLocked = () => !!(APP && basicsOn() && PLAN && PLAN.plan === 'free' && categories[0] && categories[0].title === BASICS_UNIT && !bossBeaten[BASICS_UNIT]);
const BASICS_VAULT_LINE = 'Beat the Sales Basics boss to open the Vault.';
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
      if (label) label.textContent = n < subs.length ? `${n} / ${subs.length} trainings, then the boss` : 'Trainings done. Beat the boss.';
    }
    if (was && !locked) { showToast('You beat Sales Basics. The Vault is open', 'ph-lock-open'); try { applyVaultLock(); } catch (e) {} }
    was = locked;
  };
  const baseToast = showToast;
  showToast = function(text, icon){ return baseToast(basicsVaultLocked() && /The Vault opens at/.test(String(text)) ? BASICS_VAULT_LINE : text, icon); };
  // the plan can arrive or change after boot (a rep goes Pro, an admin flips the test switch)
  const baseChad = chadApply;
  chadApply = function(){ const r = baseChad.apply(this, arguments); try { applyLockStates(); applyVaultLock(); } catch (e) {} return r; };
  // a boss win does not always pay XP (a rematch), so check again whenever a fight closes
  document.addEventListener('click', () => { if (was) setTimeout(() => { try { if (!basicsVaultLocked()) applyLockStates(); } catch (e) {} }, 600); }, true);
  applyLockStates(); try { applyVaultLock(); } catch (e) {}

  // ---- the welcome tour, for a rep whose coach is Chad ----
  const swap = (sel, fn) => { const t = TOUR.find(x => x.sel === sel); if (!t) return; const base = Object.getOwnPropertyDescriptor(t, 'text'); const get = () => (base.get ? base.get.call(t) : base.value);
    Object.defineProperty(t, 'text', { configurable:true, get(){ return fn(get()); }, set(){ /* the coach's name is filled in elsewhere; ours is worked out when read */ } }); };
  swap('#xp-pill', (b) => chadOn() ? 'This is your XP. Every training, quiz and boss adds to it, and more XP unlocks more gear.' : b);
  swap('#vx .vx-reps', (b) => basicsVaultLocked() ? 'This is the Vault: real pitches, full days of top reps knocking doors. ' + BASICS_VAULT_LINE : chadOn() ? 'This is the Vault: real pitches, full days of top reps knocking doors. Pick a rep and listen door by door while you drive.' : b);
  swap('.nav-marshall', (b) => chadOn() ? 'Tap Chad to text him a question. He knows the basics and you get three a day. Marshall answers in Pro.' : b);
  swap('.navbtn[data-page="library"]', () => 'The Lab is your Sales Basics street: seven trainings with Chad, then a boss fight. More neighborhoods open with Pro.');
});
