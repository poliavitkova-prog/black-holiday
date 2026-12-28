// All copy for the About page lives here, so wording can change without touching layout code.

export const name = "Polya";

export const bio =
  "I'm Polya. I listen to metal, I love going to festivals, and I like solving real-life problems. Most festival sites I found were commercial, so I started making the one I was missing. Black Holiday is also how I'm developing myself: I learn by building.";

/** Shown as a numbered story, oldest first. */
export const background = [
  {
    title: "It started with the music",
    body: "Metal is what I listen to, and festivals are where I like to be.",
  },
  {
    title: "Something was missing",
    body: "Most festival sites are there to sell you something. I wanted one that simply helps you plan the trip.",
  },
  {
    title: "So I started making it",
    body: "Black Holiday was my idea, and I built it with AI. It's a step towards what I want to do next.",
  },
];

export const projects = [
  {
    title: "Black Holiday",
    body: "A metal festival trip planner. Answer a few questions, get festivals that fit, and download the whole plan as a PDF.",
    link: { href: "/plan", label: "Try the planner" },
  },
  {
    title: "Oslo Metal",
    body: "A guide to Oslo for metalheads: venues, metal pubs, what to see by day and when to visit.",
    link: { href: "https://oslo-riffs-and-roads.lovable.app", label: "Visit Oslo Metal" },
  },
  {
    title: "MetalLineUp",
    body: "A calendar of concerts and festivals where friends can see who's going. For now, it's by invitation only.",
    link: { href: "https://lineup-kappa-six.vercel.app", label: "Visit MetalLineUp" },
  },
];
