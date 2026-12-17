// ============ PRO NEIGHBORHOODS: THE PRO TRAININGS ============
// Duncan 2026-12-15 (doc "Pro lessons draft", https://claude.ai/artifact/QmAyGfcojowR5oLp8d1jXf): six Pro neighborhoods
// next to the free Sales Basics street. Objections is one neighborhood of five units (smokescreens, price, DIY, the
// spouse, contracts); Switchovers, Working your area, Body language, Closing and Mentality each have one unit of three
// trainings. Every unit ends in a boss. Chad teaches every training (the same slideshow player as Sales Basics,
// basicsPlay in basics.js); Marshall stays the Pro chat coach. Switchovers waits on Zak Kornfeld's pitch and shows
// as coming soon. The neighborhoods themselves (themes, rides between them, the Pro paywall) are Alston's solo.js,
// which reads PRO_COURSES below. Content comes from the SLAB door-to-door guide; prices are placeholders.
//
// Slide fields beyond Sales Basics: gold (a "gold nugget" slide, with its credit), fig (a small drawing beside the
// points: 'scale', 'traffic', 'steps', 'bug'), more (an optional link the rep can open, not required), and a
// video may carry start/end (seconds) or be an uploaded SLAB video (upload: training_videos id).

const PRO_LESSONS = [];
const proL = (id, title, mins, slides, quiz) => { const l = { id, title, mins, slides, quiz, pro:true }; PRO_LESSONS.push(l); return l; };
const proBoss = (name, look, intro, rounds) => ({ name, look, intro, rounds });

// ---------------- OBJECTIONS 1: SMOKESCREENS ----------------
const PRO_SMOKE = [
  proL('pro-smoke-1', 'Smoke or real?', 5, [
    { h:'EVERYONE SAYS NO AT FIRST', icon:'ph-hand-palm', pts:['People are trained from birth to get rid of salespeople', 'What they say in the first minute usually isn’t true. It’s a reflex', 'It isn’t personal, and it isn’t an answer yet'], say:'Real talk, rook. That first “no” isn’t about you. They’d say it to the Pope if he knocked.' },
    { h:'THREE KINDS OF OBJECTIONS', icon:'ph-stack', pts:['SMOKESCREEN: a reflex to get rid of you. Short answer, keep moving', 'REAL CONCERN: a true worry. Have 3 rehearsed answers ready', 'ROADBLOCK: a real reason they can’t buy. Thank them, move on'], say:'Three buckets. Sort every objection into one before you open your mouth.' },
    { h:'SPOT THE ROADBLOCK', icon:'ph-magnifying-glass', pts:['For-sale sign, moving out, foreclosure, truly no money', 'A renter who can’t sign, a relative in pest control', 'Already your customer'], say:'These you don’t fight. You smile, thank them, and go find somebody who can buy.' },
    { h:'HOW TO TELL SMOKE FROM REAL', icon:'ph-eye', pts:['Smoke comes fast, before they’ve heard anything', 'Real concerns come after they listen, and they’re specific: “What about my dog?”', 'Ask yourself: have they heard enough to have an opinion yet?'], say:'“Not interested” in five seconds? Smoke. “Is it safe for my cat?” after two minutes? That’s a real one. And a buying sign, bro.' },
    { h:'THE USUAL SMOKE', icon:'ph-list-numbers', pts:['“Not interested.” “I’m not seeing anything.” “I’m busy.”', '“I already have a service.” “Do you have a card?”', '“Can I call you later?” “I need to think about it.”'], say:'You’ll hear these a hundred times a week. Good. That means you can practice the answers a hundred times a week.' },
    { h:'NOT NOW IS NOT NO', icon:'ph-clock-countdown', pts:['Most people who don’t buy are saying “bad time,” not “never”', 'Nearly everyone you sell first said “not interested”', 'Two or three HARD no’s (door closing, “No soliciting”)? Walk'], say:'A hard no is a person, not a phrase. Flat voice, door closing, no eye contact. That’s when you leave.' },
    { h:'DON’T TAKE THE BAIT', icon:'ph-handshake', pts:['Dale Carnegie: the only way to win an argument is to avoid it', 'A smokescreen is bait for an argument', 'Agree, then redirect'], say:'You never win the argument on the porch. You win the sale by never having the argument.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Tally every first response you get', 'Mark each one: smoke, real or roadblock', 'Count how many “no’s” were really smoke'], say:'Do the tally. I bet most of your “no’s” today were smoke. Then you’ll stop believing them.' },
  ], [
    { q:'A woman says “Not interested” before you finish your name. What is it?', o:['A smokescreen', 'A real concern', 'A roadblock'], a:0, e:'It came before she heard anything. It’s a reflex, not a reason.' },
    { q:'A man has a for-sale sign and says they close next month. What do you do?', o:['Give him three rebuttals', 'Thank him and move on', 'Offer him a renter discount'], a:1, e:'Moving out is a roadblock. Don’t spend your time there.' },
    { q:'After your whole pitch, she asks “Is this safe for my cat?” What is it?', o:['A smokescreen', 'A reason to leave', 'A real concern, and a buying sign'], a:2, e:'It’s specific and came after she listened. Answer it and close.' },
  ]),
  proL('pro-smoke-2', 'The 5-step transition', 5, [
    { h:'WHOEVER CONTROLS IT WINS', icon:'ph-compass', pts:['If you don’t control the conversation, they will', 'They’ll use that control to get you off the porch', 'You want them hearing what you say, not what they want to hear'], say:'Somebody’s steering this conversation, bro. If it’s not you, it’s them, and they’re steering you to the sidewalk.' },
    { h:'THE 5-STEP TRANSITION', icon:'ph-list-numbers', fig:'steps', pts:['Five moves, in order, in about 3 seconds', 'Each one takes control back from the smokescreen'], say:'Five steps. Takes about three seconds once it’s a habit. Let’s break it down.' },
    { h:'1. SMILE', icon:'ph-smiley', pts:['It breaks the tension', 'It shows you’re in control, not rattled', 'Emotions are contagious: they mirror you'], say:'They said no and you smiled. Now they’re confused. Confused is good.' },
    { h:'2. TRANSITION PHRASE', icon:'ph-swap', pts:['Validate: “Perfect.” “Sure.” “Totally understandable.” “Absolutely.”', 'Then pivot: “That’s actually exactly why I’m here.”', '“Let me show you why the neighbors are jumping on board.”'], say:'Agree first, then turn the wheel. Never argue with the objection. Ride it.' },
    { h:'3. BREAK EYE CONTACT  4. MOVE', icon:'ph-person-simple-run', pts:['Look toward the neighbor’s house or the base of their home', 'Take a step and point. They lose control of the moment', 'Body language leads. People follow a confident rep'], say:'When you look away and point, their eyes follow. Now they’re looking at the problem, not at you.' },
    { h:'5. CREATE A NEW NEED', icon:'ph-magnifying-glass', pts:['Pull their mind off the smokescreen and onto a need', 'Spiders at the weep holes, a wasp nest in the eaves', 'The ants the neighbors are fighting'], say:'Give their brain something new to chew on. Something on their own house is best.' },
    { h:'THE THREE CLASSICS', icon:'ph-megaphone', pts:['“Not interested”: “Sure, most people aren’t seeing much inside right now. It’s mainly outside. Let me show you what I’m doing for everyone else tomorrow.”', '“Nothing here”: “Yep, we expect that. When was your last flush-out?”'], say:'Memorize these word for word. Then make them sound like you.' },
    { h:'MORE PIVOTS', icon:'ph-repeat', pts:['“Actually, I stopped by because I’ve got a spot on this route...”', '(Cooking) “Dinner smells good! Got room for one more?”', '“I apologize, I’ll be quick. What we’re doing is...”'], say:'Have three or four of these loaded. Use the one that fits the door.' },
    { h:'BUOYANCY', icon:'ph-sparkle', pts:['Daniel Pink, To Sell Is Human: staying afloat in an ocean of rejection', 'The smile and the pivot are buoyancy you can see'], say:'Every no is a wave, bro. The 5-step is how you surf it instead of drowning.' },
    { h:'WATCH: 3 WAYS PAST “NOT INTERESTED”', icon:'ph-play-circle', video:{ yt:'sZYL7AkUX90', start:66, end:441, mins:6.3, by:'The STRONG Roofer' }, pts:['“Not interested” at the door'], say:'Roofing guy, same porch problems. Watch it through, then we drill it.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Run all 5 steps on your first 10 smokescreens', 'Say the validating word out loud every time, even if it feels forced'], say:'Ten smokescreens. All five steps. By the tenth one you won’t have to think.' },
  ], [
    { q:'What comes right after the smile?', o:['Hand them a flyer', 'A phrase that validates, then pivots', 'Repeat their objection back'], a:1, e:'“Perfect, that’s exactly why I’m here.” Validate, then pivot.' },
    { q:'Why break eye contact in step 3?', o:['To show respect', 'It takes control of the moment and leads their eyes somewhere new', 'It makes you look shy'], a:1, e:'You look and point at the problem, and their eyes follow.' },
    { q:'“I’m not seeing anything.” Best answer?', o:['“Oh, really? Not even spiders?”', '“Okay, maybe next time.”', '“Yep, we expect that. Most neighbors’ bugs aren’t out of control yet. When was your last flush-out?”'], a:2, e:'Agree, normalize it, and ask a question that creates the need.' },
  ]),
  proL('pro-smoke-3', 'Cards, callbacks and control', 5, [
    { h:'“DO YOU HAVE A CARD?”', icon:'ph-tag', pts:['It’s a polite no', 'A card cuts you out. The point is building a route today', 'Never just hand one over'], say:'A card is where sales go to die, rook. Nobody calls the card.' },
    { h:'CARD ANSWERS', icon:'ph-megaphone', pts:['“It’s not a phone-in discount. I’m here because enough neighbors want the [pest] handled that I can do you at half price.”', '“We used to hand out cards, but everyone called at different times and nobody got the route discount.”'], say:'Make it about the route and the neighbors. The discount lives on this street, today.' },
    { h:'GOLD NUGGET: THE CARD THAT NEVER TURNS UP', icon:'ph-sparkle', gold:'A Golden Door winner’s move', pts:['“Yeah, here, let me look.” Dig through your wallet', 'While you dig, ask: “Seeing much around the house? Who’d you use before? Is it timing or price?”', 'You’re finding the real objection while you “search”'], say:'This one’s stolen from a Golden Door guy. You never say no to the card. You just... can’t find it.' },
    { h:'GOLD NUGGET: TWO OPTIONS', icon:'ph-gift', gold:'A Golden Door winner’s move', pts:['Can’t find one? “I’ll give you two options.”', 'A: “I write my number on a paper. Call me by end of day and we set it up before I head out.”', 'B: “Save me a trip back and I’ll knock an extra $50 off the initial. I save you money, you save me time.”'], say:'Both options are a sale. Option B wins most of the time because it’s cheaper and easier for them.' },
    { h:'“CAN I CALL YOU LATER?”', icon:'ph-clock-countdown', pts:['Same as asking for a card', 'Don’t let them think the discount survives you leaving', '“You can always call the office and pay full price. The reason so many are doing it today is [discounted price] instead of [full price]. What was your email?”'], say:'Later means full price. Say it nice, but say it.' },
    { h:'“I NEED TO THINK ABOUT IT”', icon:'ph-scales', pts:['Usually: “I don’t like saying no, so I’m letting you down easy”', 'Or: you haven’t built enough value yet', 'Add a new reason and close again. Never say “think about it” yourself'], say:'“Think about it” means the scale isn’t tipped yet. Put something new on it.' },
    { h:'MAINTAIN CONTROL', icon:'ph-eye', pts:['React like you’ve heard it a thousand times', 'Keep eye contact. Never look down', 'Don’t repeat it back (“Oh, you already have a service?”) or say “Oh, really?”', 'Short answers. Long answers make the objection heavier'], say:'The second you look surprised, they know they found the button. Be bored by objections, bro.' },
    { h:'TURN THE CONCERN INTO A CROWD', icon:'ph-users-three', pts:['“That’s exactly why so many people have trusted us with their home.”', '“Actually, that’s why a lot of people switch to us.”'], say:'Every concern becomes proof that normal people buy. Nobody wants to be the only one on the street without it.' },
    { h:'REALLY A BAD TIME?', icon:'ph-hand-waving', pts:['Mom with groceries and screaming kids? Don’t pitch', '“I caught you at a bad time. What I’m doing is important. I’ll catch you at a better time.”', 'Walk off confident. You’ll likely get them on the re-knock'], say:'Protect your name on the street. The mom you let go today is the easy sale at 6 PM.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Hand out zero cards', 'Every time someone asks, use the gold nugget, then close'], say:'Zero cards today. Not one. Go dig through that wallet.' },
  ], [
    { q:'“Can I just call you later?” What’s the goal of your answer?', o:['Show the discount is tied to today’s route, then close', 'Give your cell number', 'Set a callback for next week'], a:0, e:'Later means full price. Today’s price lives on today’s route.' },
    { q:'Which reaction loses control?', o:['A smile and “Perfect”', '“Oh, really? You already have a service?”', 'Pointing at the neighbor’s house'], a:1, e:'Repeating it back validates the objection.' },
    { q:'In the gold nugget, what are you doing while you “look for a card”?', o:['Asking questions to find the real objection', 'Waiting quietly', 'Writing up the contract'], a:0, e:'The search buys time to learn what’s really stopping them.' },
  ]),
];
const PRO_SMOKE_BOSS = proBoss('Wall-to-Wall Walt', { skin:2, hair:'buzz', hairColor:5, face:'mustache', top:'flannel', hat:'none', pants:'jeans', shoes:'boots', extra:'readers' },
  'Walt has a smokescreen for everything. Get through all of them without arguing.', [
  { say:'Not interested.', o:[
    { t:'Sure, most people aren’t seeing much inside yet. It’s mainly outside with the spiders. Let me show you what I’m doing for the Hendersons tomorrow.', tier:'best' },
    { t:'You should be. Bugs are bad this year.', tier:'ok' },
    { t:'Oh. Okay, sorry to bother you.', tier:'bad' } ], tip:'Smile, validate, pivot, point, create a need. The 5-step transition.' },
  { say:'Look, I’m busy. Do you have a card?', o:[
    { t:'Yeah, here, let me look... (digging) Have you been seeing much around the house this summer?', tier:'best' },
    { t:'Sure, here you go.', tier:'bad' },
    { t:'We don’t really do cards.', tier:'ok' } ], tip:'Never just hand it over. Dig, and ask questions while you look.' },
  { say:'Just give me your number and I’ll call you later.', o:[
    { t:'I’ll give you two options. I write my number down and you call by end of day, or save me a trip back and I knock an extra $50 off the initial.', tier:'best' },
    { t:'Sure, here’s my cell.', tier:'bad' },
    { t:'You can call the office anytime at full price.', tier:'ok' } ], tip:'The gold nugget: two options, both of them a sale.' },
  { say:'I need to think about it.', o:[
    { t:'Totally fair. Most neighbors felt that way until they heard we include the garage and ticks free today. Does 4 or 6 work better tomorrow?', tier:'best' },
    { t:'What do you need to think about?', tier:'ok' },
    { t:'Okay, I’ll come back next week.', tier:'bad' } ], tip:'“Think about it” means the scale isn’t tipped. Add an ace and close again.' },
]);

