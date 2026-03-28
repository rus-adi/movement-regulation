
const movementRegulationSupportData = {"meta": {"title": "Movement & Regulation Mini-Track", "subtitle": "Support layer · guides & mini-tools", "batchName": "Next Batch — Support Layer, Guides & Mini-Tools", "description": "Interactive HTML support pages and mini-tools for the Movement & Regulation Mini-Track."}, "filters": ["All", "Start here", "Home", "Safety", "Planning", "Mixed-age", "Co-op", "Tools"], "ageBands": [{"id": "0-2", "shortLabel": "0–2", "label": "Ages 0–2 | Nest", "developmentalFocus": "Sensory rhythm, attachment, body comfort, early movement play", "goals": "Co-regulation, gentle settling, waking up softly, smoother daily transitions", "adultRole": "Full co-regulator; observe, narrate, hold rhythm", "bestFit": ["Rocking", "Swaying", "Lap bounces", "Floor rolling", "Crawling spaces", "Outdoor blanket routines", "Stroller or walking reset"], "sampleLessons": ["Rock, Sway, Ready", "Tiny Feet Stomp", "Blanket Roll and Pause", "Garden Breeze Arms"], "sameIdea": {"notice": "Adult notices body cues for the child", "choose": "Adult chooses and leads", "move": "Rock, sway, hum, or walk", "return": "Adult-led return"}, "startWith": ["body-signals", "slow-settle", "move-together"], "slug": "0-2"}, {"id": "2-4", "shortLabel": "2–4", "label": "Ages 2–4 | Sprout", "developmentalFocus": "Imitation, gross motor play, simple choice, stop-go control", "goals": "Match body states to simple movement, shift energy, begin body words", "adultRole": "Model, invite, offer two choices", "bestFit": ["Animal walks", "Freeze-and-melt games", "Basket carries", "Stomp-soften routines", "Cleanup movement songs"], "sampleLessons": ["Bunny Hop, Turtle Slow", "Freeze and Melt", "Carry the Watering Can", "Goodbye Wiggle, Hello Circle"], "sameIdea": {"notice": "Child matches a simple feeling or body word", "choose": "Adult offers two clear options", "move": "Stomp then soften, hop then slow", "return": "Shared return"}, "startWith": ["wake-reset", "smooth-transitions", "slow-settle"], "slug": "2-4"}, {"id": "5-7", "shortLabel": "5–7", "label": "Ages 5–7 | Meadow", "developmentalFocus": "Routine-building, body cue awareness, first self-choice", "goals": "Notice wiggly, tight, tired, or ready; choose a reset; return to task", "adultRole": "Coach with visuals and repetition", "bestFit": ["Wall pushes", "Cross-body taps", "Balance paths", "Garden jobs", "Short breathing-with-movement routines"], "sampleLessons": ["Body Detective Check-In", "Wall Push Reset", "Ready for Reading Wiggle Break", "Leaf Path Balance Walk"], "sameIdea": {"notice": "Child names one body clue", "choose": "Child picks from a picture menu", "move": "Wall push, cross taps, slow stretch", "return": "Guided return"}, "startWith": ["body-signals", "ready-to-learn-breaks", "nature-reset"], "slug": "5-7"}, {"id": "8-10", "shortLabel": "8–10", "label": "Ages 8–10 | Grove", "developmentalFocus": "Strategy matching, growing stamina, cooperation, reflection", "goals": "Use movement for focus, frustration, transitions, and confidence", "adultRole": "Shared planning; child begins selecting tools", "bestFit": ["Short circuits", "Partner mirror work", "Trail walks", "Carrying challenges", "Movement menus"], "sampleLessons": ["Energy Meter Move Menu", "Reset After Frustration", "Trail Balance and Breath", "Between Subjects Brain Break"], "sameIdea": {"notice": "Child identifies energy state and goal", "choose": "Child chooses from a short tool list", "move": "Carry-reset, balance path, breathing with motion", "return": "Growing independence"}, "startWith": ["choose-your-tool", "ready-to-learn-breaks", "nature-reset"], "slug": "8-10"}, {"id": "11-13", "shortLabel": "11–13", "label": "Ages 11–13 | Trail", "developmentalFocus": "Autonomy, growth spurts, body changes, peer awareness", "goals": "Release tension, manage stress, protect dignity, build self-knowledge", "adultRole": "Respectful guide; less babyish language, more ownership", "bestFit": ["Mobility loops", "Brisk walks", "Posture resets", "Quiet strength work", "Self-designed reset menus"], "sampleLessons": ["Move, Cool Off, Come Back", "Study Block Reset", "Walk It Out, Think It Through", "Build Your Co-op Arrival Routine"], "sameIdea": {"notice": "Child identifies what is needed: calm, release, focus, or confidence", "choose": "Child selects a goal-specific routine", "move": "Brisk walk, shoulder reset, shake-and-reset", "return": "Mostly independent"}, "startWith": ["choose-your-tool", "bounce-back", "strong-and-steady"], "slug": "11-13"}, {"id": "14-18", "shortLabel": "14–18", "label": "Ages 14–18 | Horizon", "developmentalFocus": "Habit formation, executive load, identity, independence", "goals": "Build self-led routines for study, emotional steadiness, recovery, and evening wind-down", "adultRole": "Consultant or mentor; teen leads", "bestFit": ["Movement snacks", "Outdoor recovery walks", "Mobility and strength flows", "Habit planning", "Leadership or peer support"], "sampleLessons": ["Five-Minute Exam Reset", "Outdoor Recovery Walk", "Desk Break Mobility Flow", "Design Your Personal Reset Menu"], "sameIdea": {"notice": "Teen recognizes patterns and plans ahead", "choose": "Teen builds a personal reset menu", "move": "Study break flow, outdoor recovery walk, evening mobility", "return": "Self-directed return"}, "startWith": ["choose-your-tool", "bounce-back", "evening-ease"], "slug": "14-18"}], "strands": [{"title": "Body awareness", "teaches": "Notice energy, tension, comfort, posture, and movement needs.", "examples": ["Body check", "Body weather", "Wiggly / tight / heavy / ready"], "slug": "body-awareness"}, {"title": "Calming down", "teaches": "Slow body and attention when overstimulated or unsettled.", "examples": ["Sway", "Soften", "Stretch", "Slow walk", "Exhale with movement"], "slug": "calming-down"}, {"title": "High-energy reset", "teaches": "Safely discharge extra energy or wake up sluggish bodies.", "examples": ["Stomps", "Jumps", "Carries", "Shakes", "Wall pushes"], "slug": "high-energy-reset"}, {"title": "Transitions", "teaches": "Move from one activity, place, or state to another with less friction.", "examples": ["Arrival routine", "Cleanup routine", "Before-co-op reset", "After-screen reset"], "slug": "transitions"}, {"title": "Co-regulation", "teaches": "Use voice, rhythm, mirroring, and connection with another person.", "examples": ["Caregiver sway", "Partner mirror", "Group rhythm", "Follow the leader"], "slug": "co-regulation"}, {"title": "Independence", "teaches": "Choose and personalize tools instead of relying only on adult prompts.", "examples": ["Reset menu", "Pick your tool", "Personal plan"], "slug": "independence"}, {"title": "Resilience through movement", "teaches": "Recover after mistakes, disappointment, conflict, or effort.", "examples": ["Shake off and try again", "Walk it out", "Reset and return"], "slug": "resilience-through-movement"}, {"title": "Outdoor movement", "teaches": "Use nature and practical movement as regulation support.", "examples": ["Weather walks", "Balancing on logs or lines", "Garden carrying jobs", "Yard movement paths"], "slug": "outdoor-movement"}, {"title": "Movement breaks for learning", "teaches": "Support attention, stamina, and readiness around academic work.", "examples": ["Before-math reset", "Between-subject break", "Writing-body reset"], "slug": "movement-breaks-for-learning"}, {"title": "Bedtime / evening regulation", "teaches": "Close the day with gentle, predictable movement.", "examples": ["Sunset walk", "Slow stretch", "Rocking", "Floor unwind"], "slug": "bedtime-evening-regulation"}, {"title": "Functional movement foundations", "teaches": "Build balance, coordination, crossing midline, carrying, and steadiness.", "examples": ["Crawling", "Reaching", "Balancing", "Carrying", "Controlled transitions"], "slug": "functional-movement-foundations"}], "starterUnits": [{"title": "Body Signals", "outcome": "Notice what the body feels like and what it may need.", "priority": "Build now"}, {"title": "Slow & Settle", "outcome": "Practice downshifting through gentle movement and rhythm.", "priority": "Build now"}, {"title": "Wake & Reset", "outcome": "Safely release extra energy or wake up sluggish bodies.", "priority": "Build now"}, {"title": "Smooth Transitions", "outcome": "Move between tasks, places, and people with less friction.", "priority": "Build now"}, {"title": "Ready-to-Learn Breaks", "outcome": "Use brief movement around schoolwork and focused tasks.", "priority": "Build now"}, {"title": "Nature Reset", "outcome": "Use outdoor movement for regulation and recovery.", "priority": "Build now"}, {"title": "Evening Ease", "outcome": "Build peaceful end-of-day movement rituals.", "priority": "Build now"}, {"title": "Move Together", "outcome": "Practice co-regulation, mirroring, rhythm, and connection.", "priority": "Expand next"}, {"title": "Big Feelings, Safe Movement", "outcome": "Channel frustration, disappointment, or intensity safely.", "priority": "Expand next"}, {"title": "Choose Your Tool", "outcome": "Build independence in selecting a helpful reset.", "priority": "Expand next"}, {"title": "Strong & Steady", "outcome": "Build balance, coordination, posture, and practical movement confidence.", "priority": "Expand next"}, {"title": "Bounce Back", "outcome": "Recover after hard moments and return to learning or connection.", "priority": "Expand next"}], "pages": [{"slug": "landing", "title": "Start Here", "category": "Start here", "tagline": "A calm entry point into the track for families, co-ops, and educators.", "summary": "Use this layer to help children notice what their bodies need, choose a simple movement, and return to learning or connection without turning movement into school PE or emotions into clinical language.", "highlights": ["Warm website entry point", "Links into both unit libraries", "Real-family rhythms", "Not therapy"], "audience": ["Home", "Co-op", "All ages"], "relatedPages": ["home-use", "scope-sequence", "safety-boundaries"], "relatedTools": ["body-weather", "choose-reset"], "startPaths": [{"title": "Start with the part of the day that already hurts", "text": "Do not launch everything. Pick one hard moment—morning start, before learning, after conflict, or evening—and attach one short reset there first.", "units": ["body-signals", "smooth-transitions", "evening-ease"]}, {"title": "Start with daily-use backbone units", "text": "Build the track around the seven practical units families use most often: notice, wake, settle, transition, outdoor reset, learning breaks, and evening ease.", "units": ["body-signals", "slow-settle", "wake-reset", "smooth-transitions", "ready-to-learn-breaks", "nature-reset", "evening-ease"]}, {"title": "Start mixed-age with one shared rhythm", "text": "Choose one repeatable script and one short movement path. Let littles imitate, bigger children extend, and teens adapt or mentor without feeling pulled backward.", "units": ["move-together", "choose-your-tool", "nature-reset"]}], "dayMoments": [{"title": "Morning wake-up", "text": "Orient, move, and begin gently before academic expectations rise.", "units": ["wake-reset", "body-signals"]}, {"title": "Before learning", "text": "Use a short reset before table work, reading, or math instead of waiting for focus to fall apart.", "units": ["body-signals", "ready-to-learn-breaks"]}, {"title": "Between blocks", "text": "Bridge subjects with movement so transitions do not become friction points.", "units": ["smooth-transitions", "nature-reset"]}, {"title": "After a hard moment", "text": "Move the body first, then return to repair, choice, or next steps.", "units": ["big-feelings-safe-movement", "bounce-back", "move-together"]}, {"title": "Evening ease", "text": "End the day with predictable, slower movement instead of one more demand.", "units": ["slow-settle", "evening-ease"]}], "principles": ["Choose less and repeat more.", "Use the body before long explanations.", "Let outdoors do some of the regulation work when possible.", "Keep tone matter-of-fact, warm, and dignified."]}, {"slug": "home-use", "title": "Use It at Home", "category": "Home", "tagline": "Homeschool-first ways to use the track in real family life.", "summary": "Choose the version that fits today, not the version that sounds ideal. The best routine is the one your family will actually repeat.", "highlights": ["Low-prep options", "One-child and sibling modes", "High-energy and hard-day versions", "Works in real homes"], "audience": ["Homeschool", "Family rhythms", "Everyday use"], "relatedPages": ["landing", "mixed-age-guide", "scope-sequence"], "relatedTools": ["choose-reset", "body-weather"], "modes": [{"slug": "low-prep", "title": "Low-prep day", "description": "You want something calm, repeatable, and almost automatic.", "startWith": ["body-signals", "smooth-transitions", "evening-ease"], "steps": ["Use the same 5-minute reset at the same two points every day for one week.", "Keep materials optional and language brief.", "Stop while the routine still feels easy to repeat tomorrow."], "script": "Let’s do our same reset and come back.", "nature": "If possible, move the routine to the porch, doorway, yard edge, or a short front-path walk.", "skip": "Skip novelty, long reflection, and complicated setup."}, {"slug": "mixed-age", "title": "Mixed-age day", "description": "You need one routine that works for more than one age without splitting everyone apart.", "startWith": ["move-together", "nature-reset", "choose-your-tool"], "steps": ["Choose one shared script and one shared path or rhythm.", "Give littles the simplest version and older children a helper or challenge layer.", "Finish together even if the levels were different."], "script": "Same rhythm, different levels. We’re all doing the same routine our own way.", "nature": "Use a chalk path, porch loop, or garden carry so different ages can stay in one shared flow.", "skip": "Skip making everyone perform the same exact motion or duration."}, {"slug": "one-child", "title": "One-child day", "description": "You are supporting one learner and can personalize the reset fully.", "startWith": ["body-signals", "ready-to-learn-breaks", "choose-your-tool"], "steps": ["Name the body clue simply.", "Offer two good options instead of many.", "Return directly to one next task or a small shared connection."], "script": "What does your body need most right now: wake, settle, or steady?", "nature": "A one-child outdoor reset can be especially effective because it removes comparison and social friction.", "skip": "Skip over-explaining. One learner often needs less talk, not more."}, {"slug": "sibling", "title": "Sibling day", "description": "You need movement that reduces friction instead of adding more competition.", "startWith": ["move-together", "smooth-transitions", "bounce-back"], "steps": ["Start side by side rather than face to face.", "Use rhythm, carry, or path routines before problem-solving.", "Return to a shared next step with a clear ending."], "script": "We’re going to match pace first, then talk if we still need to.", "nature": "Use a shared outdoor job like carrying, watering, or walking to a marker and back.", "skip": "Skip races, public correction, or anything that invites comparison."}, {"slug": "high-energy-day", "title": "High-energy day", "description": "Bodies need to move big before they can listen, settle, or focus.", "startWith": ["wake-reset", "ready-to-learn-breaks", "strong-and-steady"], "steps": ["Begin with larger muscle groups: stomp, carry, push, walk, hop.", "Then narrow into one steadier movement.", "Only then ask for sitting, listening, or fine-motor work."], "script": "Big move first, then we’ll steady and start.", "nature": "Take the first round outdoors whenever possible so the house does not have to hold all the energy.", "skip": "Skip starting with stillness or asking for calm before the body has moved."}, {"slug": "dysregulated-day", "title": "Dysregulated day", "description": "Use the gentlest familiar version and reduce demand, words, and performance.", "startWith": ["slow-settle", "body-signals", "bounce-back"], "steps": ["Stay close and choose the shortest familiar pattern.", "Lower your voice and reduce the number of instructions.", "Aim for safety, steadiness, and one next step—not a perfect lesson."], "script": "We’re doing the simple version today.", "nature": "Fresh air, shade, or a quiet walk can help without requiring much conversation.", "skip": "Skip long processing, correction, and trying a brand-new routine."}], "dayMoments": [{"title": "Morning start", "text": "Wake first, then notice. Morning routines work best when they start in the body before expectations rise.", "units": ["wake-reset", "body-signals"]}, {"title": "Before table work", "text": "A brief body check and movement break can prevent half an hour of friction later.", "units": ["body-signals", "ready-to-learn-breaks"]}, {"title": "Between learning blocks", "text": "Use movement to close one block and open the next instead of letting drift become resistance.", "units": ["smooth-transitions", "nature-reset"]}, {"title": "After tears, conflict, or frustration", "text": "Move big or move together before you move into words, consequences, or repair.", "units": ["big-feelings-safe-movement", "bounce-back", "move-together"]}, {"title": "Evening close", "text": "Slower movement and lower sensory load help the whole house step down together.", "units": ["slow-settle", "evening-ease"]}], "rules": ["Anchor the track to existing family moments instead of adding a new subject block.", "Use repeated scripts so the routine feels familiar on hard days.", "End with one clear return: sit, start, reconnect, or rest.", "Treat outdoor time as a regulation tool, not just a reward."]}, {"slug": "safety-boundaries", "title": "Safety & Boundaries", "category": "Safety", "tagline": "Keep the track educational, invitational, and clear.", "summary": "This track supports healthy movement habits, body awareness, and everyday regulation practice. It does not diagnose, treat, or replace professional care.", "highlights": ["Educational not clinical", "Invitational movement", "Claim-language guardrails", "No forced compliance"], "audience": ["Writers", "Curriculum team", "Caregivers", "Educators"], "relatedPages": ["landing", "scope-sequence", "coop-classroom-guide"], "relatedTools": ["body-weather", "choose-reset"], "for": ["Educational healthy-movement routines", "Body awareness and everyday self-regulation practice", "Smoother transitions and readiness for learning", "Co-regulation and growing independence", "Nature-based movement and recovery rituals"], "notFor": ["Therapy, treatment, or diagnosis", "Explaining or interpreting symptoms", "Crisis response or emergency intervention", "Forced compliance or restraint", "Replacing professional support when a family needs it"], "guardrails": [{"title": "Invitational, not forced", "text": "Offer choices, quieter versions, and the option to observe. Participation should not depend on pressure, shame, or public correction."}, {"title": "No forced touch", "text": "Use no-touch versions by default in co-op or classroom settings. At home, caregivers still keep touch gentle, predictable, and welcome."}, {"title": "No pain-based or advanced techniques", "text": "Avoid pain, strain, breath holding, extreme exertion, or anything that feels intense, dizzying, or intimidating."}, {"title": "Respect dignity by age", "text": "Older children and teens need language and routines that feel practical rather than babyish or performative."}, {"title": "Simplify on hard days", "text": "When a child is already dysregulated, shorten the sequence and reduce words instead of escalating the demand."}, {"title": "Supervision still matters", "text": "Adults remain responsible for supervision, pacing, space, and adaptation for the child, environment, and activity."}], "toneCards": [{"title": "Warm, not sugary", "text": "Gentle tone is good. Overly cute language can reduce dignity, especially for older children."}, {"title": "Body-first, not behavior-first", "text": "Lead with what the body may need, not with labels like good, bad, difficult, or noncompliant."}, {"title": "Calm, not corrective", "text": "Use simple cues and matter-of-fact guidance instead of lectures."}, {"title": "Practical, not clinical", "text": "Stay in educational language around routines, habits, readiness, and recovery."}], "language": [{"prefer": "supports body awareness", "avoid": "treats sensory issues"}, {"prefer": "helps children practice calming and refocusing", "avoid": "heals trauma"}, {"prefer": "offers movement options for hard moments", "avoid": "fixes anxiety"}, {"prefer": "supports transition routines", "avoid": "treats ADHD"}, {"prefer": "can be part of a peaceful evening rhythm", "avoid": "cures sleep problems"}, {"prefer": "supports readiness for learning", "avoid": "guarantees focus or behavior change"}], "pauseAdjust": ["Pause, shorten, or switch if movement makes the child more distressed, exposed, or physically uncomfortable.", "Use a quieter version when group energy rises instead of settles.", "Return to familiar patterns before trying something new.", "Keep the right to opt out, observe, or use a side-by-side version."]}, {"slug": "scope-sequence", "title": "Scope & Sequence", "category": "Planning", "tagline": "See how the same method grows from caregiver-led co-regulation to independent self-management.", "summary": "The track repeats one structure—Notice, Choose, Move, Return—while language, independence, challenge, and dignity shift by age.", "highlights": ["Age tabs", "Strand progression view", "Starter units by age", "Build-now vs next-wave logic"], "audience": ["Curriculum planning", "Website architecture", "Teachers", "Families"], "relatedPages": ["landing", "home-use", "mixed-age-guide"], "relatedTools": ["choose-reset", "body-weather"], "launchWave": {"buildNow": ["body-signals", "slow-settle", "wake-reset", "smooth-transitions", "ready-to-learn-breaks", "nature-reset", "evening-ease"], "nextWave": ["move-together", "big-feelings-safe-movement", "choose-your-tool", "strong-and-steady", "bounce-back"]}}, {"slug": "mixed-age-guide", "title": "Mixed-Age Family Guide", "category": "Mixed-age", "tagline": "One shared rhythm, several challenge levels.", "summary": "Design one routine that littles can imitate, bigger children can extend, and teens can adapt or mentor without feeling pulled backward.", "highlights": ["Close-age and wide-span plans", "Baby + big kids option", "Teen + littles option", "5 / 15 / 30 minute formats"], "audience": ["Homeschool families", "Siblings", "Pods"], "relatedPages": ["home-use", "scope-sequence", "coop-classroom-guide"], "relatedTools": ["choose-reset", "body-weather"], "rules": ["Start with one shared anchor: same script, same path, or same rhythm.", "Let the challenge change by age; the overall flow can stay the same.", "Older learners should have helper, leadership, or extension roles—not just simplified versions.", "Finishing together matters more than everyone doing the exact same movement."], "configs": [{"slug": "close-ages", "title": "Close ages", "description": "Two or three children within a few years of each other.", "durations": {"5": {"title": "Same-path reset", "steps": ["Name the shared goal: wake, settle, or steady.", "Use one short path or rhythm together for two rounds.", "Close with one shared return cue and move on."], "roles": {"little": "Copy the main move.", "middle": "Add one challenge such as balance, carry, or counting.", "big": "Lead one round, then follow on the next."}}, "15": {"title": "Mirror, path, carry", "steps": ["Open with one group rhythm or mirror pattern.", "Move through a simple path with two challenge levels.", "Finish with a carry or balance task and a calm close."], "roles": {"little": "Short path, short carry, lots of imitation.", "middle": "Full path with one extra task.", "big": "Help reset the flow between turns."}}, "30": {"title": "Outdoor family movement loop", "steps": ["Start with a porch or yard wake-up.", "Rotate through path, carry, and nature stations.", "Finish with a slower walk or stretch and water break."], "roles": {"little": "Stay on the simplest version of each station.", "middle": "Try two rounds of each station.", "big": "Help set up or coach without taking over."}}}, "nature": "Use chalk, leaves, sticks, or baskets so the routine feels like family life instead of a formal lesson.", "avoid": "Do not let speed or competition take over.", "units": ["move-together", "nature-reset", "strong-and-steady"]}, {"slug": "wide-span", "title": "Wide age span", "description": "A family with littles, children, and older learners in one shared block.", "durations": {"5": {"title": "One anchor, many levels", "steps": ["Choose one shared action such as walk, carry, sway, or wall push.", "Give each age one level, not a separate routine.", "End together before the youngest loses the thread."], "roles": {"little": "Imitate or stay close to the adult.", "middle": "Complete the full shared routine.", "big": "Take an extension or timer role without becoming the teacher."}}, "15": {"title": "Station ladder", "steps": ["Set up two or three stations with easy, medium, and big versions.", "Move through them in the same order each week.", "Close together with a slower finish."], "roles": {"little": "Touch and try each station once.", "middle": "Do the full round.", "big": "Take the more challenging version or help set the pace."}}, "30": {"title": "Practical outdoor block", "steps": ["Pair movement with real work like carrying, watering, sweeping, or collecting.", "Cycle between job, path, and rest.", "Finish with shade, stretching, and a simple reflection."], "roles": {"little": "Carry small items or follow the path.", "middle": "Take the main family job.", "big": "Take a heavier carry or leadership layer."}}}, "nature": "Outdoor practical work is often the easiest way to hold a wide age span without over-directing it.", "avoid": "Avoid giving the oldest child a permanent adult role.", "units": ["nature-reset", "move-together", "choose-your-tool"]}, {"slug": "teen-and-littles", "title": "Teen with littles", "description": "A teen or older learner joining younger siblings.", "durations": {"5": {"title": "Model without performing", "steps": ["Teen chooses whether to lead, join quietly, or take the outdoor version.", "Littles copy the visible part of the routine.", "Everyone ends on the same return cue."], "roles": {"little": "Copy and enjoy the shared rhythm.", "middle": "Follow and help little siblings.", "big": "Model, manage music or timer, or use a parallel version."}}, "15": {"title": "Parallel flow", "steps": ["Run one shared opening.", "Let the teen take a stronger or more private middle section while littles stay on the simple version.", "Close together."], "roles": {"little": "Stay with the simple path.", "middle": "Bridge between littles and teen pace.", "big": "Use an age-respectful variation without being forced into silliness."}}, "30": {"title": "Outdoor helper block", "steps": ["Use practical movement outside.", "Give the teen a real contribution role, not a pretend one.", "Finish with a shared cool-down."], "roles": {"little": "Short jobs and movement play.", "middle": "Main shared routine.", "big": "Leadership, load, or route planning role."}}}, "nature": "Fresh air helps teens stay engaged without feeling like the routine is only for small children.", "avoid": "Avoid babyish scripts or mandatory face-to-face partner work.", "units": ["strong-and-steady", "bounce-back", "move-together"]}, {"slug": "baby-and-big-kids", "title": "Baby and big kids", "description": "A caregiver-led routine that includes an infant or toddler plus older siblings.", "durations": {"5": {"title": "Caregiver anchor", "steps": ["Keep the baby or toddler with the adult as the regulation anchor.", "Older children echo the same rhythm or path nearby.", "Close with one calm shared cue."], "roles": {"little": "Stay close to the adult rhythm.", "middle": "Echo the pattern nearby.", "big": "Hold the flow steady without taking over."}}, "15": {"title": "Floor and carry loop", "steps": ["Move between floor play, simple path, and carrying rounds.", "Older children rotate through helper or extension roles.", "Keep the sequence predictable."], "roles": {"little": "Floor play and imitation.", "middle": "Main path and carry.", "big": "Set up or coach one station."}}, "30": {"title": "Porch or garden family block", "steps": ["Use a stroller, blanket, or shaded spot as home base.", "Cycle older children through practical outdoor jobs.", "Return everyone to one shared slow finish."], "roles": {"little": "Blanket, stroller, or close caregiver rhythm.", "middle": "Active family jobs and path work.", "big": "Longer job loops and leadership."}}}, "nature": "Porch, blanket, stroller, and garden routines work especially well because they give the caregiver a real anchor point.", "avoid": "Avoid overcomplicated station changes while supervising the youngest child.", "units": ["body-signals", "slow-settle", "nature-reset"]}]}, {"slug": "coop-classroom-guide", "title": "Co-op & Classroom Guide", "category": "Co-op", "tagline": "Use calm group rituals without making it feel like PE or a behavior program.", "summary": "These routines work best as short entry points, transitions, and re-entry tools. Keep them brief, no-touch, and matter-of-fact.", "highlights": ["Group-size selector", "Moment-based facilitation", "No-touch defaults", "Arrival and re-entry routines"], "audience": ["Co-ops", "Pods", "Teachers", "Facilitators"], "relatedPages": ["landing", "safety-boundaries", "mixed-age-guide"], "relatedTools": ["choose-reset", "body-weather"], "groups": [{"slug": "small-pod", "title": "Small pod", "description": "Three to eight learners around a table, rug, or outdoor station.", "setup": "Keep everyone in one visual field. Use one clear start cue and one clear finish cue.", "watchFor": "Pods go off track when adults add too many choices or keep the routine going too long."}, {"slug": "circle-group", "title": "Circle group", "description": "A whole-group opening, transition, or closing moment.", "setup": "Use no-touch versions, visible modeling, and enough personal space for every learner.", "watchFor": "Group energy rises quickly if the routine becomes competitive or performative."}, {"slug": "mixed-age-coop", "title": "Mixed-age co-op", "description": "A pod or classroom with a wide age range and varied independence.", "setup": "Use one shared anchor with role layers rather than separate programs for each age.", "watchFor": "The routine breaks down when older learners are treated like assistant teachers the whole time."}], "moments": [{"slug": "arrival", "title": "Arrival / settle in", "routine": "Shared pace before instructions", "steps": ["Open with one visible movement everyone can join.", "Repeat it twice with the same cue words.", "Land the routine directly into the next activity."], "script": "Let’s arrive in our bodies first, then we’ll begin.", "noTouch": "Use mirrored movement, walking lines, or self-space patterns.", "units": ["move-together", "body-signals", "smooth-transitions"]}, {"slug": "before-table-work", "title": "Before table work", "routine": "Ready-to-learn break", "steps": ["Wake or steady with one short standing pattern.", "Narrow into one calm or focused action.", "Sit while the group is still together."], "script": "Big move, steady move, then sit.", "noTouch": "Wall pushes, cross-body taps, or self-space balance work.", "units": ["ready-to-learn-breaks", "body-signals", "wake-reset"]}, {"slug": "after-snack", "title": "After snack or recess", "routine": "Transition bridge", "steps": ["Use one repetitive path or follow-the-line routine.", "Shorten words and focus on the same three cues every week.", "Close with the exact next instruction."], "script": "We’re moving from snack energy into learning energy.", "noTouch": "Path work, group walk, or mark-and-return routines.", "units": ["smooth-transitions", "nature-reset", "ready-to-learn-breaks"]}, {"slug": "after-conflict", "title": "After conflict or rough energy", "routine": "Move first, repair later", "steps": ["Spread the group out or take the routine outdoors if possible.", "Use bigger movement or side-by-side pacing before discussion.", "Return to repair or re-entry once bodies are steadier."], "script": "We’re going to reset our bodies first.", "noTouch": "Walking pairs with space, individual wall work, or parallel movement paths.", "units": ["big-feelings-safe-movement", "bounce-back", "move-together"]}, {"slug": "closing", "title": "Closing / handoff", "routine": "Slow and clear finish", "steps": ["Use one slower movement or carry-down pattern.", "Name one thing the group is doing next.", "End with the same final cue each time."], "script": "We’re closing the block and getting ready for what comes next.", "noTouch": "Hands-to-self stretches, slow walks, or item-carry returns.", "units": ["slow-settle", "evening-ease", "smooth-transitions"]}], "facilitatorRules": ["Keep routines short enough that they feel supportive, not performative.", "Use no-touch versions by default in group settings.", "Model clearly and speak less once the routine starts.", "Move into the next task immediately so the reset has a clear purpose."]}], "tools": [{"slug": "body-weather", "title": "Body Weather Check-In", "category": "Tools", "tagline": "A simple body-based check-in that names a state without overtalking it.", "summary": "Pick the closest body clue, then use one gentle script, one short movement, and one clear return cue.", "highlights": ["Age-aware language", "State-based suggestions", "Links to unit pages", "Good for quick check-ins"], "relatedPages": ["home-use", "safety-boundaries", "scope-sequence"], "relatedTools": ["choose-reset"], "states": [{"slug": "wiggly-buzzy", "title": "Wiggly / buzzy", "summary": "The body has extra movement energy. Move big before asking for calm.", "needLabel": "Move big, then steady.", "prompt": "Your body looks wiggly. Let’s do a big move first.", "teenPrompt": "Looks like restless energy. Try a fast reset before you push for focus.", "units": ["wake-reset", "ready-to-learn-breaks", "smooth-transitions"], "moves": {"0-2": {"quick": "Lap bounce for a short round, then sway.", "outdoor": "Take a short porch or stroller loop and stop to look at something still.", "return": "Slow the rhythm and hold close for a hum or pause."}, "2-4": {"quick": "Do 10 stomps, 3 reaches, then turtle slow.", "outdoor": "Run to a marker and tiptoe back.", "return": "Hands on belly, then hands in lap."}, "5-7": {"quick": "Try wall pushes, cross taps, and 5 sit-to-stands.", "outdoor": "Run to a leaf or stick, then walk back slowly.", "return": "Ask: ready, almost ready, or one more round?"}, "8-10": {"quick": "Carry a book stack, do 10 fast steps, then one slow fold.", "outdoor": "Take one brisk lap outside and balance on a line before returning.", "return": "Use one steadying breath with an arm sweep."}, "11-13": {"quick": "Fast shake-out, wall press, shoulder drop.", "outdoor": "Take a one-minute brisk walk and come back slower.", "return": "Name the exact task you are returning to."}, "14-18": {"quick": "Use a short movement snack: fast steps, wall press, forward fold.", "outdoor": "Do a short fresh-air loop with no phone.", "return": "Re-enter with one clear next step."}}}, {"slug": "tight-clenched", "title": "Tight / clenched", "summary": "The body looks held, stiff, or braced. Soften before you ask for precision.", "needLabel": "Soften, lengthen, then steady.", "prompt": "Your body looks tight. Let’s loosen it a little.", "teenPrompt": "Looks like tension. Try a quiet reset that gives your shoulders and jaw somewhere to go.", "units": ["slow-settle", "body-signals", "evening-ease"], "moves": {"0-2": {"quick": "Slow sway with gentle arm circles.", "outdoor": "Carry or walk in fresh air with a softer pace.", "return": "Pause with the child close against the body."}, "2-4": {"quick": "Squeeze hands, open flowers, then stretch tall.", "outdoor": "Reach up to branches or sky, then crouch low.", "return": "Hands soft, shoulders soft."}, "5-7": {"quick": "Starfish stretch, shoulder rolls, and slow side reach.", "outdoor": "Trace a slow shape in the air or on the ground with a stick.", "return": "Check if the body feels softer or still needs one more round."}, "8-10": {"quick": "Reach high, hang low, shoulder circles, slow twist.", "outdoor": "Walk and stretch between markers or trees.", "return": "Let the neck and shoulders drop before you sit."}, "11-13": {"quick": "Use a neck and shoulder reset plus one long arm sweep.", "outdoor": "Do a slower outdoor loop with longer steps.", "return": "Choose the quieter version of the next task."}, "14-18": {"quick": "Try a brief mobility flow: shoulders, spine, hips.", "outdoor": "Fresh-air walk with deliberate longer exhales and easier shoulders.", "return": "Return when the body feels less braced, not perfectly calm."}}}, {"slug": "heavy-slow", "title": "Heavy / slow", "summary": "The body looks droopy, sleepy, or hard to start. Wake gently without chaos.", "needLabel": "Wake and orient.", "prompt": "Your body looks heavy. Let’s wake it up gently.", "teenPrompt": "Looks like low-start energy. Try a stronger wake-up move before asking for focus.", "units": ["wake-reset", "nature-reset", "strong-and-steady"], "moves": {"0-2": {"quick": "Bounce, lift, and lower with a smile or song.", "outdoor": "Step outside for light, air, and a short walk.", "return": "Settle into one brighter, more alert pause."}, "2-4": {"quick": "Hop, reach, and march in place.", "outdoor": "Walk to a tree or gate and back with big arm swings.", "return": "Stand tall and look for what comes next."}, "5-7": {"quick": "March, clap overhead, and carry one object across the room.", "outdoor": "Brisk path walk, then one balance stop.", "return": "Name the first work step before sitting."}, "8-10": {"quick": "Use a quick carry, light jog in place, and reach sequence.", "outdoor": "Do a brisk loop outside with one purposeful job.", "return": "Come back standing, not slumped."}, "11-13": {"quick": "Fast feet, wall push, posture reset.", "outdoor": "Take a strong walk, then return to a clear task.", "return": "Open the book or task immediately after the reset."}, "14-18": {"quick": "Use a 90-second wake routine with pace, posture, and pressure.", "outdoor": "Take a brisk outdoor loop or practical errand path.", "return": "Move directly into the next step before momentum fades."}}}, {"slug": "prickly-hot", "title": "Prickly / hot", "summary": "The body looks irritated, edgy, or ready to snap. Reduce words and create space.", "needLabel": "Space, bigger movement, then recovery.", "prompt": "You look prickly. Let’s give your body some space and a safe move.", "teenPrompt": "Looks like edge energy. Take space, move it out, then come back smaller.", "units": ["big-feelings-safe-movement", "bounce-back", "choose-your-tool"], "moves": {"0-2": {"quick": "Walk while holding close or pace side to side with firm rhythm.", "outdoor": "Step outside or change scenery with the child close.", "return": "Return only when the body is less sharp and more held."}, "2-4": {"quick": "Stomp, push the wall, then sit in a quiet nest spot.", "outdoor": "Walk to a marker and back with firm feet.", "return": "Hands soft, feet still."}, "5-7": {"quick": "Wall pushes, stomps, and one longer slow stretch.", "outdoor": "Take a fast yard loop, then sit on a step or log.", "return": "Choose one next repair step or one quiet task."}, "8-10": {"quick": "Use heavy work: carry, wall press, squat, then slower walk.", "outdoor": "Walk a boundary line or path without talking much.", "return": "Return when the body feels cooler, not cheerful."}, "11-13": {"quick": "Take a short walk, use wall pressure, then shoulder reset.", "outdoor": "Fresh-air loop with space from the group.", "return": "Rejoin with one clear boundary or next action."}, "14-18": {"quick": "Move hard for a minute, then step down with a slower pattern.", "outdoor": "Take space outside before re-entering conversation.", "return": "Choose re-entry, not rumination."}}}, {"slug": "scattered-foggy", "title": "Scattered / foggy", "summary": "The body and brain look disorganized or hard to organize. Use structure and a clear finish.", "needLabel": "Organize, steady, and narrow focus.", "prompt": "Let’s help your body find one clear pattern.", "teenPrompt": "Looks like too many tabs open. Use a structured reset with a clean finish.", "units": ["body-signals", "ready-to-learn-breaks", "strong-and-steady"], "moves": {"0-2": {"quick": "Pat-pat-pause or sway-sway-pause with a repeatable rhythm.", "outdoor": "Follow the same short outdoor route twice.", "return": "Pause in the same place each time."}, "2-4": {"quick": "Clap-clap-freeze or step-step-stop.", "outdoor": "Follow a simple line or path and return to a home spot.", "return": "Stand on the spot and listen for the next cue."}, "5-7": {"quick": "Cross-body taps, balance hold, then sit.", "outdoor": "Walk a line, carry one item back, and stop on a marker.", "return": "Say the exact task you are beginning."}, "8-10": {"quick": "Use a 3-part pattern: carry, balance, breathe.", "outdoor": "Take a short lap with one organized job.", "return": "Return to one task only, not three."}, "11-13": {"quick": "Try a repeatable reset loop with the same order every time.", "outdoor": "Walk one boundary and come back to the same start point.", "return": "Write or say the next smallest action."}, "14-18": {"quick": "Use one structured reset sequence and keep it boring on purpose.", "outdoor": "Take a short focus walk and come back to a single priority.", "return": "Open the task immediately."}}}, {"slug": "flat-disconnected", "title": "Flat / disconnected", "summary": "The body looks low, withdrawn, or not quite with the room. Start gently and use connection or outside air.", "needLabel": "Connect first, then gently wake.", "prompt": "Let’s try something small together.", "teenPrompt": "Looks low or checked out. Start with something gentle and real, not a pep talk.", "units": ["move-together", "nature-reset", "bounce-back"], "moves": {"0-2": {"quick": "Rock, hum, and gently change levels together.", "outdoor": "Take the child outside to a calm, interesting view.", "return": "Come back once the child feels more present with you."}, "2-4": {"quick": "Follow-the-leader with one gentle copy game.", "outdoor": "Go on a tiny collecting walk for leaves, stones, or sticks.", "return": "Sit together before the next activity."}, "5-7": {"quick": "Side-by-side walk, mirror stretch, then small task.", "outdoor": "Take a short nature walk and notice one thing together.", "return": "Start with a shared first step rather than independent work."}, "8-10": {"quick": "Partner pace reset or simple carry-and-return.", "outdoor": "Walk outside and name one thing the air or weather is doing.", "return": "Come back to a task with some connection still present."}, "11-13": {"quick": "Try a quiet side-by-side move or practical job.", "outdoor": "Use a short outdoor loop with less talking.", "return": "Re-enter through one manageable action, not a long discussion."}, "14-18": {"quick": "Choose a gentle reset plus one practical next action.", "outdoor": "Fresh air and a short task often work better than motivational language.", "return": "Come back through one real-world task or one work step."}}}]}, {"slug": "choose-reset", "title": "Choose a Reset", "category": "Tools", "tagline": "Match the moment, the age, and the time you have.", "summary": "Pick what the body needs most right now and get one calm recommendation with an outdoor swap, a hard-day fallback, and a direct link to the deeper unit.", "highlights": ["Need + context matching", "5 / 15 / 30 minute views", "Outdoor swap", "Hard-day fallback"], "relatedPages": ["landing", "home-use", "mixed-age-guide"], "relatedTools": ["body-weather"], "needs": [{"slug": "wake", "title": "Wake up", "description": "For heavy, slow-start, or post-lunch bodies.", "why": "Start with larger muscle groups, then narrow toward the next task.", "units": ["wake-reset", "nature-reset", "strong-and-steady"], "durations": {"5": {"title": "Wake and orient", "steps": ["Move big for one minute.", "Narrow into one steadier move.", "Return directly to the next task."]}, "15": {"title": "Wake-reset mini lesson", "steps": ["Open with a quick body check.", "Use a wake-up pattern with carry or pressure.", "Add one steadier finish.", "Begin work while momentum is still present."]}, "30": {"title": "Healthy wake-up session", "steps": ["Warm up with brisk movement.", "Use a path, carry, or outdoor loop.", "Build one grounded strength piece.", "Cool down just enough to re-enter.", "Move into the day."]}}, "outdoor": "Use a porch loop, chalk path, trail start, or garden carry before you sit.", "hardDay": "Drop to one round only: move big, name the next step, and begin.", "ageScripts": {"0-2": "Let’s bounce and wake gently together.", "2-4": "Wake body first, then we’ll start.", "5-7": "Big move, steady move, start.", "8-10": "Wake the body, then aim it at the job.", "11-13": "Use a stronger reset before you force focus.", "14-18": "Build momentum first; motivation often follows motion."}}, {"slug": "settle", "title": "Settle down", "description": "For buzzy, tight, or overstimulated bodies.", "why": "Calm works best after the body has either softened or finished a small amount of movement.", "units": ["slow-settle", "evening-ease", "body-signals"], "durations": {"5": {"title": "Soften and settle", "steps": ["Notice one body clue.", "Use one slow movement pattern.", "Finish with a clear still point or return cue."]}, "15": {"title": "Settle mini lesson", "steps": ["Begin with a short body check.", "Practice slow movement with rhythm.", "Repeat it enough to feel familiar.", "Return to the task quietly."]}, "30": {"title": "Evening or quiet block", "steps": ["Open with a slower walk or stretch.", "Use repeated gentle movement.", "Layer in softer rhythm or quieter light.", "Close with a predictable ending.", "Move into rest or calm work."]}}, "outdoor": "Try a slower yard walk, porch sway, or shaded sit-and-stretch before coming in.", "hardDay": "Use the shortest known routine and keep your voice low.", "ageScripts": {"0-2": "I’m here. We’re going to slow together.", "2-4": "Slow body now.", "5-7": "Let’s soften, then settle.", "8-10": "Use a slower pattern and let your body catch up.", "11-13": "Choose a dignified quiet reset, not a performance.", "14-18": "Downshift the body before asking the mind to cooperate."}}, {"slug": "steady", "title": "Steady for learning", "description": "For bodies that need focus, organization, and a clean transition into work.", "why": "Structured movement can narrow scattered energy into one next task.", "units": ["body-signals", "ready-to-learn-breaks", "smooth-transitions"], "durations": {"5": {"title": "Steady and begin", "steps": ["Use one organized movement pattern.", "Name the exact task you are returning to.", "Begin immediately."]}, "15": {"title": "Ready-to-learn lesson", "steps": ["Check whether the body needs wake, settle, or steady.", "Run a short structure: move, balance, return.", "Name the job ahead.", "Start while the focus is fresh."]}, "30": {"title": "Focused work block opener", "steps": ["Warm up the body.", "Use a structured movement circuit.", "Add one organizing or balancing task.", "Close with a simple cue.", "Begin the academic block."]}}, "outdoor": "A short path with one carry or balance stop can organize energy before re-entry.", "hardDay": "Reduce it to one repeatable 3-step pattern and go straight into the easiest next task.", "ageScripts": {"0-2": "Here’s our same little pattern, then we’ll sit.", "2-4": "One pattern, then one job.", "5-7": "Steady body, steady start.", "8-10": "Organize your body, then aim it at the task.", "11-13": "Use a clean reset and a clean re-entry.", "14-18": "Make the transition sharper: one reset, one priority."}}, {"slug": "connect", "title": "Reconnect", "description": "For sibling friction, group disconnect, or low engagement.", "why": "Shared rhythm often restores connection faster than extra talking.", "units": ["move-together", "smooth-transitions", "body-signals"], "durations": {"5": {"title": "Match and return", "steps": ["Choose a side-by-side rhythm.", "Repeat it twice.", "Return to the shared next step together."]}, "15": {"title": "Connection through movement", "steps": ["Open with a mirror or follow-the-leader pattern.", "Add one shared path or carry.", "Close with a common cue.", "Move into the next activity while the connection is intact."]}, "30": {"title": "Family or group connection block", "steps": ["Begin with a group arrival move.", "Use shared rhythm, path, and carry tasks.", "Add one outdoor or practical group job.", "Close with a slow whole-group finish.", "Move into shared work or play."]}}, "outdoor": "Walking side by side is often easier than face-to-face movement when children feel prickly.", "hardDay": "Skip partner mirroring and use parallel walking or carrying instead.", "ageScripts": {"0-2": "I’m here. We’re moving together.", "2-4": "Copy me, then we’ll do it together.", "5-7": "Let’s match pace first.", "8-10": "Shared rhythm first, words second.", "11-13": "Use side-by-side reset, not forced sharing.", "14-18": "Reconnect without making it awkward or overtalked."}}, {"slug": "big-feelings", "title": "Move big feelings safely", "description": "For frustration, edge energy, disappointment, or overwhelm.", "why": "The body often needs pressure, pacing, or bigger movement before it can think clearly again.", "units": ["big-feelings-safe-movement", "bounce-back", "choose-your-tool"], "durations": {"5": {"title": "Move it safely, then choose next step", "steps": ["Create space or boundary.", "Use a safe bigger movement.", "Choose one next step or pause point."]}, "15": {"title": "Recovery lesson", "steps": ["Name the body state without blame.", "Move the energy safely.", "Shift to a smaller steadier action.", "Return to repair or re-entry."]}, "30": {"title": "Bounce-back block", "steps": ["Open with movement that discharges energy safely.", "Add a grounded or practical task.", "Shift into a recovery routine.", "Name one learning or repair step.", "Re-enter with dignity."]}}, "outdoor": "Fresh air and more space often help big-feelings routines stay safe and simple.", "hardDay": "Reduce words. Use space, movement, and one next step only.", "ageScripts": {"0-2": "We’re moving this together safely.", "2-4": "Big feet, safe hands.", "5-7": "Move it safe, then come back.", "8-10": "Use the body first, then choose next step.", "11-13": "Cool the edge before you try to solve it.", "14-18": "Interrupt the spiral with movement and re-entry."}}, {"slug": "evening", "title": "Ease into evening", "description": "For bedtime, quiet time, or family slow-down.", "why": "Gentle predictable movement helps the whole house close the day without one more demand spiral.", "units": ["evening-ease", "slow-settle", "nature-reset"], "durations": {"5": {"title": "Evening ease reset", "steps": ["Lower pace and voice.", "Use one gentle repeated movement.", "End with a familiar close."]}, "15": {"title": "Slow-down lesson", "steps": ["Open with a quiet walk or sway.", "Repeat a simple soothing pattern.", "Keep light and noise low.", "Move straight into bedtime or quiet activity."]}, "30": {"title": "Healthy evening session", "steps": ["Begin outside or by a window if possible.", "Use gentle movement and practical closing tasks.", "Shift to slower floor or standing work.", "Close with the same ending each night.", "Transition directly into bedtime rhythm."]}}, "outdoor": "A sunset walk, porch sway, or brief cool-air pause can help the day close naturally.", "hardDay": "Use the simplest familiar close and skip extra conversation.", "ageScripts": {"0-2": "We’re slowing the day down now.", "2-4": "Slow body, sleepy body.", "5-7": "Gentle move, then gentle close.", "8-10": "Let your body know the day is ending.", "11-13": "Use a quiet close that still feels age-respectful.", "14-18": "Wind the body down so sleep has a chance to happen."}}], "contexts": [{"slug": "before-learning", "title": "Before learning", "note": "Keep the finish tight so the routine flows directly into focused work."}, {"slug": "between-blocks", "title": "Between blocks", "note": "Use movement to close one block and open the next instead of drifting."}, {"slug": "after-conflict", "title": "After conflict", "note": "Move the body first. Repair, discussion, or next steps can come after bodies are steadier."}, {"slug": "outdoors", "title": "Outdoors", "note": "Use weather, walking, carrying, and natural markers to do some of the regulation work."}, {"slug": "co-op", "title": "Co-op / group", "note": "Keep the routine no-touch, visible, and matter-of-fact."}, {"slug": "bedtime", "title": "Bedtime / evening", "note": "Choose the quieter version and end with a clear slow-down cue."}]}], "unitTitles": {"body-signals": "Body Signals", "slow-settle": "Slow & Settle", "wake-reset": "Wake & Reset", "smooth-transitions": "Smooth Transitions", "ready-to-learn-breaks": "Ready-to-Learn Breaks", "nature-reset": "Nature Reset", "evening-ease": "Evening Ease", "move-together": "Move Together", "big-feelings-safe-movement": "Big Feelings, Safe Movement", "choose-your-tool": "Choose Your Tool", "strong-and-steady": "Strong & Steady", "bounce-back": "Bounce Back"}, "unitLinks": {"body-signals": "movement-regulation-build-now-unit-linked.html?unit=body-signals", "slow-settle": "movement-regulation-build-now-unit-linked.html?unit=slow-settle", "wake-reset": "movement-regulation-build-now-unit-linked.html?unit=wake-reset", "smooth-transitions": "movement-regulation-build-now-unit-linked.html?unit=smooth-transitions", "ready-to-learn-breaks": "movement-regulation-build-now-unit-linked.html?unit=ready-to-learn-breaks", "nature-reset": "movement-regulation-build-now-unit-linked.html?unit=nature-reset", "evening-ease": "movement-regulation-build-now-unit-linked.html?unit=evening-ease", "move-together": "movement-regulation-next-wave-unit-linked.html?unit=move-together", "big-feelings-safe-movement": "movement-regulation-next-wave-unit-linked.html?unit=big-feelings-safe-movement", "choose-your-tool": "movement-regulation-next-wave-unit-linked.html?unit=choose-your-tool", "strong-and-steady": "movement-regulation-next-wave-unit-linked.html?unit=strong-and-steady", "bounce-back": "movement-regulation-next-wave-unit-linked.html?unit=bounce-back"}, "pageLinks": {"landing": "movement-regulation-landing-linked.html", "home-use": "movement-regulation-home-use-linked.html", "safety-boundaries": "movement-regulation-safety-boundaries-linked.html", "scope-sequence": "movement-regulation-scope-sequence-linked.html", "mixed-age-guide": "movement-regulation-mixed-age-guide-linked.html", "coop-classroom-guide": "movement-regulation-coop-classroom-guide-linked.html"}, "toolLinks": {"body-weather": "movement-regulation-body-weather-tool-linked.html", "choose-reset": "movement-regulation-choose-reset-tool-linked.html"}, "unitHubs": {"buildNow": "movement-regulation-build-now-hub-linked.html", "nextWave": "movement-regulation-next-wave-hub-linked.html"}, "strandProgressions": {"body-awareness": {"units": ["body-signals", "choose-your-tool"], "progression": {"0-2": "Adult notices cues and adjusts rhythm for the child.", "2-4": "Use simple body words like wiggly, tight, or tired.", "5-7": "Child names one clue and chooses from a picture menu.", "8-10": "Child links energy state to the job ahead.", "11-13": "Learner notices patterns before stress rises too far.", "14-18": "Teen tracks patterns and plans supports ahead of time."}}, "calming-down": {"units": ["slow-settle", "evening-ease"], "progression": {"0-2": "Rock, sway, and soften with caregiver support.", "2-4": "Melt, stretch, and slow after a brief big move.", "5-7": "Use familiar slow routines after activation.", "8-10": "Match calm tools to the reason the body feels unsettled.", "11-13": "Use quiet resets that respect dignity and privacy.", "14-18": "Build self-led downshift routines for study and sleep."}}, "high-energy-reset": {"units": ["wake-reset", "big-feelings-safe-movement"], "progression": {"0-2": "Gentle bounces and floor play wake or discharge energy.", "2-4": "Stomp, hop, carry, then pause.", "5-7": "Wall pushes and cross-body moves before sitting.", "8-10": "Carry, balance, or short circuits with a clear finish.", "11-13": "Brisk walks, shake-outs, and grounded strength work.", "14-18": "Fast movement snacks clear fog without taking over the day."}}, "transitions": {"units": ["smooth-transitions", "ready-to-learn-breaks"], "progression": {"0-2": "Use the same song or motion before each change.", "2-4": "Simple stop-go and cleanup motions become familiar cues.", "5-7": "Repeatable start and stop routines frame learning blocks.", "8-10": "Short movement bridges smooth subject changes.", "11-13": "Arrival and re-entry routines protect dignity.", "14-18": "Self-managed transition habits support work, study, and rest."}}, "co-regulation": {"units": ["move-together", "body-signals"], "progression": {"0-2": "Adult body leads completely.", "2-4": "Copy, follow, and share a pace with another person.", "5-7": "Shared rhythm comes before problem-solving.", "8-10": "Partner and sibling movement helps groups reset.", "11-13": "Side-by-side support matters more than talking a lot.", "14-18": "Choice, peer leadership, or opting for space all count."}}, "independence": {"units": ["choose-your-tool", "bounce-back"], "progression": {"0-2": "Adult chooses and leads.", "2-4": "Adult offers two clear options.", "5-7": "Picture menus help children find favorites.", "8-10": "Short tool menus connect body state to goal.", "11-13": "Learners build routines for specific situations.", "14-18": "Teens create their own plans, cues, and habits."}}, "resilience-through-movement": {"units": ["bounce-back", "big-feelings-safe-movement"], "progression": {"0-2": "Return after upset through caregiver rhythm.", "2-4": "Move, pause, and try again after frustration.", "5-7": "Reset, repair, and re-enter after mistakes.", "8-10": "Use movement after conflict or disappointment.", "11-13": "Interrupt spirals before they grow.", "14-18": "Build bounce-back habits for real setbacks."}}, "outdoor-movement": {"units": ["nature-reset", "strong-and-steady"], "progression": {"0-2": "Porch blankets, grass, shade, and stroller walks support rhythm.", "2-4": "Short paths, carrying, and weather play make movement natural.", "5-7": "Chalk lines, leaf walks, and garden jobs bring steadiness outdoors.", "8-10": "Trails, balancing, and carrying tasks support focus and confidence.", "11-13": "Outdoor recovery loops and walk-and-reset habits grow.", "14-18": "Fresh-air resets become independent habits."}}, "movement-breaks-for-learning": {"units": ["ready-to-learn-breaks", "wake-reset"], "progression": {"0-2": "Use movement before any seated or waiting routine.", "2-4": "Short breaks help before table play or group time.", "5-7": "Place breaks before reading, writing, and math.", "8-10": "Use around harder tasks and after frustration.", "11-13": "Insert resets between study blocks and co-op periods.", "14-18": "Use as executive-load support throughout the day."}}, "bedtime-evening-regulation": {"units": ["evening-ease", "slow-settle"], "progression": {"0-2": "Rock and walk into quiet with a predictable close.", "2-4": "Follow the same slow-down sequence each evening.", "5-7": "Simple stretch, sway, and dim-light close.", "8-10": "Quiet movement replaces last-minute stimulation.", "11-13": "Evening ease keeps the tone age-respectful.", "14-18": "Wind-down becomes self-led with mobility or air."}}, "functional-movement-foundations": {"units": ["strong-and-steady", "nature-reset"], "progression": {"0-2": "Rolling, crawling, reaching, and changing levels build the base.", "2-4": "Carry, stop, crouch, and balance in play.", "5-7": "Cross-body control and posture steadiness emerge.", "8-10": "Controlled circuits and coordination get stronger.", "11-13": "Quiet strength, posture, and mobility matter more.", "14-18": "Sustainable mobility and strength habits take shape."}}}, "libraryMetrics": [{"value": "6", "label": "Guide pages in this batch"}, {"value": "2", "label": "Interactive mini-tools"}, {"value": "12", "label": "First-wave units linked across earlier batches"}, {"value": "1", "label": "Shared website-ready CSS / JS / content model"}], "hubStartCards": [{"title": "For launch and onboarding", "text": "Use Start Here, Scope & Sequence, and Safety & Boundaries to frame the product family inside the website.", "links": ["landing", "scope-sequence", "safety-boundaries"]}, {"title": "For family usability", "text": "Use the Home page, Mixed-Age Guide, and Choose a Reset tool to help real families apply the track quickly.", "links": ["home-use", "mixed-age-guide", "choose-reset"]}, {"title": "For groups and co-ops", "text": "Use the Co-op guide plus Body Weather for arrival, transitions, and recovery moments.", "links": ["coop-classroom-guide", "body-weather"]}], "deliveryNotes": [{"step": "1", "title": "Give the website a true support layer around the unit library", "text": "This batch adds entry pages, boundaries, planning, family adaptations, and quick tools so families do not have to infer how to use the curriculum."}, {"step": "2", "title": "Keep the interaction lightweight and useful", "text": "Selectors and filters are designed to shorten decision-making, not turn the pages into an app for its own sake."}, {"step": "3", "title": "Link back into the first-wave unit pages already built", "text": "The tools point users toward the deeper unit pages so the ecosystem feels connected instead of fragmented."}]};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const dataset = movementRegulationSupportData;
const pageMap = Object.fromEntries(dataset.pages.map(item => [item.slug, item]));
const toolMap = Object.fromEntries(dataset.tools.map(item => [item.slug, item]));
const ageMap = Object.fromEntries(dataset.ageBands.map(item => [item.id, item]));
const storageKey = "empathy-ready-body-age";

function getQueryParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

function getHubPath() {
  return document.body.dataset.hubPage || "movement-regulation-support-layer-hub-linked.html";
}

function getPageTemplatePath() {
  return document.body.dataset.pageTemplate || "movement-regulation-support-layer-page-linked.html";
}

function getToolTemplatePath() {
  return document.body.dataset.toolTemplate || "movement-regulation-support-layer-tool-linked.html";
}

function getPageLink(slug) {
  return dataset.pageLinks[slug] || `${getPageTemplatePath()}?page=${encodeURIComponent(slug)}`;
}

function getToolLink(slug) {
  return dataset.toolLinks[slug] || `${getToolTemplatePath()}?tool=${encodeURIComponent(slug)}`;
}

function getUnitLink(slug) {
  return dataset.unitLinks[slug] || "#";
}

function getUnitTitle(slug) {
  return dataset.unitTitles[slug] || slug;
}

function getStoredAge(defaultAge = dataset.ageBands[2].id) {
  const candidate = localStorage.getItem(storageKey);
  return ageMap[candidate] ? candidate : defaultAge;
}

function setStoredAge(ageId) {
  if (ageMap[ageId]) {
    localStorage.setItem(storageKey, ageId);
  }
}

function renderChips(items, klass = "chip") {
  return (items || []).map(item => `<span class="${klass}">${item}</span>`).join("");
}

