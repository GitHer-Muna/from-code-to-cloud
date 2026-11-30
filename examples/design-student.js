/*
  EXAMPLE: a design student.
  To use it: copy everything in this file into site/js/profile.js (replace what's there).
*/
window.PROFILE = {
  name: "Sushmita Maharjan",
  role: "BA Multimedia student & UI designer",
  location: "Lalitpur, Nepal",
  tagline: "I design apps people can use on the first try.",

  about: [
    "I'm a second-year multimedia student who redesigns everyday apps to make them easier to use.",
    "I'm looking for a design internship where I can learn from a real product team."
  ],

  links: {
    github: "https://github.com/your-username",
    linkedin: "https://www.linkedin.com/in/your-username",
    email: "hello@example.com",
    feedback: ""
  },

  skills: [
    { group: "Design", items: ["Figma", "Wireframing", "Prototyping", "Color theory"] },
    { group: "Research", items: ["User interviews", "Usability tests", "Surveys"] },
    { group: "Basics of code", items: ["HTML", "CSS", "Git & GitHub"] }
  ],

  projects: [
    {
      title: "eSewa Send-Money Redesign",
      description: "A case study: five steps cut down to three, tested with 8 classmates.",
      tags: ["Figma", "Case study"],
      link: "https://example.com/case-study-1"
    },
    {
      title: "Campus Event Poster Kit",
      description: "Reusable poster templates for college clubs, used for three real events.",
      tags: ["Illustrator", "Branding"],
      link: "https://example.com/poster-kit"
    },
    {
      title: "Bus Stop Wayfinding",
      description: "Signage ideas for a Kathmandu bus stop, from site visit to mock-ups.",
      tags: ["UX research", "Sketching"],
      link: "https://example.com/wayfinding"
    }
  ],

  journey: [
    { when: "2024", what: "Started my multimedia degree and learned Figma." },
    { when: "2025", what: "Designed posters for my college tech club." },
    { when: "2026", what: "Published my first case study and this portfolio." }
  ]
};
