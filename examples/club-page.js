/*
  EXAMPLE: a student club or event page, using the same template.
  To use it: copy everything in this file into site/js/profile.js (replace what's there).
  "projects" becomes the list of events, "journey" becomes the club timeline.
*/
window.PROFILE = {
  name: "Campus Tech Club",
  role: "A student community for builders",
  location: "Kathmandu, Nepal",
  tagline: "Learn something, build something, share it. Every Friday.",

  about: [
    "We are students from different programs who meet every week to learn tech by building small projects together.",
    "Beginners are the majority here, and that's exactly the point. Come as you are."
  ],

  links: {
    github: "https://github.com/your-club",
    linkedin: "https://www.linkedin.com/company/your-club",
    email: "club@example.com",
    feedback: ""
  },

  skills: [
    { group: "We run", items: ["Weekly workshops", "Hack nights", "Guest talks"] },
    { group: "We teach", items: ["Web basics", "Git & GitHub", "Cloud basics"] },
    { group: "Join us", items: ["Open to all years", "No experience needed"] }
  ],

  projects: [
    {
      title: "Intro to Cloud: Hands-on",
      description: "Deploy your first website on AWS. Bring a laptop and curiosity.",
      tags: ["Workshop", "Zoom"],
      link: "https://example.com/register-cloud"
    },
    {
      title: "Hack Night",
      description: "Four hours, snacks, and a small project. Pair up and ship something.",
      tags: ["Hackathon", "On campus"],
      link: "https://example.com/register-hack-night"
    },
    {
      title: "Git for Group Projects",
      description: "Stop sending project.zip on Messenger. Learn branches and pull requests.",
      tags: ["Workshop", "Beginner"],
      link: "https://example.com/register-git"
    }
  ],

  journey: [
    { when: "Jan", what: "Club founded with 12 members." },
    { when: "Mar", what: "First hack night with 40 participants." },
    { when: "Jun", what: "Website launched on AWS." }
  ]
};