function renderInlineItems(items) {
  return `<ul class="inline-list">${(items || []).map(item => `<li>${item}</li>`).join("")}</ul>`;
}

function renderList(items, klass = "list") {
  return `<ul class="${klass}">${(items || []).map(item => `<li>${item}</li>`).join("")}</ul>`;
}

function renderStepList(items) {
  return `<ol class="step-list">${(items || []).map(item => `<li>${item}</li>`).join("")}</ol>`;
}

function renderUnitLinks(slugs) {
  return `<div class="chip-row">${(slugs || []).map(slug => `<a class="chip" href="${getUnitLink(slug)}">${getUnitTitle(slug)}</a>`).join("")}</div>`;
}

function renderPageLinkRows(slugs) {
  if (!slugs || !slugs.length) return `<div class="empty">No related guides yet.</div>`;
  return slugs.map(slug => {
    const item = pageMap[slug];
    if (!item) return "";
    return `<a class="link-card" href="${getPageLink(slug)}"><strong>${item.title}</strong><span class="muted small">${item.tagline}</span></a>`;
  }).join("");
}

function renderToolLinkRows(slugs) {
  if (!slugs || !slugs.length) return `<div class="empty">No related tools yet.</div>`;
  return slugs.map(slug => {
    const item = toolMap[slug];
    if (!item) return "";
    return `<a class="link-card" href="${getToolLink(slug)}"><strong>${item.title}</strong><span class="muted small">${item.tagline}</span></a>`;
  }).join("");
}