// ---------------- OBJECTIONS 2: PRICE ----------------
const PRO_PRICE = [
  proL('pro-price-1', 'Never lead with the number', 5, [
    { h:'“HOW MUCH IS IT?”', icon:'ph-currency-circle-dollar', pts:['It’s a buying sign. They’re interested', 'It’s your chance to build value', 'Blurt a number and they judge price before they hear value'], say:'They asked the price. Congrats, they’re interested. Now don’t ruin it with a number.' },
    { h:'ANSWER WITH A QUESTION', icon:'ph-repeat', pts:['“Good question. Have you ever had pest control before? Know how it works?”', 'Different pests in summer, fall and winter', 'So we treat once per season, 4 times a year. “Make sense?” (nod)'], say:'Teach them how it works first. Then the price has something to stand on.' },
    { h:'FRAME IT MONTHLY', icon:'ph-chart-line-up', pts:['“Most companies charge a big amount every visit. Our customers prefer a small monthly amount.”', '“Normally a house your size is [full price] for the initial, then [monthly].”', '“Since you’re getting it done today: [discounted price], plus ticks and carpenter ants free.”'], say:'Full price first, then today’s price. Contrast does the selling.' },
    { h:'WHY THE DISCOUNT IS REAL', icon:'ph-users-four', pts:['“A truck out just for you is full price.”', '“We’re treating John at 2 and the Browns at 5. Fit you in, it saves gas and time.”', '“That’s why my boss lets me do it for half price.”'], say:'A discount with a reason is believable. A discount with no reason sounds like a scam.' },
    { h:'FEATURES MEAN NOTHING', icon:'ph-sparkle', pts:['Customers buy benefits, not features', 'Say what you do, then “What this means to you is...”', '“We knock down webs and wasp nests every visit. What that means to you: spiders can’t nest behind your vents and get inside.”'], say:'“We spray the perimeter” is a feature. “Your kids don’t get bit” is a benefit.' },
    { h:'THE INSPECTION PLAY', icon:'ph-magnifying-glass', pts:['“Good question. Let me do a quick 60-second inspection, then I’ll tell you what I can do on price.”', 'Walk the home, point out nests and weep holes', 'Many reps close in the backyard. Don’t promise what the tech will do'], say:'Walking the yard with them beats arguing about price on the porch every time.' },
    { h:'CONTRAST CREATES CLARITY', icon:'ph-scales', pts:['Daniel Pink, To Sell Is Human: people judge a price by what it sits next to', 'Full price next to today’s price', 'A month of protection next to one dinner out'], say:'Never let a price stand alone. Always give it a neighbor that makes it look small.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Every time someone asks the price, answer: “Good question. Have you had pest control before?”', 'No number until they know how it works'], say:'Zero numbers before the question today. Watch what happens to your close rate.' },
  ], [
    { q:'The customer asks “How much is it?” right away. First move?', o:['Give the monthly price', 'Ask if they’ve had pest control before, and explain the seasons', 'Say it’s cheap'], a:1, e:'Build value first. The golden question is a buying sign.' },
    { q:'Why say the full price before today’s price?', o:['Contrast makes today’s price feel like the deal it is', 'To scare them', 'The law requires it'], a:0, e:'People judge a price by what it sits next to.' },
    { q:'Which line is a benefit, not a feature?', o:['“We spray the perimeter”', '“So spiders can’t nest behind the vents and get inside”', '“We use micro-encapsulated product”'], a:1, e:'A benefit says what it means to them.' },
  ]),
  proL('pro-price-2', '“It’s too expensive”', 6, [
    { h:'WHAT IT REALLY MEANS', icon:'ph-scales', pts:['“Too expensive” usually means “not worth it to me yet”', 'They buy when the value meets or beats the money', 'Find out which: the money, or the value?'], say:'Nine times out of ten it’s not the money, bro. It’s that they don’t see what they’re getting yet.' },
    { h:'CLARIFY FIRST', icon:'ph-magnifying-glass', pts:['“Totally fair. Is it the monthly amount, or are you not sure it’ll work?”', 'Results worry: build value on the guarantee', 'The number: go to perspective'], say:'Don’t answer the wrong objection. Ask, then answer the real one.' },
    { h:'EXPENSE OR INVESTMENT?', icon:'ph-house-line', pts:['When price is the hang-up, they see it as another EXPENSE, not an INVESTMENT', 'An expense is money gone. An investment protects something', '“This isn’t another bill. It protects the biggest thing you own.”'], say:'This is the big one, rook. Flip it from a bill to protecting their house and the price shrinks.' },
    { h:'BACK IT WITH FACTS', icon:'ph-list-numbers', pts:['Rodents chew wiring and nest in insulation. Exclusion alone runs $800–1,500', 'Carpenter bees damage decks and siding', 'Ticks carry Lyme: about 476,000 new US cases a year'], say:'Now it’s not a bug bill. It’s protecting the wiring, the deck and the kids.' },
    { h:'PRICE PERSPECTIVE', icon:'ph-currency-circle-dollar', pts:['Feels big to a 20-year-old rep. Small to a homeowner', 'Most families spend more on one dinner out', 'Likely their cheapest monthly bill, next to power, phone and internet'], say:'Believe this yourself or they’ll hear that you don’t. Your voice gives you away.' },
    { h:'“WHY PAY IN MONTHS YOU DON’T COME?”', icon:'ph-clock-countdown', pts:['“We used to charge the full amount each quarter, but most people found monthly easier to budget.”', '“And if anything comes up between treatments, we come back free.”'], say:'Monthly is for them, not for us. And the free re-service is the kicker.' },
    { h:'DON’T DROP THE PRICE FIRST', icon:'ph-hand-palm', pts:['Cutting price devalues your service', 'A price drop is ONE ace, used late, with a reason', '“If you get on the schedule with everyone, I’ll take another $25 off to prove my worth. Fair?”'], say:'Drop the price first and you just told them it was never worth the first number.' },
    { h:'ASK A CALIBRATED QUESTION', icon:'ph-megaphone', pts:['From FBI negotiator Chris Voss', '“What would make this a no-brainer for you?”', 'Let them name the gap, then fill it with value'], say:'Let them tell you exactly what it takes. Then give them that.' },
    { h:'WATCH: HORMOZI', icon:'ph-play-circle', video:{ yt:'lsCyKqRCnMQ', mins:6, by:'Alex Hormozi' }, pts:['“It’s too expensive”'], say:'Watch this one all the way. Hormozi on the price objection. It’s gold.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Say the expense vs. investment line out loud 5 times before your first door', 'Use it on every price objection'], say:'Practice it in the car until it sounds like something you believe. Because it’s true.' },
  ], [
    { q:'A homeowner says “That’s too much.” Best first reply?', o:['“Totally fair. Is it the monthly amount, or are you not sure it’ll work?”', '“I can knock $40 off right now”', '“Okay, have a good day”'], a:0, e:'Clarify which objection it is before you answer.' },
    { q:'When price is the biggest hang-up, how do they usually see pest control?', o:['As an investment', 'As another expense', 'As a scam'], a:1, e:'Reframe it as protecting their biggest investment, the home.' },
    { q:'Why not drop the price right away?', o:['Your manager will be mad', 'It devalues the service and makes them want to stay put', 'Prices are fixed by law'], a:1, e:'A price drop is one ace, used late, with a reason.' },
  ]),
  proL('pro-price-3', 'Tip the scale with ARAC', 5, [
    { h:'THE SCALE', icon:'ph-scales', fig:'scale', pts:['The customer weighs monthly cost against benefits', 'Your job: tip it', 'More than half of customers need more than one close'], say:'Picture a scale. Money on one side. Every reason you give goes on the other. Keep stacking.' },
    { h:'ARAC', icon:'ph-list-numbers', pts:['ACKNOWLEDGE the concern (“Totally understandable”)', 'RESOLVE it briefly', 'ACE: lay down ONE new feature or benefit', 'CLOSE again'], say:'Acknowledge, resolve, ace, close. Say it in your sleep.' },
    { h:'WHY THE ACE MATTERS', icon:'ph-sparkle', pts:['Repeating features tells them you have nothing new', 'Resolving and then going quiet gets you moved along', 'A new ace pulls their mind off the objection'], say:'Every close needs a new reason. Same reason twice is just you being annoying.' },
    { h:'ACE AND CLOSE', icon:'ph-gift', pts:['“Lots of neighbors have spiders in the garage. Want my tech to treat the garage too?”', '“If I can treat your house while I’m here, I’ll do the back shed free. 9 or 2?”', '“Most companies charge extra for carpenter ants. Get it done tomorrow and they’re included. Here at 3?”'], say:'See how every ace ends with a close? Ace, then ask. Every time.' },
    { h:'TWO RULES', icon:'ph-hand-palm', pts:['Never throw all your aces at once at the end', 'Lay one down, then close. Keep ammo', 'Vary the close after each ace so you don’t sound canned'], say:'Dump everything at once and you’ve got nothing left when they say “let me think about it.”' },
    { h:'WHAT IT’S WORTH', icon:'ph-chart-line-up', pts:['Closing multiple times with ARAC separates 250+ account reps from 150 account reps', 'Same doors, a little more skill on each one', 'That’s win by a nose'], say:'A hundred accounts a summer, bro. That’s the difference ARAC makes.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Write down 5 aces before you leave the house', 'Use a different one on each close'], say:'Five aces on a note in your phone. Use them all before dinner.' },
  ], [
    { q:'What does the “A” in the middle of ARAC stand for?', o:['Agree', 'Ace: one new feature or benefit', 'Ask for a referral'], a:1, e:'Acknowledge, Resolve, Ace, Close.' },
    { q:'You answered “too expensive” and the customer goes quiet. Now what?', o:['Lay down a new ace and close again', 'Repeat the features you already covered', 'Wait for them to speak'], a:0, e:'Each close needs a new reason to buy.' },
    { q:'Why vary your close after each ace?', o:['Closes expire', 'So you don’t sound canned and they can’t recycle the same objection', 'It’s company policy'], a:1, e:'A different close each time keeps it fresh.' },
  ]),
];
const PRO_PRICE_BOSS = proBoss('Penny the Budgeter', { skin:4, hair:'bald', hairColor:5, face:'beard', top:'sweater', hat:'none', pants:'slacks', shoes:'loafers', extra:'readers' },
  'A retiree on a fixed budget. Price, price and price. Don’t cave.', [
  { say:'How much is it?', o:[
    { t:'Good question. Have you had pest control before? Let me show you how it works first.', tier:'best' },
    { t:'It’s $45 a month.', tier:'bad' },
    { t:'It’s really cheap.', tier:'ok' } ], tip:'Answer the golden question with a question. Value before the number.' },
  { say:'That’s too expensive for me.', o:[
    { t:'Totally fair. Is it the monthly amount, or are you not sure it’ll work?', tier:'best' },
    { t:'I can drop it $40 right now.', tier:'bad' },
    { t:'It’s cheaper than most companies.', tier:'ok' } ], tip:'Clarify before you answer. And never drop the price first.' },
  { say:'It’s the money. It’s just another bill.', o:[
    { t:'I hear you. But it’s not really a bill, it protects the biggest thing you own. Mice alone can cost $1,500 to seal out, and that’s before the wiring.', tier:'best' },
    { t:'Everybody has bills.', tier:'bad' },
    { t:'It’s only about a dollar a day.', tier:'ok' } ], tip:'Expense vs. investment. Make it about protecting the house.' },
  { say:'Hmm. Why would I pay in winter when you’re not here?', o:[
    { t:'Monthly is just easier to budget, and you get free re-services between visits. And I’ll do the garage free if we get you on with the Millers today. 2 or 4?', tier:'best' },
    { t:'That’s just how it works.', tier:'bad' },
    { t:'We can do quarterly at full price.', tier:'ok' } ], tip:'ARAC: acknowledge, resolve, lay down a new ace, close.' },
]);

