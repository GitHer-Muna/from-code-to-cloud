/*
  EDIT THIS FILE FIRST.
  Everything you see on the portfolio comes from the object below.
  Change the text, save, refresh the browser. No build step needed.
  Not sure what to write? Look at the files in the "examples" folder.
*/
window.PROFILE = {
  name: "Muna Bhattarai",
  role: "BSc CSIT student & aspiring cloud developer",
  location: "Kathmandu, Nepal",
  tagline: "I build small, useful things and put them on the internet.",

  about: [
    "I'm a third-year computer science student who likes turning ideas into working projects over a weekend.",
    "Lately I've been learning cloud: how a site goes from my laptop to a link anyone can open. I write about what I learn and share it with my college community."
  ],

  links: {
    github: "https://github.com/GitHer-Muna",
    linkedin: "https://www.linkedin.com/in/munashree/",
    email: "",             // optional. Add your email and an "Email" button appears.
    // Optional. Paste a Google Form link here and a "Give feedback" button appears.
    // Great for testing: ask friends "what is confusing?" Leave "" to hide the button.
    feedback: ""
  },

  skills: [
    { group: "Languages", items: ["Python", "JavaScript", "Java", "SQL"] },
    { group: "Web", items: ["HTML", "CSS", "React basics", "REST APIs"] },
    { group: "Cloud & tools", items: ["AWS S3", "CloudFront", "Git & GitHub", "Linux"] }
  ],

  // Each project can have a "link". Use the project's own repo if you have one.
  // No repo yet? Link your GitHub profile instead (or leave "" to hide the button).
  projects: [
    {
      title: "From Code to Cloud",
      description: "This portfolio, with a step-by-step guide to put it online using Amazon S3 and CloudFront.",
      tags: ["HTML", "CSS", "AWS"],
      link: "https://github.com/GitHer-Muna/from-code-to-cloud"
    },
    {
      title: "Campus Notes Hub",
      description: "A place for classmates to share lecture notes by subject and semester, with search and tags.",
      tags: ["React", "Firebase"],
      link: "https://github.com/GitHer-Muna"
    },
    {
      title: "Bus Route Finder",
      description: "Type where you are and where you're going, get the micro and bus routes in Kathmandu valley.",
      tags: ["Python", "Flask"],
      link: "https://github.com/GitHer-Muna"
    },
    {
      title: "Study Streak",
      description: "A tiny habit tracker that counts how many days in a row you studied. Gentle reminders, no guilt.",
      tags: ["JavaScript", "LocalStorage"],
      link: "https://github.com/GitHer-Muna"
    }
  ],

  journey: [
    { when: "2023", what: "Started BSc CSIT and wrote my first Python script." },
    { when: "2024", what: "Joined a student tech community and built my first full website." },
    { when: "2025", what: "Won a college hackathon with Bus Route Finder." },
    { when: "2026", what: "Deployed my first site on AWS with S3 and CloudFront." }
  ]
};