function libraryLinkCard(title, href, text) {
  return `<a class="link-card" href="${href}"><strong>${title}</strong><span class="muted small">${text}</span></a>`;
}

function attachCopyAndPrint() {
  const copyBtn = $("#copy-link-btn");
  const printBtn = $("#print-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(window.location.href);
          copyBtn.textContent = "Link copied";
          setTimeout(() => copyBtn.textContent = "Copy link", 1600);
        }
      } catch (error) {
        console.error(error);
      }
    });
  }
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }
}

function renderHub() {
  document.title = "Support Layer — Movement & Regulation Mini-Track";
  const grid = $("#support-grid");
  const filterRow = $("#hub-filters");
  const summary = $("#filter-summary");
  const startGrid = $("#start-grid");
  const delivery = $("#delivery-notes");
  const library = $("#library-links");

  const cards = [
    ...dataset.pages.map(item => ({ ...item, kind: "Guide", href: getPageLink(item.slug) })),
    ...dataset.tools.map(item => ({ ...item, kind: "Tool", href: getToolLink(item.slug), category: "Tools" })),
  ];

  let activeFilter = getQueryParam("filter") || "All";
  if (!dataset.filters.includes(activeFilter)) activeFilter = "All";

  function updateFilterButtons() {
    filterRow.innerHTML = dataset.filters.map(label => `
      <button type="button" class="filter-chip ${label === activeFilter ? "active" : ""}" data-filter="${label}">
        ${label}
      </button>
    `).join("");
  }

  function renderCards() {
    const items = cards.filter(item => activeFilter === "All" || item.category === activeFilter);
    summary.innerHTML = items.length
      ? `Showing <strong>${items.length}</strong> of <strong>${cards.length}</strong> support pages and tools.`
      : "No support pages match that filter.";
    if (!items.length) {
      grid.innerHTML = `<div class="empty">No pages match that view yet.</div>`;
      return;
    }
    grid.innerHTML = items.map(item => `
      <article class="support-card">
        <div class="pill-row">
          <span class="badge">${item.category}</span>
          <span class="badge alt">${item.kind}</span>
        </div>
        <div class="stack">
          <h3>${item.title}</h3>
          <p class="kicker">${item.tagline}</p>
          <p class="muted">${item.summary}</p>
        </div>
        <div>
          <div class="small muted" style="margin-bottom:8px;">Highlights</div>
          <div class="chip-row">${renderChips(item.highlights || [])}</div>
        </div>
        <div class="open-row">
          <div class="small muted">${item.audience ? item.audience.join(" · ") : "Interactive tool"}</div>
          <a class="secondary-btn" href="${item.href}">Open ${item.kind.toLowerCase()}</a>
        </div>
      </article>
    `).join("");
  }

  filterRow.addEventListener("click", event => {
    const chip = event.target.closest(".filter-chip");
    if (!chip) return;
    activeFilter = chip.dataset.filter;
    updateFilterButtons();
    renderCards();
  });

  startGrid.innerHTML = dataset.hubStartCards.map(item => `
    <article class="card">
      <h3>${item.title}</h3>
      <p class="muted">${item.text}</p>
      <div class="helper-links">${item.links.map(slug => {
        const page = pageMap[slug];
        const tool = toolMap[slug];
        if (page) return `<a class="chip" href="${getPageLink(slug)}">${page.title}</a>`;
        if (tool) return `<a class="chip" href="${getToolLink(slug)}">${tool.title}</a>`;
        return "";
      }).join("")}</div>
    </article>
  `).join("");

  delivery.innerHTML = dataset.deliveryNotes.map(item => `
    <div class="number-card">
      <div class="number">${item.step}</div>
      <div class="stack">
        <h3>${item.title}</h3>
        <p class="muted">${item.text}</p>
      </div>
    </div>
  `).join("");

  library.innerHTML = [
    libraryLinkCard("Build-now unit library", dataset.unitHubs.buildNow, "Seven daily-use units already built"),
    libraryLinkCard("Next-wave unit library", dataset.unitHubs.nextWave, "Five expansion units already built"),
    libraryLinkCard(toolMap["body-weather"].title, getToolLink("body-weather"), "Quick state-based check-in tool"),
    libraryLinkCard(toolMap["choose-reset"].title, getToolLink("choose-reset"), "Need-and-context matching reset tool"),
  ].join("");

  updateFilterButtons();
  renderCards();
}

