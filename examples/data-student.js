/*
  EXAMPLE: a data / AI student.
  To use it: copy everything in this file into site/js/profile.js (replace what's there).
*/
window.PROFILE = {
  name: "Pratima Gurung",
  role: "BIT student exploring data and machine learning",
  location: "Pokhara, Nepal",
  tagline: "I turn messy data into answers people can use.",

  about: [
    "I'm a final-year BIT student who enjoys finding patterns in real data, from exam results to weather.",
    "I want to work on data projects that help local communities, and I'm learning cloud to share my results online."
  ],

  links: {
    github: "https://github.com/your-username",
    linkedin: "https://www.linkedin.com/in/your-username",
    email: "hello@example.com",
    feedback: ""
  },

  skills: [
    { group: "Data", items: ["Python", "Pandas", "SQL", "Matplotlib"] },
    { group: "Machine learning", items: ["scikit-learn", "Basic NLP"] },
    { group: "Cloud & tools", items: ["Jupyter", "AWS S3", "Git & GitHub"] }
  ],

  projects: [
    {
      title: "Monsoon Rainfall Explorer",
      description: "Charts of 10 years of rainfall in Pokhara, with a simple prediction for next month.",
      tags: ["Python", "Pandas"],
      link: "https://github.com/your-username/rainfall-explorer"
    },
    {
      title: "Nepali Sentiment Classifier",
      description: "Classifies short Nepali comments as positive or negative. 82% accuracy on my test set.",
      tags: ["NLP", "scikit-learn"],
      link: "https://github.com/your-username/nepali-sentiment"
    },
    {
      title: "Scholarship Tracker Dashboard",
      description: "A dashboard that lists open scholarships by deadline and field of study.",
      tags: ["SQL", "Dashboard"],
      link: "https://github.com/your-username/scholarship-tracker"
    }
  ],

  journey: [
    { when: "2023", what: "Learned Python and Pandas through a free online course." },
    { when: "2025", what: "Presented the rainfall project at a college tech fest." },
    { when: "2026", what: "Put my project portfolio online with S3 and CloudFront." }
  ]
};
