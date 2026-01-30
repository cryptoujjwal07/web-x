import type { Event } from "./types";

export const events: Event[] = [
  {
    id: "hackathon-2026",
    title: "CodeStorm Hackathon 2026",
    category: "Hackathon",
    status: "LIVE",
    date: "Jan 30-31, 2026",
    time: "9:00 AM - 9:00 PM",
    venue: "Main Auditorium, Block A",
    description:
      "Join us for 48 hours of non-stop coding, innovation, and creativity! CodeStorm is our flagship hackathon bringing together the brightest minds to solve real-world problems. Build, learn, and compete for amazing prizes while networking with industry experts.",
    prizePool: "$5,000",
    teamSize: "2-4 members",
    rules: [
      "Teams must consist of 2-4 members",
      "All team members must be currently enrolled students",
      "Projects must be built from scratch during the hackathon",
      "Use of open-source libraries and APIs is allowed",
      "Submissions must include source code and a demo video",
      "Judges' decisions are final",
    ],
    schedule: [
      {
        time: "9:00 AM",
        title: "Registration & Check-in",
        description: "Get your badges and swag",
      },
      {
        time: "10:00 AM",
        title: "Opening Ceremony",
        description: "Keynote speech and problem statements reveal",
      },
      {
        time: "11:00 AM",
        title: "Hacking Begins",
        description: "Start building your projects",
      },
      {
        time: "1:00 PM",
        title: "Lunch Break",
        description: "Networking lunch with sponsors",
      },
      {
        time: "6:00 PM",
        title: "Mentor Sessions",
        description: "One-on-one mentoring with industry experts",
      },
      {
        time: "9:00 PM Day 2",
        title: "Submissions Due",
        description: "Final project submissions",
      },
    ],
    coordinators: [
      {
        name: "Alex Johnson",
        role: "Lead Coordinator",
        phone: "+1 555-0101",
        whatsapp: "+1 555-0101",
      },
      {
        name: "Sarah Chen",
        role: "Technical Lead",
        phone: "+1 555-0102",
        whatsapp: "+1 555-0102",
      },
    ],
  },
  {
    id: "ai-workshop",
    title: "AI & Machine Learning Workshop",
    category: "Tech",
    status: "TODAY",
    date: "Jan 30, 2026",
    time: "2:00 PM - 5:00 PM",
    venue: "Computer Lab 201, IT Building",
    description:
      "Dive deep into the world of Artificial Intelligence and Machine Learning. This hands-on workshop covers neural networks, deep learning frameworks, and practical applications. Perfect for beginners and intermediate learners looking to enhance their AI skills.",
    rules: [
      "Bring your own laptop",
      "Python knowledge is recommended",
      "Pre-install required software before the workshop",
      "Limited to 50 participants",
    ],
    schedule: [
      {
        time: "2:00 PM",
        title: "Introduction to AI/ML",
        description: "Overview of concepts",
      },
      {
        time: "3:00 PM",
        title: "Hands-on Session",
        description: "Building your first neural network",
      },
      {
        time: "4:30 PM",
        title: "Q&A Session",
        description: "Interactive discussion",
      },
    ],
    coordinators: [
      {
        name: "Dr. Emily Watson",
        role: "Workshop Lead",
        phone: "+1 555-0201",
      },
    ],
  },
  {
    id: "cultural-fest",
    title: "SpringFest Cultural Night",
    category: "Cultural",
    status: "UPCOMING",
    date: "Feb 14, 2026",
    time: "6:00 PM - 10:00 PM",
    venue: "Open Air Theatre",
    description:
      "Experience the magic of our annual cultural extravaganza! SpringFest brings together music, dance, drama, and art in a spectacular celebration of talent and creativity. Join us for performances by students and guest artists.",
    prizePool: "$2,000",
    rules: [
      "All participants must register before Feb 10",
      "Solo and group performances allowed",
      "Time limit: 5 minutes for solo, 10 minutes for groups",
      "Props and costumes must be arranged by participants",
    ],
    schedule: [
      {
        time: "6:00 PM",
        title: "Gates Open",
        description: "Audience seating begins",
      },
      {
        time: "6:30 PM",
        title: "Dance Performances",
        description: "Classical and contemporary dance",
      },
      {
        time: "7:30 PM",
        title: "Music Performances",
        description: "Band performances and solo acts",
      },
      {
        time: "9:00 PM",
        title: "Prize Distribution",
        description: "Awards ceremony",
      },
    ],
    coordinators: [
      {
        name: "Maya Patel",
        role: "Cultural Secretary",
        phone: "+1 555-0301",
        whatsapp: "+1 555-0301",
      },
    ],
  },
  {
    id: "basketball-tournament",
    title: "Inter-College Basketball Championship",
    category: "Sports",
    status: "UPCOMING",
    date: "Feb 20-22, 2026",
    time: "8:00 AM - 6:00 PM",
    venue: "Indoor Sports Complex",
    description:
      "The most anticipated sports event of the year! Top college teams compete for the championship title in this three-day basketball tournament. Witness intense matches, incredible athleticism, and school spirit at its finest.",
    prizePool: "$3,000",
    teamSize: "12 players + 2 substitutes",
    rules: [
      "Teams must register by Feb 15",
      "Each team must have a minimum of 10 players",
      "Standard FIBA rules apply",
      "Team uniforms are mandatory",
      "ID cards required for all players",
    ],
    schedule: [
      {
        time: "Day 1",
        title: "Preliminary Rounds",
        description: "Group stage matches",
      },
      {
        time: "Day 2",
        title: "Quarter & Semi Finals",
        description: "Knockout rounds",
      },
      { time: "Day 3", title: "Finals", description: "Championship match" },
    ],
    coordinators: [
      {
        name: "Coach Mike Davis",
        role: "Sports Director",
        phone: "+1 555-0401",
      },
      {
        name: "Jake Wilson",
        role: "Tournament Coordinator",
        phone: "+1 555-0402",
        whatsapp: "+1 555-0402",
      },
    ],
  },
  {
    id: "web-dev-bootcamp",
    title: "Full Stack Web Development Bootcamp",
    category: "Tech",
    status: "UPCOMING",
    date: "Feb 5-7, 2026",
    time: "10:00 AM - 4:00 PM",
    venue: "Innovation Hub, Block C",
    description:
      "A comprehensive 3-day bootcamp covering modern web development from frontend to backend. Learn React, Node.js, databases, and deployment strategies from industry professionals. Certificate provided upon completion.",
    rules: [
      "Basic programming knowledge required",
      "Bring your own laptop",
      "Attendance mandatory for all three days",
      "Complete all assignments to receive certificate",
    ],
    schedule: [
      {
        time: "Day 1",
        title: "Frontend Fundamentals",
        description: "HTML, CSS, JavaScript, React",
      },
      {
        time: "Day 2",
        title: "Backend Development",
        description: "Node.js, Express, APIs",
      },
      {
        time: "Day 3",
        title: "Database & Deployment",
        description: "MongoDB, Vercel, Final Project",
      },
    ],
    coordinators: [
      {
        name: "Tech Club",
        role: "Organizing Committee",
        phone: "+1 555-0501",
      },
    ],
  },
  {
    id: "drama-competition",
    title: "TheatreFest - Drama Competition",
    category: "Cultural",
    status: "UPCOMING",
    date: "Feb 28, 2026",
    time: "5:00 PM - 9:00 PM",
    venue: "Performing Arts Center",
    description:
      "Showcase your acting prowess at TheatreFest! This annual drama competition invites student groups to perform original or adapted plays. Themes range from social issues to comedy, offering a platform for creative expression.",
    prizePool: "$1,500",
    teamSize: "5-15 members",
    rules: [
      "Performance time: 15-20 minutes",
      "Original and adapted plays both accepted",
      "Props and set must fit the stage dimensions provided",
      "Script submission required before the event",
    ],
    coordinators: [
      {
        name: "Drama Society",
        role: "Event Organizers",
        phone: "+1 555-0601",
        whatsapp: "+1 555-0601",
      },
    ],
  },
];

export function getEventById(id: string): Event | undefined {
  return events.find((event) => event.id === id);
}

export function getEventsByCategory(category: string): Event[] {
  if (category === "All") return events;
  return events.filter((event) => event.category === category);
}

export function searchEvents(query: string): Event[] {
  const lowerQuery = query.toLowerCase();
  return events.filter(
    (event) =>
      event.title.toLowerCase().includes(lowerQuery) ||
      event.description.toLowerCase().includes(lowerQuery) ||
      event.venue.toLowerCase().includes(lowerQuery)
  );
}
