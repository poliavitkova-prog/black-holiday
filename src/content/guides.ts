// The guides: their text, and the links to them in the menus. Like the How it works page, they help
// people prepare but never recommend a festival: the answers stay in the quiz.

import type { IconName } from "@/components/Icon";

export interface GuideSection {
  title: string;
  body: string;
  points: string[];
  /** The Wikipedia page to read more on, if there is one. */
  wikipedia?: string;
}

export interface Guide {
  href: string;
  icon: IconName;
  /** The short name, for menus, cards and breadcrumbs. */
  label: string;
  /** The page's main title. */
  title: string;
  lead: string;
  /** For the card on /guides, search engines and link previews. */
  summary: string;
  sections: GuideSection[];
}

export const guidesHref = "/guides";

export const subgenres: Guide = {
  href: `${guidesHref}/subgenres`,
  icon: "music",
  label: "Metal subgenres",
  title: "Six kinds of loud.",
  lead: "The planner asks which subgenres get you moving. Not sure what to pick? Here's how each one sounds, and what it's like to stand in front of.",
  summary: "Black, death, doom, thrash, power and prog: how each one sounds and what the shows feel like.",
  sections: [
    {
      title: "Black metal",
      body: "Fast, cold and raw. Shrieked vocals and walls of buzzing guitar, often with a dark, wintry atmosphere.",
      points: [
        "At the show: corpse paint, candles and fog. More staring into the dark than jumping around.",
        "Start with: Mayhem, Emperor, Immortal.",
      ],
      wikipedia: "https://en.wikipedia.org/wiki/Black_metal",
    },
    {
      title: "Death metal",
      body: "Low, heavy and brutal. Deep growls, down-tuned riffs and drumming that sounds like it can't be human.",
      points: [
        "At the show: headbanging in unison and busy pits, usually with a very friendly crowd.",
        "Start with: Death, Morbid Angel, Cannibal Corpse.",
      ],
      wikipedia: "https://en.wikipedia.org/wiki/Death_metal",
    },
    {
      title: "Doom metal",
      body: "Slow, huge and mournful. Riffs that take their time and bass you feel in your ribs.",
      points: [
        "At the show: slow nodding, closed eyes and very little pushing. Easy on the knees.",
        "Start with: Candlemass, My Dying Bride, Electric Wizard.",
      ],
      wikipedia: "https://en.wikipedia.org/wiki/Doom_metal",
    },
    {
      title: "Thrash metal",
      body: "Fast, sharp and angry. Tight, galloping riffs, shouted choruses and plenty to shout about.",
      points: [
        "At the show: circle pits, from the first song to the last. Tie your shoelaces.",
        "Start with: Slayer, Kreator, Testament.",
      ],
      wikipedia: "https://en.wikipedia.org/wiki/Thrash_metal",
    },
    {
      title: "Power metal",
      body: "Melodic, fast and proud. Soaring vocals, big choruses, and more dragons than you'd expect.",
      points: [
        "At the show: singing along with your fist in the air, whether you know the words or not.",
        "Start with: Helloween, Blind Guardian, HammerFall.",
      ],
      wikipedia: "https://en.wikipedia.org/wiki/Power_metal",
    },
    {
      title: "Prog metal",
      body: "Long, clever and full of surprises. Odd rhythms, quiet passages and songs that go somewhere unexpected.",
      points: [
        "At the show: people watching the musicians' hands and trying to nod in time. It's harder than it looks.",
        "Start with: Opeth, Dream Theater, Meshuggah.",
      ],
      wikipedia: "https://en.wikipedia.org/wiki/Progressive_metal",
    },
  ],
};