// ---------------- OBJECTIONS 3: DIY ----------------
const PRO_DIY = [
  proL('pro-diy-1', 'Spot the DIYer, agree first', 5, [
    { h:'WHO THEY ARE', icon:'ph-house-line', pts:['They treat their own home and think they don’t need help', 'A bit harder than a neutral customer', 'Hot buttons: safety, better product, TIME, convenience, neighbors, the discount'], say:'Good news, rook. A DIYer already agrees bugs are a problem. They just picked the hard way to fix it.' },
    { h:'SIGNS BEFORE YOU KNOCK', icon:'ph-magnifying-glass', pts:['A pump sprayer or granule bag in the garage', 'A spray ring around the foundation', 'Store bait stations by the door', 'Elderly on fixed incomes are often DIY: slow down, include family'], say:'Read the garage before you ring the bell. It tells you the whole pitch.' },
    { h:'AGREE FIRST. NEVER FIGHT IT', icon:'ph-handshake', pts:['“That’s great. That’s exactly why I’m here.”', '“Out here you have to do something, or bugs overrun the place.”', 'You just praised their judgment. Now they’re listening'], say:'Tell a guy his spraying doesn’t work and he’ll defend it to the death. Tell him he’s smart and he’ll listen.' },
    { h:'THEN PIVOT TO THE NEIGHBORS', icon:'ph-users-three', pts:['“A lot of neighbors haven’t done anything and they’re pulling their hair out.”', '“Let me show you what I’m doing for everyone tomorrow. We’re getting everyone done for over half off.”', 'Then price, service, close'], say:'Agree, neighbors, discount, close. Same playbook, different door.' },
    { h:'“MY HUSBAND DOES IT”', icon:'ph-smiley', pts:['Same agreement', 'Light touch: “How long does it take him to get to it when the ants show up?”', 'Smile when you say it'], say:'Say it with a grin. She’s probably been waiting on him for three weekends.' },
    { h:'LET THE IDEA BE THEIRS', icon:'ph-sparkle', pts:['Dale Carnegie: let the other person feel the idea is theirs', 'They already decided bugs need handling', 'You’re offering a better way to do what they chose'], say:'You’re not changing their mind. You’re upgrading their plan.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Look for DIY signs at every home before you knock', 'Open with “That’s exactly why I’m here” every time someone says they do it themselves'], say:'Scan every garage today. You’ll start calling DIYers before they open the door.' },
  ], [
    { q:'“I just do it myself.” Your first words?', o:['“Store stuff doesn’t work”', '“That’s great, that’s exactly why I’m here”', '“Oh, really?”'], a:1, e:'Agree first. It turns their defense into a shared goal.' },
    { q:'Which is a DIY hot button?', o:['Time savings', 'Keeping up with the Joneses', 'Fear of contracts'], a:0, e:'Safety, product, time and convenience move DIYers.' },
    { q:'Why agree with a DIYer first?', o:['It ends the conversation politely', 'So they feel bad', 'It turns their defense into a shared goal, so they keep listening'], a:2, e:'They already chose to deal with bugs. You’re offering a better way.' },
  ]),
  proL('pro-diy-2', 'What the store can’t do', 6, [
    { h:'THE CORE LINE', icon:'ph-seal-check', pts:['“The difference from store products: ours last much longer and cover more insects.”', '“Our service professionals are state-licensed and know where to find and treat problem areas.”'], say:'Longer, more bugs, licensed pros. Three reasons in one breath.' },
    { h:'WHY THEY KEEP SPRAYING', icon:'ph-repeat', pts:['“Lots of people spray every weekend. Store products don’t give the same protection, so they spray so often.”', 'Ours are designed to last about 90 days', 'Without the right gear and products, it’s a losing battle'], say:'Ask how often they spray. Their answer makes your point for you.' },
    { h:'WHAT’S IN A PRO TREATMENT', icon:'ph-stack', pts:['Micro-encapsulated: time-released, rain doesn’t ruin it', 'Some products ride on pests back to the colony and the queen', 'Some make a barrier pests won’t cross', 'Growth regulators (IGRs) stop them from breeding'], say:'Store spray kills the bug you see. Ours goes after the ones you don’t.' },
    { h:'BREAK THE CYCLE', icon:'ph-repeat', fig:'bug', pts:['Spraying what you see doesn’t touch the eggs', 'Breeding, feeding, nesting and hatching cycles', 'We rotate products so they don’t build tolerance'], say:'Bug walks through it, flips over. Cool. But his eggs are still behind the siding, bro.' },
    { h:'SAFETY IS OFTEN THE REAL WORRY', icon:'ph-hand-palm', pts:['DIYers mix their own chemicals near their kids', 'Pro products are mostly made from the chrysanthemum flower', 'Mammals aren’t receptive to pyrethroids, most typical products', 'Pet birds or fish? Note it for the tech'], say:'They think they’re the safe option. Often they’re the risky one.' },
    { h:'STAY INSIDE THE LINES', icon:'ph-hand-palm', pts:['The tech is the licensed applicator, not you', 'Never promise exactly what a product or tech will do', 'Say “designed to” and “usually,” never “guaranteed to kill”'], say:'Over-promise and you just sold a cancellation. Keep it honest.' },
    { h:'ORGANIC DIY', icon:'ph-sparkle', pts:['Organic products cost more, smell strong, don’t last long and don’t work nearly as well', 'Respect the choice. Offer to note it for the tech'], say:'Don’t trash their essential oils. Just be real about what lasts.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Ask every DIYer: “How often do you end up spraying?”', 'Let their answer make the 90-day point'], say:'One question. Let them do the math out loud.' },
  ], [
    { q:'A DIYer says “I spray every weekend.” What does that tell you?', o:['They don’t need you', 'Store product isn’t lasting, the point you make next', 'They’re a roadblock'], a:1, e:'Pro products are designed to last about 90 days.' },
    { q:'About how long is a pro treatment designed to last?', o:['About 1 week', 'About 90 days', 'About 2 years'], a:1, e:'About 90 days, by design.' },
    { q:'A customer asks if your product will kill every ant for sure. Best answer?', o:['“Guaranteed, 100%”', 'Explain how it’s designed to work and what the guarantee covers', '“I’m not sure, ask the tech”'], a:1, e:'Never promise results. Explain the design and the guarantee.' },
  ]),
  proL('pro-diy-3', 'Sell them their Saturdays back', 5, [
    { h:'TIME IS THE BIG ONE', icon:'ph-clock-countdown', pts:['They’re not paying for spray', 'They’re paying to never think about bugs again'], say:'Nobody dreams about spraying their foundation on Saturday. Sell them the Saturday.' },
    { h:'THE NEIGHBOR STORY', icon:'ph-users-three', pts:['“Your neighbor John had the same ants and was treating it himself.”', '“What he liked: instead of spending Saturdays spraying, he lets me do the heavy lifting.”'], say:'Use a real neighbor’s name whenever you’ve got one. Way stronger.' },
    { h:'DO THE MATH WITH THEM', icon:'ph-currency-circle-dollar', pts:['A bottle every few weeks, a granule bag, bait stations', 'An afternoon each time', '“What’s a Saturday worth to you?”', 'Then today’s monthly price, with free re-services'], say:'Let them add it up. Usually the DIY way costs more and works less.' },
    { h:'THE RESPONSE TIME CARD', icon:'ph-handshake', pts:['“If a pest shows up anytime, we come back free. We’re a phone call away.”', 'A DIYer has nobody to call when the spiders come back'], say:'When the ants come back, who do they call? Themselves. Again.' },
    { h:'THE DIY ACE', icon:'ph-gift', pts:['Offer what they CAN’T do themselves', 'Weep holes, eaves and nests up high', 'Ticks around the yard, carpenter ants, rodent exclusion', 'Then close'], say:'Find the thing they can’t reach with a pump sprayer. That’s your ace.' },
    { h:'MAKE IT EASY', icon:'ph-sparkle', pts:['James Clear, Atomic Habits: make the good choice the easy one', 'A route is the easy choice', 'Spraying every weekend is the hard one'], say:'You’re not selling bug spray, bro. You’re selling easy.' },
    { h:'WATCH: MARSHALL HAWKES', icon:'ph-play-circle', video:{ upload:'4dbe40b2-77b4-47c4-a003-0b0bebb5a1b7', mins:3, by:'Marshall Hawkes' }, pts:['DIY intro'], say:'Watch the record holder handle a DIYer. Marshall Hawkes, DIY intro.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Tell the Saturday story at least 3 times', 'Use a real neighbor’s first name when you have one'], say:'Three Saturday stories today. Real names. Go.' },
  ], [
    { q:'Best hot button to finish a DIY close?', o:['Fear of a contract', 'Time: they get their weekends back', 'The rep’s quota'], a:1, e:'Time savings is the strongest DIY hot button.' },
    { q:'What does a DIYer not have that you do?', o:['Bug spray', 'A sprayer', 'Free re-services when pests come back'], a:2, e:'“We’re a phone call away” and come back free.' },
    { q:'A DIYer warms up after the Saturday story. Next move?', o:['Lay down an ace they can’t do themselves and close', 'Explain all the chemistry', 'Give them a card'], a:0, e:'Ace, then close.' },
  ]),
];
const PRO_DIY_BOSS = proBoss('Weekend Warrior Wade', { skin:3, hair:'short', hairColor:0, face:'beard', top:'tank', hat:'none', pants:'sweats', shoes:'slippers', extra:'none' },
  'Wade is proud of his sprayer and his garage shelf of products.', [
  { say:'Nah, I take care of it myself.', o:[
    { t:'That’s great, that’s exactly why I’m here. Out here you have to do something. Let me show you what I’m doing for the neighbors tomorrow.', tier:'best' },
    { t:'Store stuff doesn’t really work, man.', tier:'bad' },
    { t:'Okay, but we’re professionals.', tier:'ok' } ], tip:'Agree first. Never insult his work.' },
  { say:'My stuff works fine. I spray every couple weeks.', o:[
    { t:'Every couple weeks, that’s a lot of Saturdays. Ours is designed to last about 90 days and covers more pests. That’s the big difference.', tier:'best' },
    { t:'Ours kills everything, guaranteed.', tier:'bad' },
    { t:'You must have a lot of time.', tier:'ok' } ], tip:'Let his spraying make the 90-day point. Never promise results.' },
  { say:'Is your stuff even safe? I’ve got kids.', o:[
    { t:'Great question, lots of kids on this street. Our products are family- and pet-friendly, most come from the chrysanthemum flower, and you don’t need to leave the house.', tier:'best' },
    { t:'Yeah, totally safe, don’t worry.', tier:'ok' },
    { t:'It’s safer than what you’re using.', tier:'bad' } ], tip:'Safety is a real concern and a buying sign. Answer with facts.' },
  { say:'I don’t know. I can just keep doing it.', o:[
    { t:'You could. Your neighbor Mike did too, until he got his Saturdays back. And I’ll do the eaves and the wasp nests you can’t reach, free today. 9 or 2 tomorrow?', tier:'best' },
    { t:'Okay, here’s my card.', tier:'bad' },
    { t:'Well, think about it.', tier:'bad' } ], tip:'Sell the time, ace what he can’t do himself, close.' },
]);