function fillSharedPageChrome(item, mode) {
  const isTool = mode === "tool";
  const hubCrumb = $("#crumb-hub");
  const hubCrumb2 = $("#crumb-hub-2");
  if (hubCrumb) hubCrumb.setAttribute("href", getHubPath());
  if (hubCrumb2) hubCrumb2.setAttribute("href", getHubPath());

  const titleEl = $("#content-title");
  const taglineEl = $("#content-tagline");
  const summaryEl = $("#content-summary");
  const highlightsEl = $("#content-highlights");
  const badgesEl = $("#page-badges");
  const relatedPagesEl = $("#related-page-links");
  const relatedToolsEl = $("#related-tool-links");
  const libraryEl = $("#side-library-links");
  const selectEl = $("#content-select");
  const selectLabel = $("#content-select-label");
  const openHubBtn = $("#open-hub-btn");

  document.title = `${item.title} — Movement & Regulation Mini-Track`;
  if (titleEl) titleEl.textContent = item.title;
  if (taglineEl) taglineEl.textContent = item.tagline;
  if (summaryEl) summaryEl.textContent = item.summary;
  if (highlightsEl) highlightsEl.innerHTML = renderChips(item.highlights || []);
  if (badgesEl) {
    const badges = [item.category || (isTool ? "Tools" : "Guide")];
    if (item.audience) badges.push(...item.audience);
    badgesEl.innerHTML = renderChips(badges);
  }
  if (relatedPagesEl) relatedPagesEl.innerHTML = renderPageLinkRows(item.relatedPages || []);
  if (relatedToolsEl) relatedToolsEl.innerHTML = renderToolLinkRows(item.relatedTools || []);
  if (libraryEl) {
    libraryEl.innerHTML = [
      libraryLinkCard("Build-now units", dataset.unitHubs.buildNow, "Open the seven daily-use units"),
      libraryLinkCard("Next-wave units", dataset.unitHubs.nextWave, "Open the five expansion units"),
    ].join("");
  }
  if (openHubBtn) openHubBtn.setAttribute("href", getHubPath());

  const options = (isTool ? dataset.tools : dataset.pages).map(entry => `
    <option value="${entry.slug}" ${entry.slug === item.slug ? "selected" : ""}>${entry.title}</option>
  `).join("");
  if (selectEl) selectEl.innerHTML = options;
  if (selectLabel) selectLabel.textContent = isTool ? "Jump to another tool" : "Jump to another guide";
  if (selectEl) {
    selectEl.addEventListener("change", event => {
      const targetSlug = event.target.value;
      window.location.href = isTool ? getToolLink(targetSlug) : getPageLink(targetSlug);
    });
  }
}

