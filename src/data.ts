import { Service, StatCounter, Review, ProjectImage, FaqItem } from "./types";

export const SERVICES: Service[] = [
  {
    id: "mfg",
    title: "Roofing Materials Manufacturing",
    description: "Premium architectural shingles and engineered underlayments crafted with cutting-edge technology at our Northglenn facility.",
    iconName: "Hammer",
  },
  {
    id: "dist",
    title: "Product Distribution",
    description: "Seamless regional and national shipping networks designed to keep major suppliers and builders fully stocked.",
    iconName: "Truck",
  },
  {
    id: "comm",
    title: "Commercial Roofing Products",
    description: "High-strength, weather-resistant membranes, single-ply systems, and custom accessories built for large-scale operations.",
    iconName: "Building2",
  },
  {
    id: "res",
    title: "Residential Roofing Products",
    description: "Elegant, durable architectural shingles and protective barriers engineered to safeguard homes for decades.",
    iconName: "Home",
  },
  {
    id: "log",
    title: "Logistics Support",
    description: "On-time fleet dispatch, load coordination, and tracking support to guarantee material arrivals at job sites.",
    iconName: "Milestone",
  },
  {
    id: "cust",
    title: "Customer Assistance",
    description: "Dedicated expert consulting, deep technical spec guidelines, and reliable warranty services for every partner.",
    iconName: "PhoneCall",
  },
];

export const STATS: StatCounter[] = [
  {
    id: "exp",
    value: 25,
    suffix: "+",
    label: "Years Experience",
  },
  {
    id: "proj",
    value: 1000,
    suffix: "+",
    label: "Projects Served",
  },
  {
    id: "partners",
    value: 500,
    suffix: "+",
    label: "Business Partners",
  },
  {
    id: "sat",
    value: 98,
    suffix: "%",
    label: "Customer Satisfaction",
  },
];

export const REVIEWS: Review[] = [
  {
    id: "rev1",
    name: "John D.",
    company: "Apex Distribution",
    rating: 5,
    content: "Very fast unloading and friendly staff. Highly organized yard makes pick-ups extremely smooth.",
    date: "June 14, 2026",
  },
  {
    id: "rev2",
    name: "Sarah K.",
    company: "Peak Builders Group",
    rating: 5,
    content: "Atlas Roofing Corporation consistently delivers premium quality materials. Their architectural shingles are second to none in durability.",
    date: "May 28, 2026",
  },
  {
    id: "rev3",
    name: "Carlos M.",
    company: "Mile High Supply",
    rating: 5,
    content: "Fast and friendly service. Their product distribution and logistics support team answered all our technical spec questions within minutes.",
    date: "April 19, 2026",
  },
  {
    id: "rev4",
    name: "Robert T.",
    company: "Weston Contractors",
    rating: 5,
    content: "Loaded quickly and professional employees. Their Colorado facility is top-of-the-line, and deliveries are always on schedule.",
    date: "March 02, 2026",
  },
];

export const GALLERY_IMAGES: ProjectImage[] = [
  {
    id: "g1",
    title: "Precision Asphalt Shingle Extrusion",
    category: "manufacturing",
    description: "State-of-the-art manufacturing line crafting high-strength shingles at our Northglenn facility.",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "g2",
    title: "Alpine Vista Residential Installation",
    category: "residential",
    description: "Premium weather-shield architectural shingles installed on a mountain-facing property.",
    imageUrl: "https://images.unsplash.com/photo-1632759162444-129685622d1a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "g3",
    title: "Colorado Corporate Park Roofing",
    category: "commercial",
    description: "Engineered single-ply commercial roofing membrane providing superior thermal insulation.",
    imageUrl: "https://images.unsplash.com/photo-1505798577917-a65157d3320a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "g4",
    title: "Material Distribution & Logistics Hub",
    category: "logistics",
    description: "Bulk roofing palettes organized and prepped for freight dispatch in our delivery yard.",
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "g5",
    title: "Modern Architectural Slate-Gray Roof",
    category: "residential",
    description: "Clean aesthetic lines on a modern home using wind-resistant interlocking shingle tiles.",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "g6",
    title: "Industrial Manufacturing Expansion Project",
    category: "commercial",
    description: "Comprehensive multi-layered commercial structural roofing under extreme Colorado weather testing.",
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq1",
    question: "Where is your manufacturing facility located?",
    answer: "Our central corporate manufacturing headquarters and logistics hub is located at 11020 Leroy Dr, Northglenn, Colorado 80233, United States. We serve regional suppliers and construction distributors nationwide from this strategic Rocky Mountain facility.",
  },
  {
    id: "faq2",
    question: "What makes Atlas Roofing materials superior?",
    answer: "We engineer our materials specifically to resist extreme temperatures, heavy snowloads, wind uplift, and hail impacts. Our advanced asphalt formulas offer outstanding flexibility, high-tensile resistance, and UV-deflecting ceramic granules for beautiful architectural finishes.",
  },
  {
    id: "faq3",
    question: "How do you coordinate heavy freight deliveries?",
    answer: "We offer dedicated logistical dispatch support. When a distributor or large-scale contractor orders custom architectural or commercial roofing materials, our system tracks and coordinates trailers with professional operators to ensure seamless and safe site arrival.",
  },
  {
    id: "faq4",
    question: "Do you supply both residential and commercial builders?",
    answer: "Yes, we maintain separate, high-capacity production runs for residential roofing systems (such as high-grade dimensional shingles, starter strips, ridge caps, and underlayments) and commercial structures (including heavy-duty membranes, modified bitumen, and edge trim details).",
  },
  {
    id: "faq5",
    question: "How can I obtain a custom fabrication quote?",
    answer: "You can submit an inquiry through our Contact Form, send us a direct email, or call our Northglenn office. Our team will review your construction plans and provide material cost breakouts and freight timetables within 24 hours.",
  },
];