// ---------------- OBJECTIONS 4: THE SPOUSE ----------------
const PRO_SPOUSE = [
  proL('pro-spouse-1', 'Support, then close again', 5, [
    { h:'THE ONE-LEGGER', icon:'ph-users-three', pts:['One spouse is home and wants to check with the other first', 'Sometimes real respect, sometimes smoke', 'Signed anyway, about 80% cancel or no-show'], say:'Sign a one-legger and four out of five never get serviced. That’s not a sale. That’s a chargeback.' },
    { h:'SHOW SUPPORT FIRST', icon:'ph-handshake', pts:['“I understand. My family does the same thing.”', 'You’re on their side, not fighting their marriage'], say:'Never make them pick between you and their spouse. You lose that one every time.' },
    { h:'BRING THE SPOUSE INTO THE NEED', icon:'ph-users-four', pts:['“Your husband probably wants those ants gone too, right?” (nod)', 'Keep reinforcing that the absent spouse wants the same thing'], say:'Make the spouse a teammate, not a judge.' },
    { h:'ASK FOR THE CALL', icon:'ph-megaphone', pts:['“Since I’m already here, would you mind giving them a call so we can get you done with the neighbors?”', 'A 2-minute call now beats a callback later'], say:'Ask for the call. Every time. You’ll be shocked how many say yes.' },
    { h:'ON THE PHONE', icon:'ph-handshake', pts:['Ask to say hi. Use the spouse’s name', 'The 20-second version: neighbors, pests, today’s price, the guarantee', 'Close them directly: “Does tomorrow at 2 work for you two?”'], say:'Short, friendly, then ask. Don’t give a ten-minute pitch to a guy at work.' },
    { h:'SMOKE OR REAL?', icon:'ph-eye', pts:['Won’t call and won’t set a time? Probably a polite no', 'Ask: “What do you think he’d worry about?”', 'Then answer that worry'], say:'If there’s no call and no time, it was smoke. Go back to building value.' },
    { h:'HAND THEM THE WORDS', icon:'ph-sparkle', pts:['Carnegie: talk in terms of the other person’s interests', 'The spouse at the door wants to look smart to their partner', 'Give them the words: neighbors, price, guarantee'], say:'Make them look like a genius at dinner tonight.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Ask for the phone call on every one-legger', 'Count how many say yes'], say:'Ask every time. Track it. The number will surprise you.' },
  ], [
    { q:'“I need to ask my wife.” Your first words?', o:['“You can decide yourself”', '“I understand, my family does the same thing”', '“Okay, I’ll come back sometime”'], a:1, e:'Show support first. You’re on their side.' },
    { q:'Best next step after showing support?', o:['Ask them to call the spouse now while you’re there', 'Sign them up anyway', 'Leave a card'], a:0, e:'A 2-minute call now beats a callback later.' },
    { q:'About what share of one-leggers cancel or no-show if signed alone?', o:['About 10%', 'About 40%', 'About 80%'], a:2, e:'That’s why you close both spouses.' },
  ]),
  proL('pro-spouse-2', 'Callbacks that happen', 5, [
    { h:'SET A REAL CALLBACK', icon:'ph-clock-countdown', pts:['Call didn’t work? Set a callback', 'Stop by at the end of your day, just before dark'], say:'Just before dark. Both spouses are home, and you’re done knocking anyway.' },
    { h:'QUALIFY FIRST', icon:'ph-magnifying-glass', pts:['Only set callbacks with people truly interested', '“If your wife’s good with it, is this something you want?”'], say:'A callback with a “maybe” is a wasted drive. Get the yes first.' },
    { h:'GET 5 DETAILS', icon:'ph-list-numbers', pts:['Their name and phone number', 'The spouse’s name', 'The pests they’re seeing', 'The time you’ll stop by'], say:'Write it all down. You want to pick up exactly where you left off.' },
    { h:'MAKE IT SPECIAL', icon:'ph-gift', pts:['“I’m making a special trip to lock in the spot I’m saving you.”', 'A held spot feels like something they’d lose'], say:'You’re saving them a spot. People hate losing stuff they already have.' },
    { h:'PROTECT YOUR PRIME HOURS', icon:'ph-hand-palm', pts:['Never drive across the area for a callback mid-day', 'Daylight is for new doors'], say:'2 PM callbacks across town are how rookies end the day with zero.' },
    { h:'DON’T SIGN THE UNSURE', icon:'ph-hand-palm', pts:['Routes are limited', 'A shaky one-legger fills a tech spot, then cancels'], say:'A fake sale costs you a real one. Close it right or come back.' },
    { h:'MAKE IT OBVIOUS', icon:'ph-sparkle', pts:['Atomic Habits: make it obvious', 'A time, a name and a reason get kept', '“I’ll swing by sometime” doesn’t'], say:'Specific callbacks happen. Vague ones die.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Every callback gets all 5 details written down'], say:'Five details, every callback. No exceptions.' },
  ], [
    { q:'When is the best time for a spouse callback?', o:['End of the day, just before dark', 'First thing in the morning', 'Mid-afternoon'], a:0, e:'Both spouses are home and it doesn’t cost your prime hours.' },
    { q:'Which detail must you log?', o:['Their car’s make', 'The spouse’s name and the pests they’re seeing', 'Their favorite team'], a:1, e:'You want to pick up exactly where you left off.' },
    { q:'Why not drive across the area for a callback at 2 PM?', o:['It’s rude', 'People aren’t home at 2', 'It burns prime knocking hours'], a:2, e:'Daylight is for new doors.' },
  ]),
  proL('pro-spouse-3', 'Closing the couple', 6, [
    { h:'WHY IT’S WORTH THE TRIP', icon:'ph-chart-line-up', pts:['Closing the spouse yourself: from about 15% to about 50% serviced', 'Both partners understand it, so they stay longer'], say:'Triple the odds by going back. That’s the best trip you’ll make all day.' },
    { h:'GOLD NUGGET: THE BEST FRIEND', icon:'ph-sparkle', gold:'Rylan Gebauer, 2x Golden Door winner', pts:['The second spouse opens the door. Big grin:', '“Hey, you must be Mike? I’m Jen’s best friend from high school.”', 'He laughs. His guard drops before you say “pest control”'], say:'Rylan’s move. Two Golden Doors, bro. It’s so random they can’t help but laugh.' },
    { h:'THEN COME CLEAN', icon:'ph-handshake', pts:['“Just kidding. I’m [name] with [company]. Jen told me you’ve been fighting the spiders on the back deck.”', 'You start as the funny guy his wife likes, not a salesman', 'Keep it light, never creepy'], say:'Joke, then straight into what you know. Use the details from the first visit.' },
    { h:'THE SHORT VERSION TO BOTH', icon:'ph-users-three', pts:['Who on the street is on the route, which pests', 'The season schedule, the price, the guarantee', 'Eye contact with BOTH, not just the one who agreed'], say:'The second spouse didn’t hear your pitch. Earn them from scratch.' },
    { h:'FIND THE DECIDER’S WORRY', icon:'ph-magnifying-glass', pts:['The second spouse usually has ONE concern: money, safety or contracts', '“What would you want to know before you’re comfortable?”', 'Then ARAC it'], say:'Ask, then shut up and listen. They’ll tell you exactly what to answer.' },
    { h:'CLOSE THE COUPLE', icon:'ph-check-circle', pts:['“Does tomorrow at 9 or 2 work better for you two?”', 'Use both names', 'Ask one of them a favor: “Can you show my tech where you saw the spiders?”'], say:'A yes from each of them makes the sale stick.' },
    { h:'ATTUNEMENT', icon:'ph-eye', pts:['Daniel Pink: see it from their side', 'The second spouse only heard “some salesman came by”'], say:'Put yourself in his shoes. He walked in the door to a stranger. Be the stranger he likes.' },
    { h:'WATCH: THE UNCUT DOOR', icon:'ph-play-circle', video:{ yt:'qT9cHh3DWb4', mins:12, by:'D2D Millionaire' }, pts:['“I want to talk to my wife”'], say:'Real door, real spouse objection, with a breakdown. Watch it through.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['On your next spouse callback, ask the second spouse what they’d want to know before you say anything about price'], say:'Ask first, pitch second. Watch how fast they open up.' },
  ], [
    { q:'On the callback, who do you make eye contact with?', o:['Only the one who agreed', 'Both spouses', 'Only the one who pays'], a:1, e:'Earn the second spouse from scratch.' },
    { q:'The second spouse is quiet and skeptical. Best question?', o:['“What would you want to know before you’re comfortable?”', '“Your wife already said yes, right?”', '“So do you want it or not?”'], a:0, e:'Find their one worry, then ARAC it.' },
    { q:'What’s the point of Rylan’s “best friend from high school” line?', o:['To trick them', 'A quick laugh that drops their guard before the pitch', 'To skip the pitch'], a:1, e:'Joke, come clean, then use what you learned on the first visit.' },
  ]),
];
const PRO_SPOUSE_BOSS = proBoss('Jen and Mike', { skin:0, hair:'long', hairColor:2, face:'none', top:'cardigan', hat:'none', pants:'slacks', shoes:'loafers', extra:'none' },
  'Jen likes the offer but won’t decide without Mike.', [
  { say:'I like it, but I need to talk to Mike first.', o:[
    { t:'I totally get it, my family does the same thing. Mike wants those ants gone too, right?', tier:'best' },
    { t:'You can decide on your own.', tier:'bad' },
    { t:'No problem, I’ll come back sometime.', tier:'ok' } ], tip:'Show support first. Bring the spouse into the need.' },
  { say:'Yeah, he hates the ants.', o:[
    { t:'Since I’m already here, would you mind giving him a quick call so we can get you done with the neighbors?', tier:'best' },
    { t:'Great, I’ll sign you up and you can tell him tonight.', tier:'bad' },
    { t:'Okay, when does he get home?', tier:'ok' } ], tip:'Ask for the call now. Never sign a one-legger who’s unsure.' },
  { say:'(on speaker) Mike: “Who is this? Is this a contract?”', o:[
    { t:'Hey Mike! Absolutely, and you wouldn’t want it any other way. We’re doing the Parkers and the Lees tomorrow, and if anything pops up between visits we come back free. Does 9 or 2 work for you two?', tier:'best' },
    { t:'It’s not really a contract.', tier:'bad' },
    { t:'Let me explain the whole service...', tier:'ok' } ], tip:'Use his name, keep it short, answer with confidence, close the couple.' },
  { say:'Mike: “I don’t know, I’m at work. Come back tonight.”', o:[
    { t:'Perfect. I’ll stop by right before dark to lock in the spot I’m holding. What’s the best number, and which pests are you seeing most?', tier:'best' },
    { t:'Okay, I’ll swing by sometime.', tier:'bad' },
    { t:'Can you just decide now?', tier:'ok' } ], tip:'A real callback: before dark, a held spot, and all 5 details.' },
]);

// ---------------- OBJECTIONS 5: CONTRACTS ----------------
const PRO_CONTRACT = [
  proL('pro-contract-1', '“Is this a contract?”', 5, [
    { h:'SAY YES, PROUDLY', icon:'ph-seal-check', pts:['“Absolutely! You wouldn’t want it any other way.”', 'Hesitate here and they’ll think it’s a trap'], say:'Nobody fears paper, rook. They fear your hesitation. So don’t hesitate.' },
    { h:'OR SIZE IT TO THEIR LIFE', icon:'ph-house-line', pts:['“Of course. Most neighbors do 3 to 5 years. Moving in the next 2? Great, we’ll just do 2.”', 'Pest control is a process, not an event', 'Most keep it as long as they own the home'], say:'Fit the agreement to their life. Suddenly it’s not scary.' },
    { h:'“I DON’T WANT TO SIGN A CONTRACT”', icon:'ph-handshake', pts:['They fear being stuck with something that doesn’t work', 'Give the guarantee: “If you have issues between services, we come back free.”', '“Three free tries to fix it, or we refund your last treatment.” Eye contact: “Fair?”'], say:'The guarantee answers the fear. Use your company’s real terms.' },
    { h:'“NOT FOR A YEAR”', icon:'ph-repeat', pts:['“Most neighbors keep us the whole time they live there.”', '“One or two treatments don’t work. Once the adults are gone, the babies hatch as soon as we stop.”'], say:'Two treatments is like going to the gym twice. It doesn’t count.' },
    { h:'“WHAT IF I CANCEL IN 6 MONTHS?”', icon:'ph-magnifying-glass', pts:['Ask what would make them cancel', 'Almost always “if it doesn’t work” → the guarantee', '“The [pest] hide their eggs where we can’t reach, so we come back every 3 months to break the cycle.”'], say:'Find the real fear, then answer that.' },
    { h:'BRING THE AGREEMENT IN EARLY', icon:'ph-pencil-simple', pts:['It moves the sale forward, not a scary form at the end', 'Know every field and signature before your first door'], say:'If you fumble the tablet, they fumble the decision.' },
    { h:'COMMITMENT AND CONSISTENCY', icon:'ph-sparkle', pts:['Robert Cialdini: people keep promises they say out loud', '“Does that sound fair?” gets a spoken yes before the signature'], say:'Get the yes out loud. People like to be the kind of person who keeps their word.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Answer “Is this a contract?” with “Absolutely!” and a smile, every time, no pause'], say:'Absolutely. With a smile. Every time.' },
  ], [
    { q:'“Is this a contract?” Best first word?', o:['“Well, technically...”', '“Absolutely!”', '“Kind of, but...”'], a:1, e:'Confidence answers the fear. Hesitation feeds it.' },
    { q:'What are they really afraid of?', o:['Being stuck with a service that doesn’t work', 'Paper', 'Lawyers'], a:0, e:'Answer it with the guarantee.' },
    { q:'“What if I want to cancel in 6 months?” Best move?', o:['Tell them the cancel fee', 'Ask what would make them cancel, then answer with the guarantee and the egg cycle', 'Say they can’t'], a:1, e:'Find the real fear and answer that.' },
  ]),
  proL('pro-contract-2', 'One-time service', 5, [
    { h:'ONE-TIME DOESN’T WORK', icon:'ph-hand-palm', pts:['Pests have breeding, feeding, nesting and hatching cycles', 'We rotate products so they don’t build tolerance', 'Stop after one and the next hatch has them calling back at full price'], say:'Say it with total confidence. One-time service is a waste of their money.' },
    { h:'THE 30-DAY LINE', icon:'ph-clock-countdown', pts:['“Within 30 days they’re right back. It takes multiple treatments to break the cycle.”', '“The only people who buy one-time are agents selling a house in a hurry.”'], say:'Unless they’re flipping the house tomorrow, one-time isn’t for them.' },
    { h:'WHY IT WEARS OFF ON PURPOSE', icon:'ph-seal-check', pts:['Products break down after about 90 days, by design, for safety', 'That’s why a schedule beats one spray'], say:'It’s supposed to wear off. That’s the safe part. The schedule is the working part.' },
    { h:'THE WEEDS PICTURE', icon:'ph-sparkle', pts:['Pests are like weeds', 'Pull them once and they’re back next month', 'Without seasonal maintenance, they return'], say:'Nobody weeds their yard once and calls it done for life.' },
    { h:'“I DON’T NEED IT IN WINTER”', icon:'ph-stack', pts:['“Winter is when we do some of our best work. It prevents surprises in spring.”', 'Box elder and stink bugs lay larvae behind siding to hatch in spring'], say:'Winter is when the spring bugs are hiding. That’s when you hit them.' },
    { h:'BECAUSE', icon:'ph-megaphone', pts:['“Because” connects facts and beats concerns', '“We treat once a season BECAUSE it’s the only way to break each pest’s breeding cycle.”'], say:'Put “because” in every answer. People need a reason.' },
    { h:'WANT TO KNOW MORE?', icon:'ph-play-circle', more:{ url:'https://www.youtube.com/watch?v=YSs3bUWgu0U', label:'Pest Geek: Why one-time service fails' }, pts:['Optional: why pest control isn’t a one-time fix'], say:'Optional homework. Tap it if you want the deep dive, bro.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Use “because” in every answer to a contract or one-time question'], say:'Because. Because. Because. All day.' },
  ], [
    { q:'Why doesn’t a one-time spray last?', o:['The tech is lazy', 'It misses the next hatch, and products are built to break down after about 90 days', 'Rain washes it off'], a:1, e:'Pests run in cycles, and products wear off by design.' },
    { q:'Who usually buys one-time service?', o:['Families with kids', 'Agents selling a house in a hurry', 'Homeowners with pets'], a:1, e:'That’s the only good fit for one-time.' },
    { q:'“I don’t need it in winter.” Best answer?', o:['“Winter is when we do some of our best work; it prevents surprises in spring”', '“We can skip winter”', '“Bugs die in winter”'], a:0, e:'Spring bugs are hiding in winter.' },
  ]),
  proL('pro-contract-3', 'The guarantee and expectations', 5, [
    { h:'CANCELS START WITH SURPRISES', icon:'ph-chart-line-up', pts:['No expectations set = angry customers and cancels', 'Many reps lose about 1 in 6 sales before the first service', 'Another 5–12% cancel by season’s end'], say:'You don’t get paid on signatures. You get paid on serviced accounts.' },
    { h:'THE GUARANTEE', icon:'ph-seal-check', pts:['“We come back to service inside or out any time you ask, within two business days, usually within 24 hours.”', 'Use your company’s real terms'], say:'Know your guarantee cold. It’s the best answer to half the objections you’ll hear.' },
    { h:'“I SEE BUGS AFTER YOU TREAT”', icon:'ph-eye', pts:['“More activity in the first ten days is common. It means it’s working, they’re trying to escape.”', '“Still a lot after a week? Call us and we’ll flush out the survivors.”'], say:'Tell them before it happens and they’ll trust you. Tell them after and it sounds like an excuse.' },
    { h:'THE 45-DAY RULE', icon:'ph-clock-countdown', pts:['Populations usually settle after two treatments', 'Pests should be under control in about 45 days'], say:'Forty-five days. Say the number. People like numbers.' },
    { h:'SAY IT AFTER THEY SIGN', icon:'ph-pencil-simple', pts:['“You may see more activity over the next 5 to 10 days. If you don’t notice a drop after two weeks, call us.”', 'Before they sign, it can raise a new concern'], say:'Expectations go AFTER the signature. Timing matters.' },
    { h:'“HOW DO I KNOW YOU’LL DO IT?”', icon:'ph-handshake', pts:['“My goal is to keep your home happy for life. The last thing I want is for you to cancel.”', 'Or: “With today’s discount I’m losing money on you. It only works if I deliver.”'], say:'Be honest about why you care. It’s because you want them for years.' },
    { h:'OWN THE OUTCOME', icon:'ph-hand-palm', pts:['Extreme Ownership: you own the result, not just the signature', 'A cancel you set up badly is your loss'], say:'If they cancel because you never told them about the bug flush, that’s on you, bro.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['After every signature, give the 5-to-10-day line before you leave the porch'], say:'Every signature, every time. Then go get the next one.' },
  ], [
    { q:'A new customer sees more bugs 3 days after treatment. What should they have been told?', o:['The product failed', 'More activity in the first 10 days means it’s working', 'Call the police'], a:1, e:'Set expectations right after they sign.' },
    { q:'About how long until pests are under control?', o:['1 day', 'About 45 days', '6 months'], a:1, e:'Usually after two treatments, about 45 days.' },
    { q:'When do you set expectations about extra activity?', o:['Before the price', 'Right after they sign', 'Never'], a:1, e:'Before they sign, it can raise a new concern.' },
  ]),
];
const PRO_CONTRACT_BOSS = proBoss('Engineer Ed', { skin:4, eyes:1, eyeStyle:'dot', hair:'waves', hairColor:0, face:'goatee', top:'polo', hat:'none', pants:'khaki', shoes:'sneaker', extra:'glasses' },
  'Ed reads every line. Answer with confidence, never hide the terms.', [
  { say:'So is this a contract?', o:[
    { t:'Absolutely! You wouldn’t want it any other way. Most neighbors do 3 to 5 years. Planning to move in the next two?', tier:'best' },
    { t:'Not really, it’s more of an agreement.', tier:'bad' },
    { t:'Yeah, but you can cancel.', tier:'ok' } ], tip:'Say yes proudly, then size it to his life.' },
  { say:'Why not just one treatment and see how it goes?', o:[
    { t:'Because pests run in cycles. One treatment gets the adults, then the eggs hatch in 30 days and you’re calling back at full price. We treat every season to break the cycle.', tier:'best' },
    { t:'One treatment won’t do much.', tier:'ok' },
    { t:'We don’t do that.', tier:'bad' } ], tip:'Use “because.” Explain the egg cycle.' },
  { say:'What if it doesn’t work?', o:[
    { t:'Then we come back free, as many times as it takes between visits. If we can’t fix it in three tries, we refund your last treatment. Does that sound fair?', tier:'best' },
    { t:'It always works.', tier:'bad' },
    { t:'You can call the office.', tier:'ok' } ], tip:'The guarantee answers the real fear. Then get the spoken yes.' },
  { say:'Fine. Fair enough.', o:[
    { t:'Great, what was your name? (after he signs) Heads up: you may see more bugs for 5 to 10 days. That’s them escaping. No drop in two weeks, call us.', tier:'best' },
    { t:'Awesome! So we also have rodent bait stations, and the shed, and...', tier:'bad' },
    { t:'Great, sign here and I’ll go.', tier:'ok' } ], tip:'Straight to paperwork, stop selling, set expectations after the signature.' },
]);

