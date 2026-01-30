export type EventCategory = "Tech" | "Hackathon" | "Cultural" | "Sports";

export type EventStatus = "LIVE" | "TODAY" | "UPCOMING";

export interface Coordinator {
  name: string;
  role: string;
  phone: string;
  whatsapp?: string;
}

export interface ScheduleItem {
  time: string;
  title: string;
  description?: string;
}

export interface Event {
  id: string;
  title: string;
  category: EventCategory;
  status: EventStatus;
  date: string;
  time: string;
  venue: string;
  description: string;
  image?: string;
  rules?: string[];
  schedule?: ScheduleItem[];
  coordinators?: Coordinator[];
  registrationLink?: string;
  prizePool?: string;
  teamSize?: string;
}
