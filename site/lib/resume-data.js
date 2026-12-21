// Structured résumé data for the on-screen CV and the About Me window.
// Email and LinkedIn are NOT stored here: apps read them from ctx.site settings
// (contactEmail, linkedin) so the admin panel stays the single source for contact details.

export const resume = {
  name: 'Muhammad Mamoon',
  nickname: 'Moon',
  tagline: 'Data Scientist & Visual Communicator',
  location: 'Lahore, Punjab, Pakistan',

  summary:
    "I'm Mamoon, a Data Science student who likes making numbers make sense to people. I enjoy digging into data, " +
    'but what I care about most is what comes after: explaining what it means and why it matters, so that someone ' +
    "outside the field can follow it too. I'm early in my journey, and I'm building projects that pair careful " +
    'analysis with clear, thoughtful visuals.',

  // the numbers a reader should leave with (a strip under the summary)
  stats: [],

  experience: [],
  ventures: [],
  projects: [],

  // older roles, one line each
  earlier: [],

  education: [],

  skills: [],

  // kept for older callers
  tools: [],
  languages: [],
  interests: [],

  // cards and tags for the About Me window (it needs these two to exist)
  highlights: [],
  chips: [],
};

export default resume;