// ---------------- SWITCHOVERS (coming: Zak Kornfeld's pitch) ----------------
// Duncan 2026-12-15: hold. Zak's switchover pitch is the lead method; it gets broken down once his recordings arrive.

// ---------------- WORKING YOUR AREA ----------------
const PRO_AREA = [
  proL('pro-area-1', 'Run your shape like a pro', 5, [
    { h:'A SHAPE LASTS 3–4 DAYS', icon:'ph-house-line', pts:['Managed well, up to a week', 'Prep your next area the night before', 'Track every door in your app. Review with your manager before moving on'], say:'Burn through your area in a day and you’ll be begging for a new one by Wednesday.' },
    { h:'WHERE NOT TO KNOCK', icon:'ph-hand-palm', pts:['Trailer parks, apartments, commercial, low-income housing', 'Low-income areas can cost you 50%+ of those accounts', 'Signs: unkept yards, burglar bars, no garage, under 1,000 sq ft, unsafe after dark'], say:'A sale that cancels is worse than no sale. Knock where accounts stick.' },
    { h:'SPLIT IT IN HALF', icon:'ph-swap', pts:['Work one half in the morning, save the other', 'Alternate halves at different times of day', 'Talk to at least 90% of people before you move on'], say:'Half and half. Different times of day catch different people.' },
    { h:'MORNING KNOCKING', icon:'ph-clock-countdown', pts:['Expect about 33% fewer people home', 'Park along a fence or between houses, not in front', 'Signs of life: car in driveway, blinds open, A/C running, TV on, trash can already in'], say:'Morning is for reading houses. Knock the ones that look alive.' },
    { h:'THE 20-SECOND RULE', icon:'ph-timer', pts:['Ring, wait 10 sec. Knock 4 times, wait 10 sec.', 'Ring once more as you walk off', 'A minute at 100 doors wastes 1.5 hours'], say:'Twenty seconds. Then you’re gone. No porch camping.' },
    { h:'START WITH YOUR CUSTOMERS', icon:'ph-users-four', pts:['New area? Look up the nearest 25 existing customers', 'Note which homes to skip and which to use as references'], say:'Your customers are your references. Know them before you knock their neighbors.' },
    { h:'STAY IN CHARACTER', icon:'ph-person-simple-run', pts:['Neighbors are watching between doors', 'Walk with intensity, tablet firm at your side', 'Speed-walk, cut across yards, never fresh sod'], say:'Every window on the street is watching you walk. Look like you’re winning.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Before your first door, split your shape in half on the map', 'Pick your morning half'], say:'Two minutes with the map. Saves you two days of area.' },
  ], [
    { q:'How long should one shape last when it’s managed well?', o:['1 afternoon', '3 to 4 days, up to a week', 'A whole month'], a:1, e:'Work it in halves, at different times of day.' },
    { q:'Which is a sign someone is home in the morning?', o:['Trash can already brought in while others are still out', 'Grease spots on an empty driveway', 'Closed blinds'], a:0, e:'Look for signs of life before you knock.' },
    { q:'How long do you wait at a door in total?', o:['About 20 seconds', '2 minutes', 'Until they answer'], a:0, e:'The 20-second rule.' },
  ]),
  proL('pro-area-2', 'Re-knocks and the bandwagon', 5, [
    { h:'RE-KNOCK AFTER 4:30', icon:'ph-repeat', pts:['People are home', 'They’ve seen you working all day', 'You can drop the names of neighbors you sold'], say:'4:30 is when the street wakes up. Go back to your morning half.' },
    { h:'KNOCK EVERY DOOR AT NIGHT', icon:'ph-door', pts:['Even if it looks empty', 'People park in garages and close blinds at night'], say:'Dark house in the evening? Somebody’s probably on the couch. Knock.' },
    { h:'NAME-DROP IN ORDER', icon:'ph-list-numbers', pts:['1 Someone you just sold', '2 A current customer', '3 Someone you recently talked to', 'People buy when a neighbor already has'], say:'“I just set up the Parkers” beats every line in the guide.' },
    { h:'REFERRAL OPENERS', icon:'ph-hand-waving', pts:['“You must be Cindy! Your neighbor Kathy sent me over.”', 'Point to Kathy’s house and wait for her to look', 'You show up as a friend, not a stranger'], say:'Point and wait. Let her look at Kathy’s house. That pause does the work.' },
    { h:'KNOCKED A CUSTOMER?', icon:'ph-smiley', pts:['Laugh it off: “My mistake, I was in the zone!”', 'Remind them about free re-services', 'Note them as a reference, ask for a referral'], say:'Turn the oops into a referral. Every time.' },
    { h:'THE MIDSUMMER RE-KNOCK', icon:'ph-chart-line-up', pts:['People see an ad about 7 times before buying', 'Reps sell more on re-knocks: awareness, timing, technique, heat', 'Set it up: “Bad timing? I’ll be back through in a few months.”'], say:'Top reps work 10 to 15 shapes all summer and keep cycling. The second pass pays.' },
    { h:'SYSTEMS WIN', icon:'ph-sparkle', pts:['Atomic Habits: you fall to the level of your systems', 'A re-knock schedule is a system', '“Hoping for a good area” isn’t'], say:'Build the system once. Let it carry you all summer.' },
    { h:'WATCH: THE DOUBLE KNOCK', icon:'ph-play-circle', video:{ yt:'f9rpnBOEZLc', mins:10, by:'D2D Experts' }, pts:['Revisiting doors'], say:'Watch how they work the second knock. Then go do it at 4:30.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['At 4:30, go back to your morning half', 'Open every re-knock with a neighbor you sold'], say:'4:30. Morning half. Neighbor names. Go.' },
  ], [
    { q:'When does the evening re-knock start?', o:['Noon', 'About 4:30 PM', 'After 9 PM'], a:1, e:'People are home and have seen you all day.' },
    { q:'Which name do you drop first?', o:['Someone you just sold today', 'A celebrity', 'Your manager'], a:0, e:'Fresh sales on the same street work best.' },
    { q:'Why do re-knocks sell more than first passes?', o:['People forget you', 'Prices go up', 'Awareness, better timing, better technique and warmer weather'], a:2, e:'People need to see an ad about 7 times.' },
  ]),
  proL('pro-area-3', 'Saturated areas', 6, [
    { h:'EVERYONE’S HEARD THE PITCH', icon:'ph-users-four', pts:['Late summer, competitive areas, three companies on one street', '“Hi, I’m with ___ pest control” gets a no before you finish', 'The usual opener is the problem'], say:'If they’ve heard your opener five times this week, it’s not an opener anymore. It’s a trigger.' },
    { h:'PATTERN INTERRUPT', icon:'ph-sparkle', pts:['People run on autopilot scripts', 'A surprise breaks the script: they have to stop and think', 'That moment is your 15 seconds'], say:'Break their autopilot and you get a real human for fifteen seconds. Use them.' },
    { h:'OWN THE OBVIOUS', icon:'ph-smiley', pts:['“I realize I’m probably the fifth bug guy” (smile, chuckle)', '“I’m just finding the last people who don’t have it yet. Pretty much everyone does by now.”', 'Disarms the objection AND builds the bandwagon'], say:'Say their objection before they can. Then it’s yours, not theirs.' },
    { h:'INTERRUPTS THAT WORK', icon:'ph-list-numbers', pts:['Closed door: answer SOFTER, not louder', 'Dark screen door: “Are you in there?” (squint, head side to side)', 'From 10–15 feet: one eyebrow raise with your hi', 'Cooking: “Smells good! Got room for one more?”'], say:'Soft voice, eyebrow, a little joke. Small surprises, big difference.' },
    { h:'DON’T START WITH “PEST CONTROL”', icon:'ph-megaphone', pts:['Start with the neighbors, or something on their house', 'Lead with the gap competitors miss here: stink bugs, carpenter bees, ticks, rodent exclusion'], say:'Your first sentence should be something the last four guys didn’t say.' },
    { h:'RULES FOR INTERRUPTS', icon:'ph-hand-palm', pts:['Stay professional. A trick kills trust', 'Humor once, then get serious and specific', 'Protect your name in the neighborhood'], say:'One laugh, then business. You’re funny, not a clown.' },
    { h:'THE OBSTACLE IS THE WAY', icon:'ph-compass', pts:['Ryan Holiday: what stands in the way becomes the way', 'Every rep who quits a saturated street leaves more doors for you', 'Pink: be clear and memorable, not loud'], say:'Saturated is just another word for “the other guys gave up.”' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Write 3 openers that don’t start with your company name', 'Test each on 10 doors', 'Keep the one that gets the most second sentences'], say:'Thirty doors, three openers. Science, bro.' },
  ], [
    { q:'Why do normal openers fail in saturated areas?', o:['People hate bugs', 'Homeowners answer on autopilot before you finish', 'The prices are wrong'], a:1, e:'Break the pattern to get a real response.' },
    { q:'Which is a good pattern interrupt?', o:['Knocking louder', '“I’m probably the fifth bug guy” with a smile', 'Talking faster'], a:1, e:'Own the obvious objection before they can say it.' },
    { q:'Someone says “Who is it?” through a closed door. What do you do?', o:['Shout so they hear', 'Walk away', 'Answer softly with your name and company'], a:2, e:'They open the door to hear you.' },
  ]),
];
const PRO_AREA_BOSS = proBoss('Seen-It-All Sue', { skin:1, hair:'short', hairColor:5, face:'none', top:'robe', hat:'none', pants:'sweats', shoes:'slippers', extra:'curlers' },
  'Late August. Three companies knocked Sue’s street this week.', [
  { say:'Let me guess. Pest control?', o:[
    { t:'(smile) Yep, I’m probably the fifth bug guy this week. I’m just finding the last few people who don’t have it yet.', tier:'best' },
    { t:'Hi! I’m with SLAB Pest, do you have a minute?', tier:'bad' },
    { t:'Not exactly, it’s more of a home service.', tier:'ok' } ], tip:'Own the obvious. It disarms her and builds the bandwagon.' },
  { say:'Well, I’m one of them. Don’t have it.', o:[
    { t:'Perfect. I just set up the Garcias two doors down. The thing everyone here is fighting is stink bugs, and most companies won’t guarantee them. We do.', tier:'best' },
    { t:'You should really get it.', tier:'ok' },
    { t:'Why not?', tier:'bad' } ], tip:'Name a sold neighbor and lead with a gap the others miss.' },
  { say:'The last guy said that too.', o:[
    { t:'Fair! Then let me show you instead of telling you. See those little gaps at the base of the brick? That’s the spiders’ highway. Come look.', tier:'best' },
    { t:'He was lying, we’re better.', tier:'bad' },
    { t:'We’re different, I promise.', tier:'ok' } ], tip:'Don’t argue about other companies. Show her something on her own house.' },
  { say:'Huh. Okay, what would that cost?', o:[
    { t:'Good question. Have you had pest control before? Let me walk you through how it works first.', tier:'best' },
    { t:'$49 a month.', tier:'bad' },
    { t:'It’s cheap, everybody’s doing it.', tier:'ok' } ], tip:'The golden question. Value first, then the number.' },
]);

// ---------------- BODY LANGUAGE ----------------
const PRO_BODY = [
  proL('pro-body-1', 'Your body at the door', 5, [
    { h:'CREATE YOUR OFFICE', icon:'ph-house-line', pts:['Knock, step back a few feet, inviting posture', 'Non-hinge side of the screen door, so it isn’t a wall', '45-degree angle, not squared up. Logo showing'], say:'Your office is the porch. Set it up the same way every time.' },
    { h:'EYE CONTACT WITH RHYTHM', icon:'ph-eye', pts:['Hold about 3 seconds on your intro. Longer is weird', 'Glance at your logo as you say your company, then back', 'Break by looking up or to the side, never down. No sunglasses'], say:'Three seconds, look away, come back. It’s a rhythm, not a staring contest.' },
    { h:'SMILE', icon:'ph-smiley', pts:['Your greatest asset. Emotions are contagious', 'Polite and professional, not timid or eager', 'Looking desperate hands over control'], say:'Smile like you already know they’re going to like you.' },
    { h:'NOD', icon:'ph-check-circle', pts:['Nod slightly when you ask for a yes', '“Neighbors are seeing a lot of ants. You’ve probably seen the same.” (nod)', 'Never shake your head no'], say:'You nod, they nod. Works like a yawn.' },
    { h:'POSTURE AND MIRRORING', icon:'ph-person-simple-run', pts:['Straight and relaxed. No slouching', 'They lean back, you lean back about 5 seconds later', 'Never mirror crossed arms. Model the open posture'], say:'Mirror the good stuff, model the rest.' },
    { h:'ILLUSTRATORS', icon:'ph-hand-waving', fig:'bug', pts:['Slowly extend your whole arm to point at neighbors', 'Touch the wall to show how far the treatment goes', 'Hand as a bug walking across the product, then flip it over dead'], say:'The bug flip. Do it at every door. People love it.' },
    { h:'WHAT KILLS YOU', icon:'ph-hand-palm', pts:['Shuffling feet, shifty eyes, fidgety hands, jerky moves', 'A timid face, a “deer in the headlights” forehead, looking down', 'They object? Keep eye contact and smile'], say:'Look down after an objection and you just told them they won.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Before each door: 45-degree angle, logo showing, smile on before it opens'], say:'Three-point check. Every door. It becomes automatic by lunch.' },
  ], [
    { q:'Where do you stand at a screen door?', o:['Right in front of the handle', 'On the non-hinge side, at an angle', 'On the hinge side'], a:1, e:'So the door isn’t a wall between you.' },
    { q:'How long do you hold eye contact on your intro?', o:['About 3 seconds', 'The whole time', 'Never'], a:0, e:'Then glance at your logo and come back.' },
    { q:'The customer objects. Your first non-verbal reaction?', o:['Look down and think', 'Shake your head', 'Keep eye contact and smile'], a:2, e:'Looking down says “you stumped me.”' },
  ]),
  proL('pro-body-2', 'Reading them', 6, [
    { h:'BASELINE FIRST', icon:'ph-eye', pts:['Joe Navarro, What Every BODY Is Saying', 'Notice how they act in the first seconds', 'A CHANGE from that baseline means more than any one gesture'], say:'Everyone fidgets different. Learn their normal, then watch for changes.' },
    { h:'CLUSTERS, NOT ONE SIGN', icon:'ph-stack', pts:['One nose touch means nothing', 'Nose touch + looking down-right + neck scratch in 10 seconds: probably not honest'], say:'One sign is noise. Three signs is a message.' },
    { h:'THE FEET DON’T LIE', icon:'ph-person-simple-run', pts:['Navarro: the feet are the most honest part of the body', 'Feet pointed at you: engaged', 'Feet turning to the street or inside: they want out, even while smiling'], say:'Watch the feet, bro. The face is lying to you. The feet never do.' },
    { h:'PACIFYING', icon:'ph-hand-palm', pts:['Touching the neck, rubbing the forehead, stroking arms, big exhales', 'That’s stress', 'Slow down, soften your voice, help them relax'], say:'When they start soothing themselves, back off the gas a little.' },
    { h:'FRONTING VS. TURNING AWAY', icon:'ph-users-three', pts:['People face what they like', 'They turn their torso away from what they don’t', 'Chest turned away? Give them something to look at or hold'], say:'If their chest turns away, you lost them. Hand them the tablet and win them back.' },
    { h:'THE STONE', icon:'ph-hand-palm', pts:['Arms folded, blank face, no questions', 'Hand them your tablet or the price sheet', 'Once the arms unfold, they relax and listen'], say:'Arms crossed? Give them something to hold. Hard to hold a tablet with crossed arms.' },
    { h:'HAND ON THE KNOB', icon:'ph-door', pts:['They’re keeping control', 'Step back, point out neighbors, nests, weep holes. Squat to show entry points', 'When they step out to look, they handed you control'], say:'Get them off the knob and out onto the porch. Then it’s your office.' },
    { h:'WATCH: TONALITY & BODY LANGUAGE', icon:'ph-play-circle', video:{ yt:'vjj9qOxGCgk', start:364, mins:8, by:'Jordan Belfort' }, pts:['From 6:04'], say:'Watch this from where it starts. How you look and sound decides the sale before your words do.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Watch the feet at every door', 'Note how often they pointed away right before a no'], say:'Feet, all day. You’ll start seeing the no before they say it.' },
  ], [
    { q:'Which part of the body is hardest to fake, per Navarro?', o:['The smile', 'The feet', 'The eyes'], a:1, e:'People control their faces, not their feet.' },
    { q:'Folded arms and a blank face. Best move?', o:['Talk louder', 'Cross your arms too', 'Hand them the tablet or price sheet'], a:2, e:'Get them involved and the arms unfold.' },
    { q:'One nose touch means they’re lying. True or false?', o:['True', 'False: look for a cluster of signs', 'Only in the evening'], a:1, e:'Clusters, not single gestures.' },
  ]),
  proL('pro-body-3', 'Buying signs and green lights', 5, [
    { h:'BUYING SIGNS: THE BODY', icon:'ph-check-circle', pts:['Suddenly relaxing, moving closer, hand off the door', 'Nodding along, craning to see your visuals', 'More eye contact, touching their chin'], say:'Their body says yes way before their mouth does.' },
    { h:'BUYING SIGNS: THE WORDS', icon:'ph-megaphone', pts:['“How much is it?” “How long does it take?”', '“Do we have to leave the house?” “Is this safe?” “Can you do my shed?”', 'Anything starting with “If we were to buy...”'], say:'Every one of these is them trying it on. Close.' },
    { h:'THINGS GO UP', icon:'ph-chart-line-up', pts:['Navarro: when people feel good, their bodies rise', 'Toes point up, eyebrows lift, they stand taller', 'When they feel bad, everything sinks'], say:'Watch for the lift. That’s the moment.' },
    { h:'READING PEOPLE IS LIKE DRIVING', icon:'ph-traffic-signal', fig:'traffic', pts:['GREEN: a buying sign. Keep going, full speed', 'YELLOW or RED: resolve the concern, then back to building need', 'All green lights? You can close in 5 minutes'], say:'Green, go. Yellow, fix it. Red, fix it harder. Then go.' },
    { h:'CLOSE ON THE SIGN', icon:'ph-check-circle', pts:['See a buying sign? Close right then', 'Wherever you are in the pitch', 'Concerns are easier to resolve after they agree'], say:'Don’t finish your speech if they’re already sold, bro.' },
    { h:'PERSIST WHEN THE SIGNS SAY YES', icon:'ph-repeat', pts:['Concerns but solid buying signs? They want it', 'Keep building need, value and urgency'], say:'Their mouth says “I don’t know.” Their feet say “I’m in.” Believe the feet.' },
    { h:'COMFORT AND DISCOMFORT', icon:'ph-sparkle', pts:['Navarro: the two signals that matter', 'Move them from discomfort to comfort', 'Notice the moment it happens'], say:'Your whole job at the door: make them comfortable, then ask.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Every buying sign: close within 10 seconds', 'Count your closes off a sign'], say:'See a sign, ask. Ten seconds. Count them tonight.' },
  ], [
    { q:'She takes her hand off the door and steps closer. What is it?', o:['A sign to leave', 'A buying sign: close now', 'Nothing'], a:1, e:'Close on buying signs, wherever you are.' },
    { q:'In the driving picture, what’s a green light?', o:['An objection', 'A closed door', 'A buying sign'], a:2, e:'Green means keep going, full speed.' },
    { q:'Nodding, asking questions, but “money’s tight.” What do you do?', o:['Persist: keep building value and urgency, then close again', 'Leave right away', 'Drop the price by half'], a:0, e:'Solid buying signs mean they want it.' },
  ]),
];
const PRO_BODY_BOSS = proBoss('Poker-Face Pete', { skin:2, hair:'buzz', hairColor:5, face:'mustache', top:'flannel', hat:'none', pants:'jeans', shoes:'boots', extra:'none' },
  'Pete barely talks. Read his body and close at the right moment.', [
  { say:'(arms crossed, feet pointed at the street) ...Yeah?', o:[
    { t:'(step back, angle toward the neighbors) Hey, quick one. Want to see what I found on the Hendersons’ eaves? Here, look at this. (hand him the tablet)', tier:'best' },
    { t:'(cross your arms too) So, pest control.', tier:'bad' },
    { t:'(step closer) I’ll be quick, I promise.', tier:'ok' } ], tip:'The stone: get him involved. Hand him something to hold.' },
  { say:'(arms unfold, he looks at the tablet) Hm.', o:[
    { t:'Those are wasp nests. Your eaves are the same build. I need to knock those down before they get into the vents. (point at his eaves, nod)', tier:'best' },
    { t:'So do you want it?', tier:'ok' },
    { t:'Let me explain our whole history first.', tier:'bad' } ], tip:'He came out of the defensive zone. Create the need on his own house.' },
  { say:'(rubs his neck, exhales) I don’t know, man.', o:[
    { t:'(slow down, softer) Totally fine. Most guys on this street felt the same until they saw it was just once a season. No pressure.', tier:'best' },
    { t:'(talk faster) It’s a great deal, everyone’s doing it!', tier:'bad' },
    { t:'Okay, I’ll come back.', tier:'ok' } ], tip:'Pacifying = stress. Slow down and help him relax.' },
  { say:'(steps closer, touches his chin) Do you guys do ticks?', o:[
    { t:'Absolutely, and I’ll include them free if we get you on with the Hendersons tomorrow. 9 or 2?', tier:'best' },
    { t:'Yes. Also, let me tell you about our rodent program...', tier:'ok' },
    { t:'Let me finish explaining the service first.', tier:'bad' } ], tip:'Steps closer, chin touch, a buying question. Green light: close now.' },
]);

