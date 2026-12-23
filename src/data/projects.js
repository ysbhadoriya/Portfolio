import { assets } from "../assets/assest";

export const projectsData = [
  {
    id: "fitzone",
    number: "01",
    slug: "/gym-management",
    title: "FitZone",
    subtitle: "Gym Management System",
    description:
      "A comprehensive gym management platform designed to simplify gym operations, including member management, membership tracking, trainer management, inquiries and financial operations.",
    contribution:
      "Architected the full-stack MERN application, designed role-based workflows for members, trainers, and admins, and built interactive financial and membership dashboards.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Member Management",
      "Membership Management",
      "Trainer Management",
      "Admin Dashboard",
      "Inquiry Management",
      "Financial Management",
    ],
    liveUrl: "https://fitzone-gym-4aps.vercel.app/",
    githubUrl: "https://github.com/trendzup-ref/Fitzone_gym",
    previewImage: assets.gympic1,
    gallery: [
      { src: assets.gympic1, label: "Home Overview" },
      { src: assets.gympic2, label: "Member Management" },
      { src: assets.gympic3, label: "Trainer Operations" },
      { src: assets.gympic4, label: "Financial Analytics" },
    ],
    isPlaceholder: false,
  },
  {
    id: "doctor-appointment",
    number: "02",
    slug: "/doc-appointment",
    title: "Doctor Appointment System",
    subtitle: "Healthcare Scheduling Platform",
    description:
      "A healthcare appointment management platform designed to simplify the process of discovering doctors, scheduling appointments and managing patient interactions.",
    contribution:
      "Built the end-to-end appointment booking engine, physician discovery filters, slot availability management, and dedicated patient and doctor panels.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Doctor Discovery & Filtering",
      "Appointment Scheduling",
      "Slot Availability Tracking",
      "Doctor Panel",
    ],
    liveUrl: "https://prescripto-ys.netlify.app/",
    githubUrl: "https://github.com/ysbhadoriya/DOCTORS-APPOINTMENT-CLONE",
    previewImage: assets.docpic1,
    gallery: [
      { src: assets.docpic1, label: "Landing Interface" },
      { src: assets.docpic2, label: "Doctor Directory" },
      { src: assets.docpic3, label: "Slot Booking Flow" },
      { src: assets.docpic4, label: "Doctor Dashboard" },
    ],
    isPlaceholder: false,
  },
  {
    id: "forever-mart",
    number: "03",
    slug: "/forever",
    title: "Forever Mart",
    subtitle: "Modern E-Commerce Platform",
    description:
      "A modern e-commerce application focused on delivering a smooth online shopping experience through product discovery, shopping cart management and order workflows.",
    contribution:
      "Developed the storefront UI, dynamic product filtering, persistent shopping cart state, checkout workflows, and backend order management APIs.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Product Discovery & Search",
      "Shopping Cart Management",
      "Order & Checkout Workflows",
      "Admin Product Control",
    ],
    liveUrl: "https://forevershopapp.netlify.app/",
    githubUrl: "https://github.com/ysbhadoriya/Forever-Mart-",
    previewImage: assets.forpic1,
    gallery: [
      { src: assets.forpic1, label: "Storefront Hero" },
      { src: assets.forpic2, label: "Product Detail" },
      { src: assets.forpic3, label: "Cart & Checkout" },
      { src: assets.forpic4, label: "Brand Story" },
    ],
    isPlaceholder: false,
  },
  {
    id: "spotify-clone",
    number: "04",
    slug: "/spotify",
    title: "Spotify Clone",
    subtitle: "Music Streaming Interface",
    description:
      "A music streaming interface inspired by Spotify, featuring an immersive music browsing experience and interactive playback interface.",
    contribution:
      "Crafted the responsive dark-mode audio player interface, track navigation controls, playlist browsing layout, and API-driven media state.",
    tech: ["React.js", "JavaScript", "CSS", "API Integration"],
    features: [
      "Interactive Playback Controls",
      "Immersive Music Browsing",
      "Playlist View",
      "Responsive Layout",
    ],
    liveUrl: "https://spotify-clone-ys.netlify.app/",
    githubUrl: "https://github.com/ysbhadoriya/SPOTIFY-",
    previewImage: assets.spopic1,
    gallery: [
      { src: assets.spopic1, label: "Home Dashboard" },
      { src: assets.spopic2, label: "Player View" },
      { src: assets.spopic3, label: "Playlist Manager" },
      { src: assets.spopic4, label: "Track Upload" },
    ],
    isPlaceholder: false,
  },
  {
    id: "github-finder",
    number: "05",
    slug: "/gitfinder",
    title: "GitHub Finder",
    subtitle: "Developer Profile Explorer",
    description:
      "A developer-focused application that allows users to search GitHub profiles and explore publicly available user information and repositories using the GitHub API.",
    contribution:
      "Integrated the GitHub REST API to fetch real-time developer profiles, repository metadata, follower metrics, and clean search results.",
    tech: ["React.js", "JavaScript", "GitHub API"],
    features: [
      "Real-time GitHub Search",
      "Profile Metadata & Stats",
      "Repository Explorer",
      "Responsive Card UI",
    ],
    liveUrl: "https://gituserfinder1ysbhadoriya.netlify.app/",
    githubUrl: "https://github.com/ysbhadoriya/GitHubUserFinder",
    previewImage: assets.gitpic1,
    gallery: [
      { src: assets.gitpic1, label: "Search Interface" },
      { src: assets.gitpic2, label: "Profile Analytics" },
    ],
    isPlaceholder: false,
  },
  {
    id: "gearswap", 
    number: "06",
    slug: "/gearswap",
    title: "GearSwap",
    subtitle: "Car Marketplace Platform",
    description:
      "A modern vehicle marketplace that connects buyers and sellers through a platform for exploring, listing and managing vehicles.",
    contribution:
      "Designed and engineered the multi-role vehicle marketplace with advanced car filtering, user and admin dashboards, favorites, and buyer-seller enquiry workflows.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Vehicle Listings",
      "Advanced Car Filtering",
      "User Dashboard",
      "Favorites",
      "Enquiry Management",
      "Admin Dashboard",
    ],
    // Keep missing links editable
    liveUrl: "https://gearswap-two.vercel.app/",
    githubUrl: "https://github.com/trendzup-ref/GearSwap",
    previewImage: assets.gearpic1,
    gallery: [
      { src: assets.gearpic1, label: "Home Dashboard" },
      { src: assets.gearpic2, label: "Buy Cars" },
      { src: assets.gearpic3, label: "About GearSwap" },
      { src: assets.gearpic4, label: "Admin Dashboard" },
    ],
    isPlaceholder: false,
    placeholderMeta: {
      badge: "Visual Composition Preview",
      modules: ["Vehicle Discovery", "Filter Engine", "Enquiry Hub", "Admin Console"],
    },
  },
];
