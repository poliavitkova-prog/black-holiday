// The text of the Privacy and Disclaimer pages. Keep it in step with what the site really does.

import { accessKey } from "./feedback";

export const privacy = [
  {
    title: "What the site collects",
    body: "Black Holiday has no accounts, no analytics, no ads and no cookies. Your quiz answers are never sent to a server: your plan and its PDF are made in your own browser.",
  },
  {
    title: "What is saved in your browser",
    body: "Nothing. Your answers and your plan are only on the open page, and they are gone when you close or reload it. Download the PDF if you want to keep your plan. Earlier versions of the site saved your last plan in this browser: that copy is deleted the next time you open the site.",
  },
  {
    title: "If you leave a message",
    body: accessKey
      ? "The message form is optional. It sends the type of message, your first name or alias, your message, your location if you add one, and whether a testimonial may be shown on the site. The form service Web3Forms receives the message and emails it to me. It also stores the message, together with your IP address, browser type, the time and the page you sent it from, for up to three years. Improvement feedback is never published. I only show a testimonial on the site if you ticked the box that allows it. To have yours removed, send another message through the form."
      : "The message form is a demo for now. What you type in it isn't sent or saved.",
  },
  {
    title: "Hosting",
    body: "The site is hosted by Vercel. Like any web host, it may process technical details such as your IP address in order to deliver and protect the site.",
  },
  {
    title: "Links to other sites",
    body: "Festival and project links open other websites, which have their own privacy rules. They may see that you came from Black Holiday, but not your answers or your plan.",
  },
];

export const disclaimer = [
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
