import { Leaf, Monitor, HardHat, Wrench, Zap, Factory } from "lucide-react"

export const courses = [
  {
    slug: "agriculture",
    title: "Agriculture",
    shortDescription: "Learn modern farming techniques, sustainable agriculture, and agribusiness management.",
    description:
      "Our Agriculture program prepares students for rewarding careers in the agricultural sector. From sustainable farming practices to modern agribusiness management, students gain comprehensive knowledge and hands-on experience in all aspects of agricultural production.",
    icon: Leaf,
    duration: "18 months",
    schedule: "Full-time | Part-time available",
    tuition: "$8,500",
    startDates: ["January 2026", "June 2026", "September 2026"],
    image: "/course-agriculture.jpg",
    outcomes: [
      "Farm Manager",
      "Agricultural Technician",
      "Crop Production Specialist",
      "Agribusiness Consultant",
      "Sustainable Agriculture Advisor",
    ],
    curriculum: [
      {
        semester: "Semester 1",
        modules: [
          "Introduction to Agriculture",
          "Soil Science Fundamentals",
          "Plant Biology & Crop Science",
          "Farm Safety & Equipment",
        ],
      },
      {
        semester: "Semester 2",
        modules: [
          "Sustainable Farming Practices",
          "Irrigation & Water Management",
          "Pest & Disease Management",
          "Agricultural Economics",
        ],
      },
      {
        semester: "Semester 3",
        modules: [
          "Livestock Management",
          "Agribusiness Management",
          "Post-Harvest Technology",
          "Industry Internship (8 weeks)",
        ],
      },
    ],
    features: [
      "Working farm facilities for practical training",
      "Greenhouse and hydroponics lab",
      "Industry partnerships with local farms",
      "Field trips to agricultural enterprises",
    ],
  },
  {
    slug: "technology",
    title: "Technology",
    shortDescription: "Master IT fundamentals, software development, networking, and cybersecurity essentials.",
    description:
      "The Technology program equips students with cutting-edge skills in information technology, preparing them for diverse careers in the digital economy. From software development to network administration, students learn industry-relevant technologies and best practices.",
    icon: Monitor,
    duration: "24 months",
    schedule: "Full-time | Evening classes available",
    tuition: "$12,000",
    startDates: ["January 2026", "April 2026", "September 2026"],
    image: "/course-technology.jpg",
    outcomes: [
      "Software Developer",
      "Network Administrator",
      "IT Support Specialist",
      "Cybersecurity Analyst",
      "Database Administrator",
    ],
    curriculum: [
      {
        semester: "Semester 1",
        modules: ["Computer Fundamentals", "Introduction to Programming", "Networking Basics", "Operating Systems"],
      },
      {
        semester: "Semester 2",
        modules: ["Web Development", "Database Management", "System Administration", "IT Security Fundamentals"],
      },
      {
        semester: "Semester 3",
        modules: ["Advanced Programming", "Cloud Computing", "Cybersecurity Practices", "Project Management"],
      },
      {
        semester: "Semester 4",
        modules: ["Software Engineering", "Network Security", "Capstone Project", "Industry Internship (12 weeks)"],
      },
    ],
    features: [
      "Modern computer labs with latest hardware",
      "Cisco networking equipment",
      "Cloud computing sandbox environments",
      "Industry certification preparation",
    ],
  },
  {
    slug: "construction",
    title: "Construction",
    shortDescription: "Gain expertise in building trades, construction management, and civil engineering basics.",
    description:
      "Our Construction program trains students in modern building techniques, safety standards, and project management. Graduates are prepared for careers in residential and commercial construction, equipped with both theoretical knowledge and practical skills.",
    icon: HardHat,
    duration: "18 months",
    schedule: "Full-time",
    tuition: "$9,500",
    startDates: ["February 2026", "August 2026"],
    image: "/course-construction.jpg",
    outcomes: ["Construction Supervisor", "Site Manager", "Building Inspector", "Estimator", "Project Coordinator"],
    curriculum: [
      {
        semester: "Semester 1",
        modules: ["Construction Fundamentals", "Blueprint Reading", "Building Materials", "Construction Safety (OSHA)"],
      },
      {
        semester: "Semester 2",
        modules: ["Carpentry & Framing", "Concrete & Masonry", "Plumbing Basics", "Electrical Basics"],
      },
      {
        semester: "Semester 3",
        modules: [
          "Construction Management",
          "Cost Estimation",
          "Green Building Practices",
          "Industry Internship (10 weeks)",
        ],
      },
    ],
    features: [
      "Full-scale construction workshop",
      "Partnership with local contractors",
      "Real building projects",
      "OSHA certification included",
    ],
  },
  {
    slug: "mechanic",
    title: "Automotive Mechanic",
    shortDescription: "Develop skills in automotive repair, diesel mechanics, and vehicle maintenance.",
    description:
      "The Automotive Mechanic program provides comprehensive training in vehicle diagnosis, repair, and maintenance. Students work with modern vehicles and diagnostic equipment, preparing for careers in automotive service centers and dealerships.",
    icon: Wrench,
    duration: "18 months",
    schedule: "Full-time | Weekend classes available",
    tuition: "$10,000",
    startDates: ["January 2026", "May 2026", "September 2026"],
    image: "/course-mechanic.jpg",
    outcomes: [
      "Automotive Technician",
      "Diesel Mechanic",
      "Service Advisor",
      "Fleet Maintenance Technician",
      "Shop Manager",
    ],
    curriculum: [
      {
        semester: "Semester 1",
        modules: ["Automotive Fundamentals", "Engine Systems", "Electrical Systems", "Shop Safety & Tools"],
      },
      {
        semester: "Semester 2",
        modules: ["Brake Systems", "Suspension & Steering", "Transmission Systems", "Diagnostics & Testing"],
      },
      {
        semester: "Semester 3",
        modules: [
          "Advanced Engine Repair",
          "Hybrid & Electric Vehicles",
          "Customer Service",
          "Industry Internship (8 weeks)",
        ],
      },
    ],
    features: [
      "Fully equipped automotive workshop",
      "Latest diagnostic equipment",
      "Training on hybrid/electric vehicles",
      "ASE certification preparation",
    ],
  },
  {
    slug: "electrical",
    title: "Electrical",
    shortDescription: "Train in electrical installation, maintenance, and industrial automation systems.",
    description:
      "The Electrical program trains students in residential, commercial, and industrial electrical systems. From basic wiring to advanced automation, graduates are prepared for high-demand careers in the electrical trade.",
    icon: Zap,
    duration: "18 months",
    schedule: "Full-time",
    tuition: "$9,000",
    startDates: ["March 2026", "September 2026"],
    image: "/course-electrical.jpg",
    outcomes: [
      "Electrician",
      "Industrial Electrician",
      "Electrical Inspector",
      "Automation Technician",
      "Maintenance Electrician",
    ],
    curriculum: [
      {
        semester: "Semester 1",
        modules: ["Electrical Theory", "NEC Code Fundamentals", "Residential Wiring", "Electrical Safety"],
      },
      {
        semester: "Semester 2",
        modules: ["Commercial Wiring", "Motor Controls", "Transformers & Distribution", "Troubleshooting"],
      },
      {
        semester: "Semester 3",
        modules: [
          "Industrial Wiring",
          "PLCs & Automation",
          "Renewable Energy Systems",
          "Industry Internship (8 weeks)",
        ],
      },
    ],
    features: [
      "Electrical training lab",
      "PLC programming stations",
      "Solar panel installation practice",
      "Apprenticeship partnerships",
    ],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    shortDescription: "Learn CNC machining, quality control, and modern manufacturing processes.",
    description:
      "Our Manufacturing program prepares students for careers in modern production facilities. Students learn precision machining, CNC operation, quality control, and lean manufacturing principles essential for today's manufacturing industry.",
    icon: Factory,
    duration: "18 months",
    schedule: "Full-time | Part-time available",
    tuition: "$9,500",
    startDates: ["January 2026", "August 2026"],
    image: "/course-manufacturing.jpg",
    outcomes: [
      "CNC Machinist",
      "Quality Control Inspector",
      "Manufacturing Technician",
      "Production Supervisor",
      "Process Technician",
    ],
    curriculum: [
      {
        semester: "Semester 1",
        modules: [
          "Manufacturing Fundamentals",
          "Blueprint Reading & GD&T",
          "Manual Machining",
          "Measurement & Inspection",
        ],
      },
      {
        semester: "Semester 2",
        modules: ["CNC Programming", "CNC Milling Operations", "CNC Turning Operations", "Quality Control Systems"],
      },
      {
        semester: "Semester 3",
        modules: ["Advanced CNC Operations", "Lean Manufacturing", "CAD/CAM Software", "Industry Internship (8 weeks)"],
      },
    ],
    features: ["CNC machining center", "CAD/CAM computer lab", "Metrology equipment", "Industry partnerships"],
  },
]

export function getCourseBySlug(slug: string) {
  return courses.find((course) => course.slug === slug)
}
