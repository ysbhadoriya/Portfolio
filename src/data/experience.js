import { assets } from "../assets/assest";

export const experienceData = [
  {
    id: "trendzup-intern",
    role: "Full Stack Developer Intern",
    company: "Trendzup Media Creations",
    // Keep dates, employment type, and location easily editable
    startDate: "Nov 2026",
    endDate: "May 2026",
    employmentType: "Internship",
    location: "New Delhi",
    responsibilities: [
      "Website development and maintenance across client-facing web pages.",
      "Frontend implementation translating layouts into clean, functional interfaces.",
      "Responsive UI development ensuring consistent behavior across desktop and mobile viewports.",
      "Working with modern web technologies to build interactive user experiences.",
      "Debugging and improving existing website functionality and visual consistency.",
      "Collaborating on development tasks with the team to deliver updates on schedule.",
    ],
  },
];

export const educationData = [
  {
    id: "ignou-bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Indira Gandhi National Open University (IGNOU)",
    // Keep details editable
    graduationYear: "June 23 - June 26",
    academicDetails:
      "Undergraduate degree focused on computer applications, programming, and software fundamentals.",
    relevantCoursework: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Web Technologies",
      "Operating Systems & Computer Networks",
    ],
  },
];

export const certificationsData = [
  {
    id: "ignou-bca-cert",
    title: "Bachelor of Computer Applications (BCA)",
    issuer: "Indira Gandhi National Open University (IGNOU)",
    year: "Degree Certificate",
    image: assets.bcaImg,
  },
];