// ---------------- CLOSING ----------------
const PRO_CLOSE = [
  proL('pro-close-1', 'Always be closing', 5, [
    { h:'THEY EXPECT YOU TO ASK', icon:'ph-handshake', pts:['They know why you’re there', 'Never be afraid to ask, especially once they’ve listened'], say:'You knocked on their door with a tablet, bro. They know. Ask.' },
    { h:'CLOSE EARLY', icon:'ph-clock-countdown', pts:['An early close shows you where they stand', 'Concerns only come out after you close', 'Share just enough to get a decision'], say:'The real objection hides until you ask. So ask early and find it.' },
    { h:'EVERYONE IS A NO AT FIRST', icon:'ph-hand-palm', pts:['After the first close, almost everyone says no or wants more', '“I don’t know,” said slowly = not enough benefits yet', 'Even the best reps close first try only about 30% of the time'], say:'Most sales take four or five closes. The first no is just the start.' },
    { h:'SMALL YESES ADD UP', icon:'ph-check-circle', pts:['“Does that make sense?” after every key point', 'Statements with “right?” and a nod', 'Yes-or-yes: “Seeing the wasps more in front or back?”'], say:'Stack small yeses. By the final close, yes is a habit.' },
    { h:'ASSUMPTIVE LANGUAGE', icon:'ph-megaphone', pts:['“When my service professional comes out...”', 'Every question is a bridge: “Do you treat the garage?”', '→ “Absolutely. What time can you open it, 2 or 5?”'], say:'Talk like it’s already happening. Because it is.' },
    { h:'NEVER SOUND INSECURE', icon:'ph-hand-palm', pts:['Never: “So what do you think?”', 'Never: “Does this sound like something you want?”', 'Everyone gets pest control eventually. From you or online'], say:'Ask weak, get weak. “So what do you think” gets you “I’ll think about it.”' },
    { h:'WHEN TO STOP', icon:'ph-traffic-signal', pts:['2–3 hard no’s in the first 20 seconds: move on', 'Heard the whole pitch with no 3 hard no’s before the price sheet? Stay persistent'], say:'Know the difference between a hard no and a scared maybe.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Close at least 3 times on every door that lets you finish', 'Count closes, not just sales'], say:'Three closes per pitch. Count them. That number predicts your paycheck.' },
  ], [
    { q:'About how often do top reps close on the first try?', o:['About 90%', 'About 30%', 'Almost never'], a:1, e:'Most sales take four or five closes.' },
    { q:'Which is an insecure close to avoid?', o:['“So what do you think?”', '“Does 4 or 6 work better?”', '“What was your name?”'], a:0, e:'Weak asks get trained answers.' },
    { q:'“I’m not sure I need it,” said slowly, usually means...', o:['A hard no', 'They’re a renter', 'They haven’t heard enough benefits yet'], a:2, e:'Tip the scale and close again.' },
  ]),
  proL('pro-close-2', 'The seven closes', 7, [
    { h:'1. CHOICE CLOSE', icon:'ph-swap', pts:['“We’re doing Robert at 3. I can do you right after. 4–6 or 5–7?”', 'Bold, respectful of their time, uses the bandwagon', 'Very effective'], say:'Not yes or no. This or that. Both are yes.' },
    { h:'2. ASK FOR THEIR BUSINESS', icon:'ph-handshake', pts:['“If I can get you scheduled while I’m here with your neighbors, I’ll take care of the ticks for you. Does that sound fair?”', 'Straight and direct'], say:'Sometimes you just ask. Clean and simple.' },
    { h:'3. URGENCY CLOSE', icon:'ph-clock-countdown', pts:['“You know how it gets in the next few weeks. I’ve got two spots left at half off. Does this evening work?”', 'Urgency from the season and your route'], say:'The bugs get worse and the spots run out. Both are true.' },
    { h:'4. ASSUMPTIVE CLOSE', icon:'ph-check-circle', pts:['“After we treat you’ll see more activity a week or so. We’ll be back in 3 months before the eggs repopulate. Make sense?” (nod)', '“Perfect, let me grab some info.”'], say:'Talk about after the sale. Their nod is the yes.' },
    { h:'5. SEND-A-COPY CLOSE', icon:'ph-pencil-simple', pts:['“I’ll email you a copy of everything we went over, plus the guarantee. What was your email?”', 'For slow, skeptical people. Lowers their guard'], say:'The skeptics love paperwork. Give them some.' },
    { h:'6. SILENT CLOSE', icon:'ph-speaker-low', pts:['After building value: “...and that’s for everything.”', 'Then break eye contact like you don’t care either way', 'They say “Okay”: “Let me grab some info and get out of your hair.”'], say:'Say it, then shut up. Whoever talks next loses.' },
    { h:'7. SINCERITY CLOSE', icon:'ph-sparkle', pts:['After a few closes, when they like you but are on the fence', 'Drop the pitch voice: slower, softer, steady eyes', '“I’m really proud of what I do. I wouldn’t be here if I didn’t believe this makes your home better. Get on with everyone and I’ll take another $25 off to prove it. Fair?”'], say:'No pitch. Just real. Say only what’s true, use it once, then stop talking.' },
    { h:'MIX THEM', icon:'ph-repeat', pts:['Vary the close after each ace so you don’t sound canned', 'A good run: choice → ace + ask → ace + urgency → sincerity'], say:'Four closes, four different flavors. Never the same one twice in a row.' },
    { h:'NEXT OPEN SPOT', icon:'ph-clock-countdown', pts:['Book the next available spot', 'Monday’s sale booked for Thursday invites a cancel', 'Customers who see the service fast stay solid'], say:'Every day between the yes and the service is a day to change their mind.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Use at least 3 different closes on one door before you leave it'], say:'Three different closes, one door. Then do it again.' },
  ], [
    { q:'“Would 4 to 6 or 5 to 7 work better?” Which close is that?', o:['Choice close', 'Silent close', 'Send-a-copy close'], a:0, e:'Two options, both a yes.' },
    { q:'When do you use the sincerity close?', o:['First thing at the door', 'After several closes, when they like you but are on the fence', 'Never'], a:1, e:'Once, near the end, and only say what’s true.' },
    { q:'Why book the next open spot, not later in the week?', o:['The tech gets bored', 'The longer the wait, the more they talk themselves out of it', 'It’s cheaper'], a:1, e:'Fast service keeps the sale solid.' },
  ]),
  proL('pro-close-3', 'Solidify the sale', 6, [
    { h:'IT’S NOT DONE AT YES', icon:'ph-hand-palm', pts:['Many reps lose about 1 in 6 sales before the first service', 'Another 5–12% cancel by season’s end', 'Solidifying is how you keep them'], say:'A yes is a down payment. Solidifying is how you get paid.' },
    { h:'STRAIGHT TO PAPERWORK', icon:'ph-pencil-simple', pts:['“Great, what was your name?” and start typing', 'Stop selling. Rambling triggers new concerns', 'Talk about THEM: how long here, where they lived before'], say:'They said yes. Stop pitching. Start chatting.' },
    { h:'GET THE DETAILS RIGHT', icon:'ph-list-numbers', pts:['A misspelled address = a tech who can’t find the home', 'Their primary email', 'Exactly which pests to target'], say:'Sales get lost every year to typos. Don’t be that guy.' },
    { h:'BUILD THE RELATIONSHIP', icon:'ph-smiley', pts:['Use their name at least 3 times', 'Find what they’re proud of: yard, car, team, family photos', 'Leave them thinking: “He was just a good guy.”'], say:'Carnegie: a person’s name is the sweetest sound to them. Use it.' },
    { h:'FIRM UP THE COMMITMENT', icon:'ph-handshake', pts:['“Can you show my tech exactly where you saw the spiders?”', 'Their yes tells them to be home, and why'], say:'Give them a job. People show up for jobs.' },
    { h:'SET EXPECTATIONS', icon:'ph-eye', pts:['More activity for 5–10 days. No drop in 2 weeks? Call us', 'Why pests may show up: construction, a lake, trees, a neighbor without service', '“If anything pops up, will you call so we can take care of you?”'], say:'Surprises cause cancels. Tell them what’s coming.' },
    { h:'ASK FOR REFERRALS', icon:'ph-users-four', pts:['Referrals can add up to 20% more sales', '“Which neighbors could I also help?”', 'Got a name? “Could we call them right now while I have room?”'], say:'Your happiest customer is standing right there. Ask who else.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Ask every customer you sign for one referral', 'Try to call that person while you’re still on the porch'], say:'One referral per sale. Call it from the porch.' },
  ], [
    { q:'The customer just said yes. What’s next?', o:['Explain the service again in detail', '“Great, what was your name?” and start the paperwork', 'Leave right away'], a:1, e:'Stop selling. Rambling can trigger a new concern.' },
    { q:'How many times should you use their name before you leave?', o:['Once', 'At least three', 'Never'], a:1, e:'It builds the relationship and helps retention.' },
    { q:'Referrals can add about how much to your sales?', o:['1%', 'Up to 20%', '200%'], a:1, e:'Ask for one on every sale.' },
  ]),
];
const PRO_CLOSE_BOSS = proBoss('Fence-Sitter Fran', { skin:6, eyes:5, eyeStyle:'dot', hair:'bob', hairColor:0, face:'none', top:'crew', hat:'none', pants:'jeans', shoes:'sneaker', extra:'glasses' },
  'Fran agrees with everything and still won’t commit. Close her, then make it stick.', [
  { say:'That all makes sense. Let me think about it.', o:[
    { t:'Totally. We’re doing the Johnsons at 3, I can do you right after. Would 4 to 6 or 5 to 7 work better?', tier:'best' },
    { t:'So what do you think?', tier:'bad' },
    { t:'Okay, I’ll check back next week.', tier:'bad' } ], tip:'Close again with a choice. Never ask “what do you think?”' },
  { say:'Hmm, I’m still not sure.', o:[
    { t:'Lots of neighbors have spiders in the garage. If we get you on today, I’ll have my tech do the garage too. You’re here tomorrow at 4?', tier:'best' },
    { t:'Would 4 to 6 or 5 to 7 work better?', tier:'ok' },
    { t:'It’s a really good deal.', tier:'bad' } ], tip:'New ace, different close. Never the same close twice in a row.' },
  { say:'You’ve been really nice. I just don’t know.', o:[
    { t:'(slower, softer) I’m really proud of what I do. I wouldn’t be here if I didn’t believe it’d make your home better. Get on with everyone and I’ll take another $25 off to prove it. Fair?', tier:'best' },
    { t:'Come on, everyone’s doing it!', tier:'bad' },
    { t:'Here’s my card if you change your mind.', tier:'bad' } ], tip:'The sincerity close: after several closes, real and simple, then stop talking.' },
  { say:'Okay. Fine, let’s do it.', o:[
    { t:'Awesome! What was your name? (types) Fran, how long have you lived here? ... Can you show my tech where you’ve seen the spiders?', tier:'best' },
    { t:'Great! So let me tell you about our rodent program too...', tier:'bad' },
    { t:'Great, sign here.', tier:'ok' } ], tip:'Straight to paperwork, use her name, firm up the commitment.' },
]);

