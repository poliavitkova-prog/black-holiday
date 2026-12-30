// The text of the Privacy and Disclaimer pages. Keep it in step with what the site really does.

import type { TextSection } from "@/components/TextPage";
import { accessKey } from "./feedback";

/** Only true while the message form really sends messages. */
const messageSections: TextSection[] = accessKey
  ? [
      {
        title: "If you leave a message",
        body: [
          "The message form is optional. It sends the type of message, your first name or alias, your message, your location if you add one, and whether a testimonial may be shown on the site. Please keep other personal details out of your message, such as full names, addresses, phone numbers or health information, whether they're yours or someone else's.",
          "I'm Polya, I run Black Holiday, and I'm responsible for what happens to your message. I use improvement feedback only to make the site better, which is my legitimate interest, and I never publish it. I show a testimonial only if you ticked the box that allows it, so that is based on your consent. Everyone who visits the site can then see it.",
        ],
      },
      {
        title: "Web3Forms, the form service",
        body: [
          "Messages go through Web3Forms, a service run by Web3Creative in India. It handles them on my behalf: it emails them to me and stores a copy. With each message it may also store your IP address, browser type, the time and the page you sent it from, to deliver messages and stop spam. It may share your IP address with the spam filters CleanTalk and Akismet.",
          "This means your message may be processed outside the country you live in, including outside Europe. Web3Forms says it protects those transfers with safeguards such as the EU's Standard Contractual Clauses.",
        ],
        links: [
          { label: "Web3Forms privacy policy", href: "https://web3forms.com/privacy" },
          { label: "Web3Forms data processing agreement", href: "https://web3forms.com/dpa" },
        ],
      },
      {
        title: "How long messages are kept",
        body: "Web3Forms deletes its copy automatically after about three years, or sooner if I delete it. I delete the email when I no longer need it. A testimonial stays on the site until you ask me to remove it. The site's code is public on GitHub, so an older version that includes the testimonial can remain in its history.",
      },
      {
        title: "Your choices and rights",
        body: [
          "You can ask to see, correct or delete your message, object to how I use it, or take back your permission to show a testimonial at any time. Use the message form, and say which name or alias you used and roughly when you wrote. Add an email address to your message if you want a reply.",
          "If you live in the EU, the EEA or the UK, you can also complain to your data protection authority.",
        ],
      },
    ]
  : [
      {
        title: "If you leave a message",
        body: "The message form is a demo for now. What you type in it isn't sent or saved.",
      },
    ];

export const privacy: TextSection[] = [
  {
    title: "What the site collects",
    body: "Black Holiday has no accounts, no analytics, no ads and no cookies. Your quiz answers are never sent to a server: your plan and its PDF are made in your own browser.",
  },
  {
    title: "What is saved in your browser",
    body: "Only your choice of light or dark mode, and only if you use the sun and moon button. It is the single word \"light\" or \"dark\", it stays in your browser, and clearing this site's data in your browser removes it. Your answers and your plan are only on the open page, and they are gone when you close or reload it. Download the PDF if you want to keep your plan. Earlier versions of the site saved your last plan in this browser: that copy is deleted the next time you open the site.",
  },
  ...messageSections,
  {
    title: "Hosting",
    body: "The site is hosted by Vercel. Like any web host, it may process technical details such as your IP address in order to deliver and protect the site.",
  },
  {
    title: "Links to other sites",
    body: "Festival and project links open other websites, which have their own privacy rules. They may see that you came from Black Holiday, but not your answers or your plan.",
  },
];

export const disclaimer: TextSection[] = [
  {
    title: "No live search",
    body: "Black Holiday doesn't search the web or check live dates, line-ups, prices or ticket availability. Its suggestions come from a hand-picked list of festivals and the months they usually happen, so a festival may have moved, sold out or been cancelled, and others may be missing.",
  },
  {
    title: "Estimates, not promises",
    body: "Festival dates, prices and travel costs are estimates, and they can change. Always check the festival's official website before you book.",
  },
  {
    title: "You do the booking",
    body: "Black Holiday helps you plan. It doesn't sell or book tickets, travel or places to stay.",
  },
  {
    title: "Other websites",
    body: "Festival links go to websites that Black Holiday doesn't run, so their content can change without notice.",
  },
];