export const firstFestival: Guide = {
  href: `${guidesHref}/first-festival`,
  icon: "tent",
  label: "Your first festival",
  title: "Your first metal festival.",
  lead: "Everyone was new once, and metal crowds are kinder than they look. Here's what to expect, from the gate to the last encore.",
  summary: "Tickets, camping, food, toilets and a typical day: what to expect when you've never been before.",
  sections: [
    {
      title: "Getting in",
      body: "At most festivals you swap your ticket for a wristband. It's your key for the whole event, so keep it on, also in the shower.",
      points: [
        "Have your ticket and ID ready before you reach the front of the queue.",
        "Bags are usually searched. Check the festival's list of what you can't bring.",
        "Queues are longest just before the first big band.",
      ],
    },
    {
      title: "Camping",
      body: "The campsite is half the festival. It's loud, friendly and rarely quiet before the small hours.",
      points: [
        "Arrive in daylight, and try putting up your tent at home first.",
        "Avoid the bottom of a slope and the main path to the toilets.",
        "Say hello to your neighbours. They'll keep an eye on your tent, and you on theirs.",
      ],
    },
    {
      title: "Food and money",
      body: "There's plenty to eat on site, but prices add up over a few days.",
      points: [
        "Many festivals are cashless. Find out how you'll pay before you go.",
        "Eat before you're hungry: the queues peak between the big bands.",
        "Bring snacks and breakfast for the campsite, if it's allowed.",
      ],
    },
    {
      title: "Toilets and showers",
      body: "Not the highlight, but you'll survive. Timing is everything.",
      points: [
        "Go early in the morning, or while a big band is playing.",
        "Carry your own toilet paper and hand gel.",
        "Wet wipes are a fine replacement for a two-hour shower queue. Put them in the bin, not the toilet.",
      ],
    },
    {
      title: "A typical day",
      body: "A slow morning, first bands around lunch, headliners after dark. You won't see everything, and that's fine.",
      points: [
        "Pick two or three bands you can't miss, and let the rest happen.",
        "Allow time to walk between stages. It takes longer in a crowd.",
        "Sit down now and then. Three days is a long time to stand.",
      ],
    },
    {
      title: "Fitting in",
      body: "There's no dress code and no test. A black T-shirt helps, but nobody's checking.",
      points: [
        "Wear shoes you've already walked in. New boots are a mistake you only make once.",
        "Ask people about their patches and band shirts. It's the easiest way to start talking.",
        "Going alone is normal, and you won't be alone for long.",
      ],
    },
  ],
};

export const pitAndSafety: Guide = {
  href: `${guidesHref}/pit-and-safety`,
  icon: "shield",
  label: "Pit and safety",
  title: "Look after yourself, and each other.",
  lead: "The pit has rules, even if nobody wrote them on a sign. Learn them, drink some water, and you'll be there for the last song.",
  summary: "Pit etiquette, crowd surfing, hearing, heat and looking after your crew.",
  sections: [
    {
      title: "In the pit",
      body: "It looks like chaos, but it runs on trust. The goal is to have fun together, not to hurt anyone.",
      points: [
        "Someone falls? Stop and pick them up, straight away. This is the first rule.",
        "Push, don't punch. Keep your elbows down, and leave spikes and bags out of it.",
        "Never pull anyone in. People at the edge may just want to watch.",
        "Hands to yourself. Groping is never part of the pit: tell security if you see it.",
      ],
    },
    {
      title: "Crowd surfing",
      body: "Some festivals don't allow it, so check the rules first. If you do go up, think of the people below.",
      points: [
        "Empty your pockets, and take off anything sharp.",
        "Keep your legs up and your boots away from people's heads.",
        "Let security lift you down, thank them, and walk back round.",
        "In the crowd? Look behind you now and then, and protect your head.",
      ],
    },
    {
      title: "When it gets too tight",
      body: "Dense crowds can become dangerous. Leave early, while moving is still easy.",
      points: [
        "Keep your arms up in front of your chest, so you have room to breathe.",
        "Stay on your feet and move with the crowd, not against it.",
        "When the pressure eases, work your way diagonally towards the edge.",
        "Can't breathe or can't get out? Shout and signal to security. They'd much rather lift you out.",
      ],
    },
    {
      title: "Your hearing",
      body: "Metal concerts are loud enough to damage your hearing for good, and it doesn't grow back.",
      points: [
        "Wear earplugs from the first band. Filtered ones keep the music clear.",
        "Stay away from the speakers, and give your ears breaks between bands.",
        "Ringing ears are a warning. If it hasn't gone after a day or two, see a doctor.",
      ],
    },
    {
      title: "Sun, rain and alcohol",
      body: "Most people who end up in the medical tent weren't in the pit. They forgot to drink water.",
      points: [
        "Drink water regularly, and more when it's hot or you're drinking alcohol.",
        "Use sunscreen and find shade. Change out of wet clothes before you get cold.",
        "Someone confused, fainting or very hot? Move them to the shade, cool them down and get the medics at once.",
      ],
    },
    {
      title: "Looking after your crew",
      body: "Phones die and signals drop. Agree on a plan while everyone is still together.",
      points: [
        "Choose a meeting point that isn't \"by the main stage\".",
        "Find the medical tent and the nearest exits on the first day.",
        "Don't leave a friend who's unwell. Get help: medics are there to help, not to judge.",
        "In an emergency, find staff or security. In Europe you can also call 112.",
      ],
    },
  ],
};

/** In the order you'd read them. */
export const guides: readonly Guide[] = [subgenres, firstFestival, pitAndSafety];