function renderLandingPage(page) {
  const el = $("#page-content");
  if (!el) return;
  el.innerHTML = `
    <section class="section" style="margin-top:0;">
      <div class="section-head">
        <div class="section-label">Core method</div>
        <h2>The track teaches one simple loop across all ages.</h2>
        <p class="muted">Notice → Choose → Move → Return is the through-line. What changes by age is the amount of support, the language, and the independence.</p>
      </div>
      <div class="detail-strip">
        <div class="detail-tile">
          <div class="section-label" style="font-size:.78rem;">Notice</div>
          <h3>Body clue first</h3>
          <p class="muted">Start by noticing wiggly, tight, heavy, prickly, scattered, or flat energy.</p>
        </div>
        <div class="detail-tile">
          <div class="section-label" style="font-size:.78rem;">Choose</div>
          <h3>Pick one tool</h3>
          <p class="muted">Offer one or two choices, or let older learners use a short personal menu.</p>
        </div>
        <div class="detail-tile">
          <div class="section-label" style="font-size:.78rem;">Move</div>
          <h3>Use simple movement</h3>
          <p class="muted">Wake, settle, steady, connect, or recover through short practical movement.</p>
        </div>
        <div class="detail-tile">
          <div class="section-label" style="font-size:.78rem;">Return</div>
          <h3>Re-enter clearly</h3>
          <p class="muted">End with one next step: learn, reconnect, repair, or rest.</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-label">Three ways to begin</div>
        <h2>Start where use is most likely, not where the library is most complete.</h2>
        <p class="muted">The goal is to make the track show up in real life quickly.</p>
      </div>
      <div class="card-grid">
        ${page.startPaths.map(item => `
          <article class="support-card" style="min-height:0;">
            <h3>${item.title}</h3>
            <p class="muted">${item.text}</p>
            <div>
              <div class="small muted" style="margin-bottom:8px;">Good units to begin with</div>
              ${renderUnitLinks(item.units)}
            </div>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-label">Daily rhythm</div>
        <h2>Place the mini-track into moments families already have.</h2>
        <p class="muted">This works best as a support layer inside the day, not as another heavy subject block.</p>
      </div>
      <div class="timeline">
        ${page.dayMoments.map(item => `
          <article class="timeline-item">
            <div class="timeline-dot" aria-hidden="true"></div>
            <div class="stack" style="gap:10px;">
              <div>
                <h3>${item.title}</h3>
                <p class="muted">${item.text}</p>
              </div>
              ${renderUnitLinks(item.units)}
            </div>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-label">Use principles</div>
        <h2>These keep the track practical and humane.</h2>
      </div>
      <div class="rule-grid">
        ${page.principles.map(item => `
          <article class="rule-card">
            <p>${item}</p>
          </article>
        `).join("")}
      </div>
      <div class="duo" style="margin-top:18px;">
        <div class="link-stack">
          ${libraryLinkCard("Open build-now unit library", dataset.unitHubs.buildNow, "Seven daily-use units")}
          ${libraryLinkCard("Open next-wave unit library", dataset.unitHubs.nextWave, "Five expansion units")}
        </div>
        <div class="link-stack">
          ${libraryLinkCard(toolMap["body-weather"].title, getToolLink("body-weather"), "State-based check-in")}
          ${libraryLinkCard(toolMap["choose-reset"].title, getToolLink("choose-reset"), "Context-aware reset suggestions")}
        </div>
      </div>
    </section>
  `;
}

function renderHomeUsePage(page) {
  const el = $("#page-content");
  if (!el) return;
  let activeMode = page.modes[0].slug;

  el.innerHTML = `
    <section class="section" style="margin-top:0;">
      <div class="section-head">
        <div class="section-label">Home modes</div>
        <h2>Choose the version that fits today.</h2>
        <p class="muted">This page is built for real homes: small spaces, mixed needs, uneven energy, and hard days.</p>
      </div>
      <div id="home-mode-row" class="selector-row" aria-label="Home modes"></div>
      <div id="home-mode-output" class="output-shell" style="margin-top:18px;"></div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-label">Where it fits</div>
        <h2>Place the track into existing homeschool moments.</h2>
      </div>
      <div class="moment-grid">
        ${page.dayMoments.map(item => `
          <article class="moment-card">
            <h3>${item.title}</h3>
            <p class="muted">${item.text}</p>
            ${renderUnitLinks(item.units)}
          </article>
        `).join("")}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-label">Home rules</div>
        <h2>These design rules keep the track usable.</h2>
      </div>
      <div class="rule-grid">
        ${page.rules.map(item => `<article class="rule-card"><p>${item}</p></article>`).join("")}
      </div>
    </section>
  `;

  const row = $("#home-mode-row");
  const output = $("#home-mode-output");

  function updateButtons() {
    row.innerHTML = page.modes.map(item => `
      <button type="button" class="selector-btn ${item.slug === activeMode ? "active" : ""}" data-mode="${item.slug}">
        ${item.title}
      </button>
    `).join("");
  }

  function renderOutput() {
    const mode = page.modes.find(item => item.slug === activeMode) || page.modes[0];
    output.innerHTML = `
      <article class="output-card">
        <div class="output-head">
          <div>
            <span class="badge">${mode.title}</span>
            <h3 style="margin-top:10px;">${mode.description}</h3>
          </div>
          <div class="small muted">Best units to begin with</div>
        </div>
        ${renderUnitLinks(mode.startWith)}
        <div class="output-grid">
          <div>
            <div class="section-label" style="font-size:.78rem;">Use this plan</div>
            ${renderStepList(mode.steps)}
          </div>
          <div class="stack" style="gap:12px;">
            <div class="script">${mode.script}</div>
            <div class="note"><strong>Nature-friendly option:</strong> ${mode.nature}</div>
            <div class="note warn"><strong>Skip:</strong> ${mode.skip}</div>
          </div>
        </div>
      </article>
    `;
  }

  row.addEventListener("click", event => {
    const button = event.target.closest(".selector-btn");
    if (!button) return;
    activeMode = button.dataset.mode;
    updateButtons();
    renderOutput();
  });

  updateButtons();
  renderOutput();
}

function renderSafetyPage(page) {
  const el = $("#page-content");
  if (!el) return;
  el.innerHTML = `
    <section class="section" style="margin-top:0;">
      <div class="section-head">
        <div class="section-label">Boundary line</div>
        <h2>Keep the product educational and invitational.</h2>
      </div>
      <div class="compare-grid">
        <article class="compare-card good">
          <span class="badge">This track is for</span>
          ${renderList(page.for)}
        </article>
        <article class="compare-card caution">
          <span class="badge alt">This track is not for</span>
          ${renderList(page.notFor)}
        </article>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-label">Safety guardrails</div>
        <h2>These belong in the website copy and in the lesson logic.</h2>
      </div>
      ${page.guardrails.map((item, index) => `
        <details class="accordion" ${index < 2 ? "open" : ""}>
          <summary>${item.title}</summary>
          <p class="muted">${item.text}</p>
        </details>
      `).join("")}
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-label">Claim language</div>
        <h2>Use educational wording, not clinical claims.</h2>
      </div>
      <div class="pair-table">
        ${page.language.map(item => `
          <div class="pair-row">
            <div class="pair">
              <strong>Use language like</strong>
              <span>${item.prefer}</span>
            </div>
            <div class="pair">
              <strong>Avoid language like</strong>
              <span>${item.avoid}</span>
            </div>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-label">Tone guide</div>
        <h2>The experience should feel warm, calm, practical, and dignified.</h2>
      </div>
      <div class="rule-grid">
        ${page.toneCards.map(item => `
          <article class="rule-card">
            <h3>${item.title}</h3>
            <p class="muted">${item.text}</p>
          </article>
        `).join("")}
      </div>
      <div class="help-callout" style="margin-top:18px;">
        <strong>Pause or adjust when needed:</strong>
        ${renderList(page.pauseAdjust, "step-list tight")}
      </div>
    </section>
  `;
}

function renderScopeSequencePage(page) {
  const el = $("#page-content");
  if (!el) return;
  let activeAge = getStoredAge(dataset.ageBands[2].id);
  let activeStrand = dataset.strands[0].slug;

  el.innerHTML = `
    <section class="section" style="margin-top:0;">
      <div class="section-head">
        <div class="section-label">Age progression</div>
        <h2>The same method grows differently at each age.</h2>
        <p class="muted">Select an age band to view developmental focus, adult role, starter units, and the age-appropriate version of Notice → Choose → Move → Return.</p>
      </div>
      <div id="scope-age-tabs" class="selector-row" aria-label="Age bands"></div>
      <div id="scope-age-panel" class="output-shell" style="margin-top:18px;"></div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-label">Core strands</div>
        <h2>Follow one strand across the whole track.</h2>
        <p class="muted">This makes it easier to tag pages in the portal, plan product sequencing, and show families how the same idea matures over time.</p>
      </div>
      <div id="scope-strand-row" class="selector-row" aria-label="Core strands"></div>
      <div id="scope-strand-panel" class="output-shell" style="margin-top:18px;"></div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-label">Launch waves</div>
        <h2>What to build first vs what to layer in next.</h2>
      </div>
      <div class="duo">
        <article class="output-card">
          <span class="badge">Build now</span>
          <h3>Daily-use backbone</h3>
          <p class="muted">These are the most practical units for daily family use and the strongest first release.</p>
          ${renderUnitLinks(page.launchWave.buildNow)}
        </article>
        <article class="output-card">
          <span class="badge alt">Expand next</span>
          <h3>Connection, recovery, and independence layer</h3>
          <p class="muted">These deepen the track once the daily-use backbone already feels familiar.</p>
          ${renderUnitLinks(page.launchWave.nextWave)}
        </article>
      </div>
    </section>
  `;

  const ageRow = $("#scope-age-tabs");
  const agePanel = $("#scope-age-panel");
  const strandRow = $("#scope-strand-row");
  const strandPanel = $("#scope-strand-panel");

  function updateAgeButtons() {
    ageRow.innerHTML = dataset.ageBands.map(item => `
      <button type="button" class="selector-btn ${item.id === activeAge ? "active" : ""}" data-age="${item.id}">
        ${item.label}
      </button>
    `).join("");
  }

  function renderAgePanel() {
    const age = ageMap[activeAge] || dataset.ageBands[2];
    agePanel.innerHTML = `
      <article class="output-card">
        <div class="output-head">
          <div>
            <span class="badge">${age.label}</span>
            <h3 style="margin-top:10px;">${age.developmentalFocus}</h3>
          </div>
          <div class="small muted">Start here for this band</div>
        </div>
        ${renderUnitLinks(age.startWith)}
        <div class="duo">
          <div class="kv-grid">
            <div class="kv">
              <div class="section-label" style="font-size:.78rem;">Primary goals</div>
              <p>${age.goals}</p>
            </div>
            <div class="kv">
              <div class="section-label" style="font-size:.78rem;">Adult role</div>
              <p>${age.adultRole}</p>
            </div>
          </div>
          <div>
            <div class="section-label" style="font-size:.78rem; margin-bottom:8px;">Best-fit practices</div>
            <div class="chip-row">${renderChips(age.bestFit)}</div>
            <div class="section-label" style="font-size:.78rem; margin:14px 0 8px;">Sample titles</div>
            ${renderInlineItems(age.sampleLessons)}
          </div>
        </div>
        <div class="section-label keyline" style="font-size:.78rem;">Notice → Choose → Move → Return at this age</div>
        <div class="detail-strip">
          <div class="detail-tile"><strong>Notice</strong><span class="muted">${age.sameIdea.notice}</span></div>
          <div class="detail-tile"><strong>Choose</strong><span class="muted">${age.sameIdea.choose}</span></div>
          <div class="detail-tile"><strong>Move</strong><span class="muted">${age.sameIdea.move}</span></div>
          <div class="detail-tile"><strong>Return</strong><span class="muted">${age.sameIdea.return}</span></div>
        </div>
      </article>
    `;
  }

  function updateStrandButtons() {
    strandRow.innerHTML = dataset.strands.map(item => `
      <button type="button" class="selector-btn ${item.slug === activeStrand ? "active" : ""}" data-strand="${item.slug}">
        ${item.title}
      </button>
    `).join("");
  }

  function renderStrandPanel() {
    const strand = dataset.strands.find(item => item.slug === activeStrand) || dataset.strands[0];
    const progression = dataset.strandProgressions[strand.slug];
    strandPanel.innerHTML = `
      <article class="output-card">
        <div class="output-head">
          <div>
            <span class="badge">${strand.title}</span>
            <h3 style="margin-top:10px;">${strand.teaches}</h3>
          </div>
          <div class="small muted">Key units</div>
        </div>
        ${renderUnitLinks(progression.units)}
        <div>
          <div class="section-label" style="font-size:.78rem; margin-bottom:8px;">Typical expressions</div>
          <div class="chip-row">${renderChips(strand.examples)}</div>
        </div>
        <div class="section-label keyline" style="font-size:.78rem;">Age-by-age progression</div>
        <div class="progression-grid">
          ${dataset.ageBands.map(age => `
            <article class="progression-card">
              <span class="badge alt">${age.shortLabel}</span>
              <p>${progression.progression[age.id]}</p>
            </article>
          `).join("")}
        </div>
      </article>
    `;
  }

  ageRow.addEventListener("click", event => {
    const button = event.target.closest(".selector-btn");
    if (!button) return;
    activeAge = button.dataset.age;
    setStoredAge(activeAge);
    updateAgeButtons();
    renderAgePanel();
  });

  strandRow.addEventListener("click", event => {
    const button = event.target.closest(".selector-btn");
    if (!button) return;
    activeStrand = button.dataset.strand;
    updateStrandButtons();
    renderStrandPanel();
  });

  updateAgeButtons();
  renderAgePanel();
  updateStrandButtons();
  renderStrandPanel();
}

function renderMixedAgePage(page) {
  const el = $("#page-content");
  if (!el) return;
  let activeConfig = page.configs[0].slug;
  let activeDuration = "15";

  el.innerHTML = `
    <section class="section" style="margin-top:0;">
      <div class="section-head">
        <div class="section-label">Family configuration</div>
        <h2>Choose the mixed-age shape that best fits your home.</h2>
        <p class="muted">One shared rhythm is the anchor. Different levels sit inside it.</p>
      </div>
      <div id="mixed-config-row" class="selector-row" aria-label="Family configuration"></div>
      <div class="section-head" style="margin-top:18px;">
        <div class="section-label">Length</div>
        <p class="muted">See how the same mixed-age logic works as a quick reset, a short lesson, or a fuller movement block.</p>
      </div>
      <div id="mixed-duration-row" class="selector-row" aria-label="Duration"></div>
      <div id="mixed-output" class="output-shell" style="margin-top:18px;"></div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-label">Mixed-age rules</div>
        <h2>These keep one routine fair across different ages.</h2>
      </div>
      <div class="rule-grid">
        ${page.rules.map(item => `<article class="rule-card"><p>${item}</p></article>`).join("")}
      </div>
    </section>
  `;

  const configRow = $("#mixed-config-row");
  const durationRow = $("#mixed-duration-row");
  const output = $("#mixed-output");

  function updateConfigButtons() {
    configRow.innerHTML = page.configs.map(item => `
      <button type="button" class="selector-btn ${item.slug === activeConfig ? "active" : ""}" data-config="${item.slug}">
        ${item.title}
      </button>
    `).join("");
  }

  function updateDurationButtons() {
    durationRow.innerHTML = ["5", "15", "30"].map(item => `
      <button type="button" class="selector-btn ${item === activeDuration ? "active" : ""}" data-duration="${item}">
        ${item} minutes
      </button>
    `).join("");
  }

  function renderOutput() {
    const config = page.configs.find(item => item.slug === activeConfig) || page.configs[0];
    const plan = config.durations[activeDuration];
    output.innerHTML = `
      <article class="output-card">
        <div class="output-head">
          <div>
            <span class="badge">${config.title}</span>
            <h3 style="margin-top:10px;">${plan.title}</h3>
          </div>
          <div class="small muted">${config.description}</div>
        </div>
        ${renderUnitLinks(config.units)}
        <div class="duo">
          <div>
            <div class="section-label" style="font-size:.78rem;">Flow</div>
            ${renderStepList(plan.steps)}
          </div>
          <div class="stack" style="gap:12px;">
            <div class="note"><strong>Little:</strong> ${plan.roles.little}</div>
            <div class="note"><strong>Middle:</strong> ${plan.roles.middle}</div>
            <div class="note"><strong>Big:</strong> ${plan.roles.big}</div>
          </div>
        </div>
        <div class="split-note keyline">
          <div class="note"><strong>Nature-friendly version:</strong> ${config.nature}</div>
          <div class="note warn"><strong>Avoid:</strong> ${config.avoid}</div>
        </div>
      </article>
    `;
  }

  configRow.addEventListener("click", event => {
    const button = event.target.closest(".selector-btn");
    if (!button) return;
    activeConfig = button.dataset.config;
    updateConfigButtons();
    renderOutput();
  });

  durationRow.addEventListener("click", event => {
    const button = event.target.closest(".selector-btn");
    if (!button) return;
    activeDuration = button.dataset.duration;
    updateDurationButtons();
    renderOutput();
  });

  updateConfigButtons();
  updateDurationButtons();
  renderOutput();
}

function renderCoopPage(page) {
  const el = $("#page-content");
  if (!el) return;
  let activeGroup = page.groups[0].slug;
  let activeMoment = page.moments[0].slug;

  el.innerHTML = `
    <section class="section" style="margin-top:0;">
      <div class="section-head">
        <div class="section-label">Facilitator planner</div>
        <h2>Match the group shape and the moment.</h2>
        <p class="muted">Keep it no-touch, visible, and short enough that it supports the group rather than turning into its own lesson.</p>
      </div>
      <div id="coop-group-row" class="selector-row" aria-label="Group type"></div>
      <div class="section-head" style="margin-top:18px;">
        <div class="section-label">Moment</div>
        <p class="muted">Choose the place in the co-op flow where the routine is being used.</p>
      </div>
      <div id="coop-moment-row" class="selector-row" aria-label="Co-op moment"></div>
      <div id="coop-output" class="output-shell" style="margin-top:18px;"></div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-label">Facilitator rules</div>
        <h2>These keep group routines calm and respectful.</h2>
      </div>
      <div class="rule-grid">
        ${page.facilitatorRules.map(item => `<article class="rule-card"><p>${item}</p></article>`).join("")}
      </div>
    </section>
  `;

  const groupRow = $("#coop-group-row");
  const momentRow = $("#coop-moment-row");
  const output = $("#coop-output");

  function updateGroupButtons() {
    groupRow.innerHTML = page.groups.map(item => `
      <button type="button" class="selector-btn ${item.slug === activeGroup ? "active" : ""}" data-group="${item.slug}">
        ${item.title}
      </button>
    `).join("");
  }

  function updateMomentButtons() {
    momentRow.innerHTML = page.moments.map(item => `
      <button type="button" class="selector-btn ${item.slug === activeMoment ? "active" : ""}" data-moment="${item.slug}">
        ${item.title}
      </button>
    `).join("");
  }

  function renderOutput() {
    const group = page.groups.find(item => item.slug === activeGroup) || page.groups[0];
    const moment = page.moments.find(item => item.slug === activeMoment) || page.moments[0];
    output.innerHTML = `
      <article class="output-card">
        <div class="output-head">
          <div>
            <span class="badge">${group.title}</span>
            <h3 style="margin-top:10px;">${moment.routine}</h3>
          </div>
          <div class="small muted">${moment.title}</div>
        </div>
        ${renderUnitLinks(moment.units)}
        <div class="output-grid">
          <div class="stack" style="gap:12px;">
            <div class="note"><strong>Group setup:</strong> ${group.setup}</div>
            <div class="note"><strong>Use this for:</strong> ${group.description}</div>
            <div class="note warn"><strong>Watch for:</strong> ${group.watchFor}</div>
          </div>
          <div>
            <div class="section-label" style="font-size:.78rem;">Facilitation flow</div>
            ${renderStepList(moment.steps)}
            <div class="script" style="margin-top:14px;">${moment.script}</div>
          </div>
        </div>
        <div class="split-note keyline">
          <div class="note"><strong>No-touch version:</strong> ${moment.noTouch}</div>
          <div class="note"><strong>Return move:</strong> End the routine by naming the exact next activity.</div>
        </div>
      </article>
    `;
  }

  groupRow.addEventListener("click", event => {
    const button = event.target.closest(".selector-btn");
    if (!button) return;
    activeGroup = button.dataset.group;
    updateGroupButtons();
    renderOutput();
  });

  momentRow.addEventListener("click", event => {
    const button = event.target.closest(".selector-btn");
    if (!button) return;
    activeMoment = button.dataset.moment;
    updateMomentButtons();
    renderOutput();
  });

  updateGroupButtons();
  updateMomentButtons();
  renderOutput();
}

function renderPage() {
  const slug = getQueryParam("page") || document.body.dataset.pageKey || dataset.pages[0].slug;
  const page = pageMap[slug] || dataset.pages[0];
  fillSharedPageChrome(page, "page");
  switch (page.slug) {
    case "landing":
      renderLandingPage(page);
      break;
    case "home-use":
      renderHomeUsePage(page);
      break;
    case "safety-boundaries":
      renderSafetyPage(page);
      break;
    case "scope-sequence":
      renderScopeSequencePage(page);
      break;
    case "mixed-age-guide":
      renderMixedAgePage(page);
      break;
    case "coop-classroom-guide":
      renderCoopPage(page);
      break;
    default:
      $("#page-content").innerHTML = `<div class="empty">This guide page has not been wired up yet.</div>`;
  }
}

function renderBodyWeatherTool(tool) {
  const el = $("#tool-content");
  if (!el) return;
  let activeAge = getStoredAge(dataset.ageBands[2].id);
  let activeState = tool.states[0].slug;

  el.innerHTML = `
    <section class="section" style="margin-top:0;">
      <div class="section-head">
        <div class="section-label">Step 1</div>
        <h2>Choose the age band and the closest body clue.</h2>
        <p class="muted">Use this to shorten language, not to psychoanalyze. The goal is one helpful next move.</p>
      </div>
      <div id="weather-age-row" class="selector-row" aria-label="Age band"></div>
      <div class="section-head" style="margin-top:18px;">
        <div class="section-label">Step 2</div>
        <p class="muted">Pick the closest clue, even if it is imperfect.</p>
      </div>
      <div id="weather-state-row" class="selector-row" aria-label="Body weather states"></div>
      <div id="weather-output" class="output-shell" style="margin-top:18px;"></div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-label">Use note</div>
        <h2>Keep the check-in gentle.</h2>
      </div>
      <div class="help-callout">
        The Body Weather tool is best used to reduce words and help families pick a useful movement quickly. If the state is unclear, move to <a href="${getToolLink("choose-reset")}"><strong>Choose a Reset</strong></a> and select the need that seems most likely.
      </div>
    </section>
  `;

  const ageRow = $("#weather-age-row");
  const stateRow = $("#weather-state-row");
  const output = $("#weather-output");

  function updateAgeButtons() {
    ageRow.innerHTML = dataset.ageBands.map(item => `
      <button type="button" class="selector-btn ${item.id === activeAge ? "active" : ""}" data-age="${item.id}">
        ${item.label}
      </button>
    `).join("");
  }

  function updateStateButtons() {
    stateRow.innerHTML = tool.states.map(item => `
      <button type="button" class="selector-btn ${item.slug === activeState ? "active" : ""}" data-state="${item.slug}">
        ${item.title}
      </button>
    `).join("");
  }

  function renderOutput() {
    const state = tool.states.find(item => item.slug === activeState) || tool.states[0];
    const age = ageMap[activeAge] || dataset.ageBands[2];
    const move = state.moves[activeAge];
    const prompt = ["11-13", "14-18"].includes(activeAge) ? state.teenPrompt : state.prompt;
    output.innerHTML = `
      <article class="output-card">
        <div class="output-head">
          <div>
            <span class="badge">${state.title}</span>
            <h3 style="margin-top:10px;">${state.needLabel}</h3>
          </div>
          <div class="small muted">${age.label}</div>
        </div>
        <p class="muted">${state.summary}</p>
        <div class="script">${prompt}</div>
        <div class="output-grid">
          <div class="note">
            <strong>Try now:</strong> ${move.quick}
          </div>
          <div class="note">
            <strong>Outdoor swap:</strong> ${move.outdoor}
          </div>
        </div>
        <div class="split-note keyline">
          <div class="note"><strong>Return cue:</strong> ${move.return}</div>
          <div class="note"><strong>Go deeper in:</strong> ${renderUnitLinks(state.units)}</div>
        </div>
      </article>
    `;
  }

  ageRow.addEventListener("click", event => {
    const button = event.target.closest(".selector-btn");
    if (!button) return;
    activeAge = button.dataset.age;
    setStoredAge(activeAge);
    updateAgeButtons();
    renderOutput();
  });

  stateRow.addEventListener("click", event => {
    const button = event.target.closest(".selector-btn");
    if (!button) return;
    activeState = button.dataset.state;
    updateStateButtons();
    renderOutput();
  });

  updateAgeButtons();
  updateStateButtons();
  renderOutput();
}

function renderChooseResetTool(tool) {
  const el = $("#tool-content");
  if (!el) return;
  let activeAge = getStoredAge(dataset.ageBands[2].id);
  let activeNeed = tool.needs[2].slug;
  let activeContext = tool.contexts[0].slug;
  let activeDuration = "5";

  el.innerHTML = `
    <section class="section" style="margin-top:0;">
      <div class="section-head">
        <div class="section-label">Match the moment</div>
        <h2>Choose age, need, context, and the time you have.</h2>
        <p class="muted">This tool is designed to reduce decision fatigue and point families toward one useful next step.</p>
      </div>
      <div id="reset-age-row" class="selector-row" aria-label="Age band"></div>
      <div class="section-head" style="margin-top:18px;">
        <div class="section-label">What does the body need most?</div>
      </div>
      <div id="reset-need-row" class="selector-row" aria-label="Need"></div>
      <div class="section-head" style="margin-top:18px;">
        <div class="section-label">Context</div>
      </div>
      <div id="reset-context-row" class="selector-row" aria-label="Context"></div>
      <div class="section-head" style="margin-top:18px;">
        <div class="section-label">Time available</div>
      </div>
      <div id="reset-duration-row" class="selector-row" aria-label="Duration"></div>
      <div id="reset-output" class="output-shell" style="margin-top:18px;"></div>
    </section>

    <section class="section">
      <div class="section-head">
        <div class="section-label">Not sure what the body needs?</div>
        <h2>Start with the body clue instead.</h2>
      </div>
      <div class="help-callout">
        If you are unsure whether the learner needs wake, settle, steady, connection, or recovery, start with <a href="${getToolLink("body-weather")}"><strong>Body Weather Check-In</strong></a>.
      </div>
    </section>
  `;

  const ageRow = $("#reset-age-row");
  const needRow = $("#reset-need-row");
  const contextRow = $("#reset-context-row");
  const durationRow = $("#reset-duration-row");
  const output = $("#reset-output");

  function updateAgeButtons() {
    ageRow.innerHTML = dataset.ageBands.map(item => `
      <button type="button" class="selector-btn ${item.id === activeAge ? "active" : ""}" data-age="${item.id}">
        ${item.label}
      </button>
    `).join("");
  }

  function updateNeedButtons() {
    needRow.innerHTML = tool.needs.map(item => `
      <button type="button" class="selector-btn ${item.slug === activeNeed ? "active" : ""}" data-need="${item.slug}">
        ${item.title}
      </button>
    `).join("");
  }

  function updateContextButtons() {
    contextRow.innerHTML = tool.contexts.map(item => `
      <button type="button" class="selector-btn ${item.slug === activeContext ? "active" : ""}" data-context="${item.slug}">
        ${item.title}
      </button>
    `).join("");
  }

  function updateDurationButtons() {
    durationRow.innerHTML = ["5", "15", "30"].map(item => `
      <button type="button" class="selector-btn ${item === activeDuration ? "active" : ""}" data-duration="${item}">
        ${item} minutes
      </button>
    `).join("");
  }

  function renderOutput() {
    const need = tool.needs.find(item => item.slug === activeNeed) || tool.needs[0];
    const context = tool.contexts.find(item => item.slug === activeContext) || tool.contexts[0];
    const age = ageMap[activeAge] || dataset.ageBands[2];
    const plan = need.durations[activeDuration];
    output.innerHTML = `
      <article class="output-card">
        <div class="output-head">
          <div>
            <span class="badge">${need.title}</span>
            <h3 style="margin-top:10px;">${plan.title}</h3>
          </div>
          <div class="small muted">${age.label} · ${context.title}</div>
        </div>
        <p class="muted">${need.description} ${need.why}</p>
        <div class="script">${need.ageScripts[activeAge]}</div>
        <div class="output-grid">
          <div>
            <div class="section-label" style="font-size:.78rem;">Suggested flow</div>
            ${renderStepList(plan.steps)}
          </div>
          <div class="stack" style="gap:12px;">
            <div class="note"><strong>Context note:</strong> ${context.note}</div>
            <div class="note"><strong>Outdoor swap:</strong> ${need.outdoor}</div>
            <div class="note warn"><strong>Hard-day fallback:</strong> ${need.hardDay}</div>
          </div>
        </div>
        <div class="keyline">
          <div class="section-label" style="font-size:.78rem; margin-bottom:8px;">Go deeper in these unit pages</div>
          ${renderUnitLinks(need.units)}
        </div>
      </article>
    `;
  }

  ageRow.addEventListener("click", event => {
    const button = event.target.closest(".selector-btn");
    if (!button) return;
    activeAge = button.dataset.age;
    setStoredAge(activeAge);
    updateAgeButtons();
    renderOutput();
  });

  needRow.addEventListener("click", event => {
    const button = event.target.closest(".selector-btn");
    if (!button) return;
    activeNeed = button.dataset.need;
    updateNeedButtons();
    renderOutput();
  });

  contextRow.addEventListener("click", event => {
    const button = event.target.closest(".selector-btn");
    if (!button) return;
    activeContext = button.dataset.context;
    updateContextButtons();
    renderOutput();
  });

  durationRow.addEventListener("click", event => {
    const button = event.target.closest(".selector-btn");
    if (!button) return;
    activeDuration = button.dataset.duration;
    updateDurationButtons();
    renderOutput();
  });

  updateAgeButtons();
  updateNeedButtons();
  updateContextButtons();
  updateDurationButtons();
  renderOutput();
}

function renderTool() {
  const slug = getQueryParam("tool") || document.body.dataset.toolKey || dataset.tools[0].slug;
  const tool = toolMap[slug] || dataset.tools[0];
  fillSharedPageChrome(tool, "tool");
  switch (tool.slug) {
    case "body-weather":
      renderBodyWeatherTool(tool);
      break;
    case "choose-reset":
      renderChooseResetTool(tool);
      break;
    default:
      $("#tool-content").innerHTML = `<div class="empty">This tool has not been wired up yet.</div>`;
  }
}

(function init() {
  const view = document.body.dataset.view;
  if (view === "hub") renderHub();
  if (view === "page") renderPage();
  if (view === "tool") renderTool();
  attachCopyAndPrint();
})();
