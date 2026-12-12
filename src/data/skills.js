// All skills shown in the Technical Skills section.
//
// icon     – a Simple Icons logo (si...) or a Lucide icon when no logo exists
// project  – true if the skill is used in Velvet Space Connect
// note     – optional honest label, e.g. 'Beginner'
//
// To add a skill: copy a line, change the name/icon, and set project: true only
// if you really used it in the project.

import {
  siAnthropic, siAxios, siCloudinary, siBrevo, siCss, siExpress, siGit, siGithub,
  siGooglegemini, siHtml5, siJavascript, siJsonwebtokens, siMongodb, siMongoose,
  siNodedotjs, siPostman, siPython, siReact, siReacthookform, siReactrouter, siRedux,
  siRender, siTailwindcss, siVercel, siVite, siZod,
} from 'simple-icons'
import {
  Bot, Cloud, Code, Cookie, Database, FlaskConical, Gauge, KeyRound, Layout, Network,
  Rocket, Server, ShieldCheck, SquareCode, TriangleAlert, Workflow, Wrench, ListChecks,
  Terminal,
} from 'lucide-react'

// The MERN stack + JavaScript, shown as large tiles at the top of the section.
export const coreStack = [
  { letter: 'M', name: 'MongoDB', role: 'Database', icon: siMongodb },
  { letter: 'E', name: 'Express.js', role: 'Backend framework', icon: siExpress },
  { letter: 'R', name: 'React.js', role: 'Frontend library', icon: siReact },
  { letter: 'N', name: 'Node.js', role: 'Runtime', icon: siNodedotjs },
  { letter: 'JS', name: 'JavaScript', role: 'Primary language', icon: siJavascript },
]

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: Layout,
    skills: [
      { name: 'HTML5', icon: siHtml5, project: true },
      { name: 'CSS3', icon: siCss, project: true },
      { name: 'JavaScript (ES6+)', icon: siJavascript, project: true },
      { name: 'React.js', icon: siReact, project: true },
      { name: 'Vite', icon: siVite, project: true },
      { name: 'React Router', icon: siReactrouter, project: true },
      { name: 'Tailwind CSS', icon: siTailwindcss, project: true },
      { name: 'Context API', icon: Workflow, project: true },
      { name: 'useReducer', icon: siReact, project: true },
      { name: 'React Hook Form', icon: siReacthookform, project: true },
      { name: 'Axios', icon: siAxios, project: true },
      { name: 'Redux', icon: siRedux, note: 'Beginner' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: Server,
    skills: [
      { name: 'Node.js', icon: siNodedotjs, project: true },
      { name: 'Express.js', icon: siExpress, project: true },
      { name: 'RESTful APIs', icon: Network, project: true },
      { name: 'Mongoose', icon: siMongoose, project: true },
      { name: 'Zod', icon: siZod, project: true },
      { name: 'JWT Authentication', icon: siJsonwebtokens, project: true },
      { name: 'HTTP-only Cookies', icon: Cookie, project: true },
      { name: 'bcrypt / bcryptjs', icon: KeyRound, project: true },
      { name: 'Helmet', icon: ShieldCheck, project: true },
      { name: 'Rate Limiting', icon: Gauge, project: true },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: Database,
    skills: [
      { name: 'MongoDB', icon: siMongodb, project: true },
      { name: 'MongoDB Atlas', icon: siMongodb, project: true },
      { name: 'SQL', icon: Database },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & AI Services',
    icon: Cloud,
    skills: [
      { name: 'Cloudinary', icon: siCloudinary, project: true },
      { name: 'Brevo', icon: siBrevo, project: true },
      { name: 'Google Gemini API', icon: siGooglegemini, project: true },
      { name: 'OpenAI API', icon: Bot },
      { name: 'Anthropic Claude API', icon: siAnthropic },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    icon: Code,
    skills: [
      { name: 'JavaScript', icon: siJavascript, note: 'Primary', project: true },
      { name: 'Python', icon: siPython, note: 'Basic to Intermediate' },
      { name: 'SQL', icon: Database },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: Wrench,
    skills: [
      { name: 'Visual Studio Code', icon: SquareCode },
      { name: 'Git', icon: siGit, project: true },
      { name: 'GitHub', icon: siGithub, project: true },
      { name: 'Postman', icon: siPostman },
      { name: 'MongoDB Atlas', icon: siMongodb, project: true },
    ],
  },
  {
    id: 'testing',
    title: 'Testing & Quality',
    icon: FlaskConical,
    skills: [
      { name: 'Node.js Built-in Test Runner', icon: Terminal, project: true },
      { name: 'Role-Based API Authorization Testing', icon: ShieldCheck, project: true },
      { name: 'API Validation', icon: ListChecks, project: true },
      { name: 'Error Handling', icon: TriangleAlert, project: true },
      { name: 'Input Validation with Zod', icon: siZod, project: true },
    ],
  },
  {
    id: 'deployment',
    title: 'Deployment',
    icon: Rocket,
    skills: [
      { name: 'Vercel', icon: siVercel, project: true },
      { name: 'Render', icon: siRender, project: true },
    ],
  },
]
