// Education and training cards.
import { Award, GraduationCap, Rocket } from 'lucide-react'

export const education = [
  {
    icon: GraduationCap,
    kind: 'Degree',
    title: 'B.Tech – Artificial Intelligence and Data Science',
    place: 'Shadan College of Engineering and Technology, Hyderabad',
    meta: '2021 – 2025',
    badge: 'First Class with Distinction',
  },
  {
    icon: Award,
    kind: 'Technical Training',
    title: 'QSpiders Hyderabad',
    place: 'Campus-selected technical training program',
    topics: ['SQL', 'HTML', 'CSS', 'JavaScript', 'Python'],
  },
  {
    icon: Rocket,
    kind: 'Self-Learning',
    title: 'MERN Stack Development',
    place: 'Sheriyans Coding School (YouTube)',
    topics: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
  },
]