// ---------------- MENTALITY ----------------
const PRO_MIND = [
  proL('pro-mind-1', 'Own everything', 5, [
    { h:'EXTREME OWNERSHIP', icon:'ph-hand-palm', pts:['Jocko Willink and Leif Babin: no bad teams, only bad leaders', 'On the doors, you lead your own day', 'Bad area, bad weather, bad customers: none of it is the reason'], say:'Nobody’s coming to save your summer, rook. You own it. All of it.' },
    { h:'WEAK THOUGHTS, STRONG THOUGHTS', icon:'ph-swap', pts:['“This job sucks” → “This job lets me grow and challenge myself.”', '“My area sucks” → “This area is great. Plenty of reps have won here.”', 'There’s no such thing as a bad area'], say:'Swap the thought before it swaps your day.' },
    { h:'THREE KINDS OF REPS', icon:'ph-list-numbers', pts:['Hard workers with average skills', 'Skilled reps who coast', 'Hard workers with great skills. They win'], say:'Be number three. Work like the grinder, practice like the pro.' },
    { h:'THE MATH OF EFFORT', icon:'ph-chart-line-up', pts:['About 200 accounts a summer takes every scheduled hour', 'Top reps work 1–3 extra hours a day', '1 extra hour a day ≈ 100 hours ≈ $5,000–7,500'], say:'One hour. That’s the whole gap between you and a truck in August.' },
    { h:'DISCIPLINE EQUALS FREEDOM', icon:'ph-sparkle', pts:['Jocko again', 'At the morning meeting every day, 7 hours of sleep, phone in your pocket, lunch packed', 'The disciplined rep has options in September'], say:'Discipline now, freedom later. Comfort now, broke later.' },
    { h:'HOW YOU DO ONE THING', icon:'ph-repeat', pts:['…is how you do everything', 'Today is tally marks toward who you’re becoming', 'Slipping today makes slipping tomorrow easier'], say:'Every door counts twice. Once for the sale, once for who you’re turning into.' },
    { h:'WIN BY A NOSE', icon:'ph-flag-checkered', pts:['3–4% better in each area moves you into the top 20%', 'Then the top 10%', 'The lead compounds'], say:'You don’t need to be twice as good. Just a nose better at everything.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['When something goes wrong, say out loud what YOU could do differently', 'Before you say anything about the customer or the area'], say:'Own it out loud. It feels weird for a day, then it makes you money.' },
  ], [
    { q:'Your area is “dead.” What does an owner say?', o:['“My manager gave me a bad area”', '“Plenty of reps have won here. What can I change?”', '“I’ll drive around for a better one”'], a:1, e:'There’s no such thing as a bad area.' },
    { q:'Which rep wins in the long run?', o:['The skilled rep who coasts', 'The hard worker who never practices', 'The hard worker with great skills'], a:2, e:'Work ethic plus skill.' },
    { q:'About what is one extra hour a day worth over a summer?', o:['About $50', 'About $5,000–7,500', 'Nothing'], a:1, e:'About 100 hours over a summer.' },
  ]),
  proL('pro-mind-2', 'Rejection is the job', 5, [
    { h:'EVERY SALE STARTED AS A NO', icon:'ph-hand-palm', pts:['Nearly everyone you sell first said “not interested”', 'Rejection isn’t failing', 'It’s the price of the door that says yes'], say:'Every no is a toll booth on the way to the yes. Pay it and keep driving.' },
    { h:'THE LOSS MINDSET', icon:'ph-eye', pts:['Too many no’s and you start expecting no before you knock', 'Customers feel it and dismiss you fast', 'Top reps expect sales. Work to win, not to avoid a zero'], say:'If you expect the no, you’ll get it. They can smell it.' },
    { h:'EXPLAIN IT RIGHT', icon:'ph-list-numbers', pts:['Daniel Pink, To Sell Is Human. After a no, ask:', 'Permanent? No, it was one door', 'Pervasive? No, one person. Personal? No, they don’t know you'], say:'One door, one person, not about you. Next.' },
    { h:'ASK, DON’T PUMP', icon:'ph-megaphone', pts:['Before a tough door: “Can I do this?”', 'Not just “I can do this!”', 'Your brain answers with reasons, and reasons last longer than hype'], say:'Ask yourself the question. Your brain will hand you the reasons.' },
    { h:'THE OBSTACLE IS THE WAY', icon:'ph-compass', pts:['Ryan Holiday, from Marcus Aurelius’ Meditations', 'What stands in the way becomes the way', 'A slammed door is practice. A tough street is the one others quit'], say:'The hard street is your street. Everybody else already left.' },
    { h:'PERCEPTION', icon:'ph-eye', pts:['There’s always a way through or around', 'How you see it matters, in sales and in life'], say:'Same door, same no. One rep quits, one rep learns. Pick.' },
    { h:'PEOPLE ARE BUYING YOU', icon:'ph-smiley', pts:['Don’t be a robot. Connect human to human', 'A rep still smiling at door 90 is selling something no flyer can'], say:'The hundredth door should get the same you as the first.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['After your next 3 no’s: permanent? pervasive? personal?', 'Then knock the next door'], say:'Three questions, three no’s. Then knock.' },
  ], [
    { q:'A customer slams the door. Which thought is healthy?', o:['“I’m bad at this”', '“Everyone here hates me”', '“That was one person on one door. Next.”'], a:2, e:'Not permanent, not pervasive, not personal.' },
    { q:'Per Pink, which self-talk works better before a tough door?', o:['“Can I do this?”', 'Silence', '“I’ll probably fail”'], a:0, e:'Questions bring up reasons.' },
    { q:'What is the “loss” mindset?', o:['Losing your tablet', 'Expecting a no before you knock', 'Losing a contest'], a:1, e:'Customers feel it. Expect the sale.' },
  ]),
  proL('pro-mind-3', 'Beat avoidance', 6, [
    { h:'AVOIDANCE IS THE SILENT KILLER', icon:'ph-car-simple', pts:['The hardest part of the day: getting out of the A/C', 'It starts a spiral that hurts your income and your team'], say:'The car door is the hardest door of the day. Open it fast.' },
    { h:'SYMPTOMS', icon:'ph-list-numbers', pts:['Late to your area. Sitting in the car', 'Driving around for a “better” area', 'Skipping hours, going home after the meeting', 'Gas-station runs instead of asking for water at the door'], say:'If you’re doing any of these, call it what it is. Avoidance.' },
    { h:'DRIFTING', icon:'ph-compass', pts:['Napoleon Hill, Outwitting the Devil: most people fail because they drift', 'No clear purpose, no plan, just going along', 'The cure: definiteness of purpose. Your why'], say:'Drifters go wherever the day pushes them. You’ve got a why on your wall. Use it.' },
    { h:'THE PAIN TRADE', icon:'ph-scales', pts:['If the consequence hurts more than the work, you’ll do the work', 'Nothing hurts more than regret'], say:'August regret is way worse than June sweat.' },
    { h:'FAIL FORWARD', icon:'ph-person-simple-run', pts:['Setbacks are part of the process, not the end', 'Avoid high-risk spots where it’s easy to slip, like a long lunch'], say:'Bad morning? Fine. Bad day because of a bad morning? Not fine.' },
    { h:'NO GOSSIP', icon:'ph-hand-palm', pts:['A negative attitude is selfish to you and your team', 'Don’t complain to someone who can’t fix it', 'Negatives go up to people who can fix them. Positives go everywhere'], say:'Complaining at lunch costs the whole car sales. Take it to someone who can fix it.' },
    { h:'HABITS RUN THE DAY', icon:'ph-repeat', pts:['Atomic Habits: make the right move automatic', 'Same start time, same first door, phone in the pocket', 'Hill calls it “hypnotic rhythm”: habits that run on their own'], say:'Decide once, then stop deciding. Let the habit knock the door.' },
    { h:'ALWAYS BE READING', icon:'ph-stack', pts:['Top reps always have a sales or growth book going', 'Start with: Extreme Ownership, Grit (Angela Duckworth)', 'The Magic of Thinking Big (David J. Schwartz), Atomic Habits (James Clear)'], say:'Ten pages a night. By August that’s three books more than the other guys.' },
    { h:'WATCH: THE PSYCHOLOGY OF DISCIPLINE', icon:'ph-play-circle', video:{ yt:'CkP_8bkjf1E', mins:10, by:'PsychToons' }, pts:['How to trick your brain into craving it'], say:'Watch this one all the way through. Then go make discipline your thing.' },
    { h:'DO THIS TODAY', icon:'ph-target', pts:['Knock your first door within 5 minutes of parking', 'Do it again after lunch'], say:'Park, five minutes, knock. Twice today.' },
  ], [
    { q:'Which is a symptom of avoidance?', o:['Asking for water at the door', 'Driving around looking for a “better” area', 'Re-knocking at 4:30'], a:1, e:'There’s no such thing as a bad area.' },
    { q:'What does Napoleon Hill say cures drifting?', o:['More sleep', 'A new area', 'Definiteness of purpose: knowing your why'], a:2, e:'A clear purpose and a plan.' },
    { q:'You’re frustrated with your manager. Who do you tell?', o:['The other rookies at lunch', 'Someone who can fix it, like your manager or team lead', 'Customers'], a:1, e:'No gossip. Negatives go up, positives go everywhere.' },
  ]),
];
const PRO_MIND_BOSS = proBoss('The Voice in the Car', { skin:0, eyes:0, eyeStyle:'dot', hair:'swoop', hairColor:3, face:'none', top:'hoodie', hat:'beanie', pants:'joggers', shoes:'runner', extra:'shades' },
  '2 PM, 98 degrees, zero sales. The boss is your own excuses.', [
  { say:'This area is dead. Let’s go find a better one.', o:[
    { t:'There’s no such thing as a bad area. Plenty of reps have won here. I’m knocking the other half.', tier:'best' },
    { t:'Maybe just a quick drive around.', tier:'bad' },
    { t:'I’ll ask my manager for a new one.', tier:'ok' } ], tip:'Driving around for a “better” area is avoidance.' },
  { say:'It’s so hot. Grab a drink first, sit in the A/C a bit.', o:[
    { t:'I’ll ask for water at the next door. Knocking in five minutes.', tier:'best' },
    { t:'Just ten minutes in the car.', tier:'bad' },
    { t:'Okay, but a quick gas station run.', tier:'bad' } ], tip:'Ask for water at the door. The car is where days go to die.' },
  { say:'They’re all going to say no anyway.', o:[
    { t:'One door, one person, not personal. Every sale I’ve made started as a no. Can I sell one more today? Yeah.', tier:'best' },
    { t:'Yeah, probably.', tier:'bad' },
    { t:'I CAN DO THIS! (no plan)', tier:'ok' } ], tip:'Not permanent, not pervasive, not personal. Then ask, don’t pump.' },
  { say:'Whatever. Tomorrow you’ll go hard.', o:[
    { t:'How I do one thing is how I do everything. My why is on my wall. I’m knocking right now.', tier:'best' },
    { t:'Yeah, tomorrow.', tier:'bad' },
    { t:'Maybe I’ll go home early and rest up.', tier:'bad' } ], tip:'Definiteness of purpose. Today is a tally mark.' },
]);

// ---- the six Pro neighborhoods for solo.js (themes are Alston's: starter = the edge-of-town ranches, oldtown,
// beach; the rest copy the Sales Basics suburb until they get their own look) ----
const proUnit = (title, lessons, boss) => ({ title, lessons, boss });
const PRO_COURSES = [
  { id:'objections', title:'Objections', theme:'starter', paid:true, units:[
    proUnit('Smokescreens', PRO_SMOKE, PRO_SMOKE_BOSS),
    proUnit('Objection: Price', PRO_PRICE, PRO_PRICE_BOSS),
    proUnit('Objection: DIY', PRO_DIY, PRO_DIY_BOSS),
    proUnit('Objection: Spouse', PRO_SPOUSE, PRO_SPOUSE_BOSS),
    proUnit('Objection: Contract', PRO_CONTRACT, PRO_CONTRACT_BOSS),
  ] },
  { id:'switch', title:'Switchovers', theme:'oldtown', paid:true, soon:true, units:[] },
  { id:'area', title:'Working your area', theme:'suburb', paid:true, units:[ proUnit('Working your area', PRO_AREA, PRO_AREA_BOSS) ] },
  { id:'beach', title:'Body language', theme:'beach', paid:true, units:[ proUnit('Body language', PRO_BODY, PRO_BODY_BOSS) ] },
  { id:'closing', title:'Closing', theme:'suburb', paid:true, units:[ proUnit('Closing techniques', PRO_CLOSE, PRO_CLOSE_BOSS) ] },
  { id:'mind', title:'Mentality', theme:'western', paid:true, units:[ proUnit('Mentality', PRO_MIND, PRO_MIND_BOSS) ] },
];
window.PRO_LESSON_BY_ID = (id) => PRO_LESSONS.find(l => l.id === id) || null;

// the street's units for one course, in order with no skipping (like Sales Basics: every rep walks it as a rookie)
function proCourseUnits(course){
  const done = new Set((APP && APP.doneLessons) || []);
  return course.units.map(u => ({ title:u.title, meta:`${u.lessons.length} trainings`,
    subs:u.lessons.map((l, k) => ({ id:l.id, title:`${k + 1}. ${l.title}`, description:null, status:done.has(l.id) ? 'done' : 'locked',
      video:{ type:'chad', url:null, duration:l.mins * 60 }, quiz:l.quiz.map(proShuffleQ), passMark:2 })) }));
}
// answers in a random order each time the street loads (the right one is not always B)
function proShuffleQ(q){
  const order = q.o.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  return { ...q, o:order.map(i => q.o[i]), a:order.indexOf(q.a) };
}
// every Pro boss, by unit title (the street finds a unit's boss in BOSSES)
function proBossesInto(bosses){ PRO_COURSES.forEach(c => c.units.forEach(u => { if (u.boss) bosses[u.title] = u.boss; })); }

// ---- the drawings beside some slides (fig) ----
function proFig(kind){
  if (kind === 'traffic') return `<svg class="ct-fig fig-traffic" viewBox="0 0 40 96" aria-hidden="true"><rect x="4" y="2" width="32" height="92" rx="8" fill="#26262c"/>
    <circle class="l r" cx="20" cy="20" r="10"/><circle class="l y" cx="20" cy="48" r="10"/><circle class="l g" cx="20" cy="76" r="10"/></svg>`;
  if (kind === 'scale') return `<svg class="ct-fig fig-scale" viewBox="0 0 100 80" aria-hidden="true"><path d="M50 18v52M34 74h32" stroke="#26262c" stroke-width="4"/><path d="M44 18l6-8 6 8z" fill="#26262c"/>
    <g class="beam"><path d="M10 18h80" stroke="#26262c" stroke-width="4" stroke-linecap="round"/><g class="pan l"><path d="M10 18l-8 22h16z" fill="none" stroke="#8a8a86" stroke-width="1.5"/><path d="M0 40h20" stroke="#26262c" stroke-width="3"/><text x="10" y="36" text-anchor="middle">$</text></g>
    <g class="pan r"><path d="M90 18l-8 22h16z" fill="none" stroke="#8a8a86" stroke-width="1.5"/><path d="M80 40h20" stroke="#26262c" stroke-width="3"/><rect class="ace a1" x="83" y="30" width="14" height="8" rx="1"/><rect class="ace a2" x="83" y="21" width="14" height="8" rx="1"/><rect class="ace a3" x="83" y="12" width="14" height="8" rx="1"/></g></g></svg>`;
  if (kind === 'steps') return `<div class="ct-fig fig-steps" aria-hidden="true">${['SMILE', 'PHRASE', 'LOOK', 'MOVE', 'NEED'].map((t, k) => `<span style="--k:${k}"><b>${k + 1}</b>${t}</span>`).join('')}</div>`;
  if (kind === 'bug') return `<svg class="ct-fig fig-bug" viewBox="0 0 100 60" aria-hidden="true"><path d="M0 50h100" stroke="#F4711E" stroke-width="6" stroke-dasharray="3 3" opacity=".7"/>
    <g class="bug"><g class="body"><ellipse cx="0" cy="0" rx="9" ry="6" fill="#26262c"/><circle cx="9" cy="-1" r="4" fill="#26262c"/><path class="legs" d="M-6 4l-4 6M0 5v7M6 4l4 6" stroke="#26262c" stroke-width="2"/></g></g></svg>`;
  return '';
}
document.head.insertAdjacentHTML('beforeend', `<style>
  .ct-ico.ph-scales{--i:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiPjxwYXRoIGQ9Ik0yMzkuNDMsMTMzbC0zMi04MEE4LDgsMCwwLDAsMjAwLDQ4YTguMjcsOC4yNywwLDAsMC0xLjczLjIxTDEzNiw2MlY0MGE4LDgsMCwwLDAtMTYsMFY2NS41OEw1NC4yNyw4MC4yMUE4LDgsMCwwLDAsNDguNTcsODVsLTMyLDgwYTcuOTIsNy45MiwwLDAsMC0uNTcsM2MwLDIzLjMxLDI0LjU0LDMyLDQwLDMyczQwLTguNjksNDAtMzJhNy45Miw3LjkyLDAsMCwwLS41Ny0zTDY2LjkyLDkzLjc3LDEyMCw4MlYyMDhIMTA0YTgsOCwwLDAsMCwwLDE2aDQ4YTgsOCwwLDAsMCwwLTE2SDEzNlY3OC40MkwxODcsNjcuMSwxNjAuNTcsMTMzYTcuOTIsNy45MiwwLDAsMC0uNTcsM2MwLDIzLjMxLDI0LjU0LDMyLDQwLDMyczQwLTguNjksNDAtMzJBNy45Miw3LjkyLDAsMCwwLDIzOS40MywxMzNabS0xNjAsMzVIMzIuNjJMNTYsMTA5LjU0Wm05Ny4yNC0zMkwyMDAsNzcuNTQsMjIzLjM4LDEzNloiLz48L3N2Zz4=");}
  /* Pro trainings: a taller screen for the denser slides */
  .lv-real.ct.pro{ height:430px; }
  .ct.pro .ct-screen{ height:250px; }
  .ct.pro .ct-h{ font-size:21px; margin-bottom:8px; }
  .ct.pro .ct-pt{ font-size:13px; margin-bottom:6px; }
  .ct.pro .ct-screen.fig .ct-pt{ padding-right:96px; }
  .ct.pro .ct-screen.fig .ct-ico{ display:none; }
  /* a gold nugget slide: a tip from a top rep */
  .ct-screen.gold{ background:#fbf3dc; }
  .ct-screen.gold::before{ background:linear-gradient(90deg, #c9952b, #f5d77a, #c9952b); }
  .ct-gold{ display:inline-block; margin:0 0 6px; padding:3px 7px; border-radius:4px; background:#26262c; color:#f5d77a; font:700 9.5px/1.2 'Courier Prime', monospace; letter-spacing:.1em; text-transform:uppercase; }
  .ct-more{ margin:4px 0 0; } .ct-more button{ border:0; border-radius:8px; padding:8px 12px; background:#26262c; color:#f3f2ee; font:700 12.5px/1 'Barlow', sans-serif; cursor:pointer; }
  .ct-vid video{ width:100%; height:100%; display:block; background:#000; }
  /* the drawings */
  .ct-fig{ position:absolute; right:12px; bottom:22px; width:84px; }
  .fig-traffic{ width:34px; right:30px; } .fig-traffic .l{ fill:#3a3a40; animation:figLight 3.6s infinite; }
  .fig-traffic .r{ --c:#e0664f; animation-delay:0s; } .fig-traffic .y{ --c:#f2c14e; animation-delay:1.2s; } .fig-traffic .g{ --c:#3fae6a; animation-delay:2.4s; }
  @keyframes figLight{ 0%, 30%{ fill:var(--c); } 34%, 100%{ fill:#3a3a40; } }
  .fig-scale text{ font:700 13px 'Barlow', sans-serif; fill:#26262c; }
  .fig-scale .beam{ transform-origin:50px 18px; animation:figTip 4s ease-in-out infinite; }
  .fig-scale .ace{ fill:#F4711E; opacity:0; animation:figAce 4s infinite; } .fig-scale .a2{ animation-delay:.5s; } .fig-scale .a3{ animation-delay:1s; }
  @keyframes figTip{ 0%, 15%{ transform:rotate(-10deg); } 55%, 90%{ transform:rotate(10deg); } 100%{ transform:rotate(-10deg); } }
  @keyframes figAce{ 0%, 15%{ opacity:0; transform:translateY(-8px); } 30%, 90%{ opacity:1; transform:none; } 100%{ opacity:0; } }
  .fig-steps{ display:flex; flex-direction:column; gap:3px; width:84px; }
  .fig-steps span{ display:flex; align-items:center; gap:5px; padding:2px 5px; border-radius:4px; background:#e4e2db; font:700 9.5px/1.3 'Courier Prime', monospace; letter-spacing:.06em; animation:figStep 5s infinite; animation-delay:calc(var(--k) * 1s); }
  .fig-steps b{ color:#F4711E; }
  @keyframes figStep{ 0%, 18%{ background:#26262c; color:#f3f2ee; } 22%, 100%{ background:#e4e2db; color:#141416; } }
  .fig-bug .bug{ animation:figWalk 3.2s linear infinite; }
  .fig-bug .body{ animation:figFlip 3.2s infinite; transform-box:fill-box; transform-origin:center; }
  .fig-bug .legs{ animation:figLegs .25s steps(2) infinite; }
  @keyframes figWalk{ 0%{ transform:translate(-10px, 40px); } 55%, 100%{ transform:translate(55px, 40px); } }
  @keyframes figFlip{ 0%, 55%{ transform:none; } 65%, 100%{ transform:rotate(180deg) translateY(4px); } }
  @keyframes figLegs{ to{ transform:scaleX(-1); } }
  @media (prefers-reduced-motion: reduce){ .ct-fig *{ animation:none !important; } }
</style>`);
