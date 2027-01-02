export const projects = [
  {
    id: 'fashion-store',
    number: '01',
    title: 'Fashion Store Cambodia',
    description: 'A fashion storefront project deployed on Vercel.',
    image: `${import.meta.env.BASE_URL}images/imagestore.png`,
    alt: 'Fashion Store Cambodia website preview',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    liveUrl: 'https://fashion-store-nine-zeta.vercel.app/',
  },
  {
    id: 'coming-soon-one',
    number: '02',
    title: 'Project Coming Soon',
    description: 'New project in progress.',
    image: `${import.meta.env.BASE_URL}images/project-2.png`,
    alt: 'Placeholder preview for an upcoming project',
    tags: ['HTML', 'CSS', 'JavaScript'],
    status: 'Coming Soon',
  },
  {
    id: 'coming-soon-two',
    number: '03',
    title: 'Project Coming Soon',
    description: 'New project in progress.',
    image: `${import.meta.env.BASE_URL}images/project-3.png`,
    alt: 'Placeholder preview for another upcoming project',
    tags: ['React', 'API', 'Vite'],
    status: 'Coming Soon',
  },
]
export default projects
