import { GoHome } from "react-icons/go";
import { RiComputerLine } from "react-icons/ri";
import { CgProfile } from "react-icons/cg";
import Heading from "../components/about/Heading";
import { MdHeight } from "react-icons/md";

const roles = [
  "designer",
  "developer",
  "tech enthusiast",
  "Future Pirate King 👒",
];

const navLinks = [
  { name: "Home", href : '#home', logo: <GoHome /> },
  { name: "About" , href: "#about", logo: <CgProfile/>},
  { name: "Projects" , href: '#projects', logo: <RiComputerLine/> }
]


const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/dhanushchinthalapudi/",
  },
  {
    name: "GitHub",
    href: "https://github.com/Mr-Dhanush-git", 
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/Mrdhanush/",
  },
  {
    name: "Email",
    href: "mailto:dhanushchinthalapudi@gmail.com",
  },
];

const aboutCards = [
  {
    no: "1",
    heading : "Where engineering shaped my thinking",
    content: "My engineering journey began at Vignan's Institute of Information Technology, where I pursued Electronics and Communication Engineering.It introduced me to the fundamentals of electronics, communication systems, embedded technologies and hardware design. More importantly, it taught me to approach problems analytically and understand the relationship between theory and practical implementation.",
    highlights: []
  },

  {
    no: "2",
    heading : "Learning to think beyond the obvious.",
    content: "Somewhere along the way, I discovered that programming was more than writing code. It was about breaking complex problems into smaller pieces and finding efficient solutions. I started exploring Data Structures and Algorithms, gradually developing my understanding of problem-solving patterns and algorithmic thinking.Every problem became an opportunity to think differently.",
    highlights: ["500+ DSA problems solved 5+ Core problem-solving areas", " Arrays, Dynamic Programming and Graphs.", "   Trees, Backtracking and Sliding Window.", " Python as a primary problem-solving language."]
  },

  {
    no: "3",
    heading : "Turning ideas into experiences.",
    content: "My curiosity gradually moved from solving isolated problems to building complete applications. I started exploring frontend development, backend technologies and interactive web experiences. I became particularly interested in combining functionality with visual storytelling — creating applications that are not only useful but also enjoyable to interact with.",
    highlights : []
  },

  {
    no: "4",
    heading : "Building, experimenting, and learning.",
    content: "Learning became more meaningful when I started applying it to real-world projects.From experimenting with computer vision to developing web applications, every project challenged me to move beyond tutorials and understand how different technologies work together.These experiences helped me develop a practical approach to engineering.",
    highlights : []
  },

  {
    no: "5",
    heading : "Still learning. Still building.",
    content: "I believe growth comes from consistently challenging yourself.I'm continuing to strengthen my problem-solving abilities, explore software engineering concepts and build projects that push my technical and creative boundaries.There is still so much to learn, so much to experiment with and so much to build. This journey is far from finished.",
    highlights : ["Strengthening DSA and software engineering fundamentals.", "Building full-stack applications.", "Exploring 3D web experiences and animation.", "Continuously learning and improving"]
  },

 
]

export const aboutImages = [
  {
    id: 1,
    src: "/images/aboutimgs/reading.png",
    alt: "Reading",
    top: "2%",
    left: "20%",
    width: "600px",
    height: "600px",
    speed: -300,
  },
  {
    id: 2,
    src: "/images/aboutimgs/coffee.png",
    alt: "Drinking coffee",
    top: "16%",
    left: "45%",
    width: "600px",
    height: "700px",
    speed: 200,
  },
  {
    id: 3,
    src: "/images/aboutimgs/sitting.png",
    alt: "Sitting",
    top: "63%",
    left: "54%",
    width: "400px",
    height: "700px",
    speed: -300,
  },
  {
    id: 4,
    src: "/images/aboutimgs/ceo.png",
    alt: "Creative projects",
    top: "85%",
    left: "15%",
    width: "700px",
    height: "700px",
    speed: -300,
  },
];


export const techStack = [
  {
    id: 1,
    name: "Python",
    logo: "/images/techimages/Python.png",
    category: "Programming Language",
  },
  {
    id: 2,
    name: "Flask",
    logo: "/images/techimages/Flask.png",
    category: "Python Framework",
  },
  {
    id: 3,
    name: "Django",
    logo: "/images/techimages/Django.png",
    category: "Python Framework",
  },
  {
    id: 4,
    name: "FastAPI",
    logo: "/images/techimages/FastAPI.png",
    category: "Python Framework",
  },
  {
    id: 5,
    name: "React JS",
    logo: "/images/techimages/React.png",
    category: "JavaScript Library",
  },
  {
    id: 6,
    name: "Next.js",
    logo: "/images/techimages/Next.js.png",
    category: "React Framework",
  },
  {
    id: 7,
    name: "Tailwind CSS",
    logo: "/images/techimages/Tailwind CSS.png",
    category: "CSS Framework",
  },
  {
    id: 8,
    name: "MySQL",
    logo: "/images/techimages/MySQL.png",
    category: "Relational Database",
  },
  {
    id: 9,
    name: "Git",
    logo: "/images/techimages/Git.png",
    category: "Version Control",
  },
];


export const projects = [
  {
    id: 1,
    name: "Crafted Pour",
    description: "A short description of the project.",
    image: "/images/Proimages/mojito.png",
    link: "https://craftedpour-zeta.vercel.app/",
    github: "https://github.com/Mr-Dhanush-git/Mojo_Cocktails",
    tech: ["React.js", "Tailwind CSS"],
  },
  {
    id: 2,
    name: "sample pro 2",
    description: "Another project description.",
    image: "/images/Proimages/lenzcart.png",
    link: "https://craftedpour-zeta.vercel.app/",
    github: "https://github.com/Mr-Dhanush-git/Mojo_Cocktails",
    tech: ["FastAPI","nextjs"],
  },

  {
    id: 3,
    name: "Sample pro 2",
    description: "Another project description.",
    image: "/images/Proimages/tempo.png",
    link: "https://craftedpour-zeta.vercel.app/",
    github: "https://github.com/Mr-Dhanush-git/Mojo_Cocktails",
    tech: ["React.js", "Tailwind CSS"],
  },

  {
    id: 4,
    name: "Sample pro 4",
    description: "Coming soon.",
    // image: ,
    // link: ,
    // github: ,
    tech: ["React.js", "Tailwind CSS"],
  }

]



export { roles, navLinks, socialLinks, aboutCards , aboutImages ,techStack , projects };

