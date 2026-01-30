import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { EventDetails } from "@/components/event-details";
import { getEventById, events } from "@/lib/data";
import MathMountainBG from "@/components/math-mountain-bg";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return events.map((event) => ({
    id: event.id,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    return { title: "Event Not Found | CampusPulse" };
  }

  return {
    title: `${event.title} | CampusPulse`,
    description: event.description,
  };
}

export default async function EventPage({ params }: PageProps) {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) notFound();

  return (
    <>
      {/* 🔥 FIXED FULLSCREEN 3D BACKGROUND */}
      <div className="fixed inset-0 -z-20 pointer-events-none">
        <MathMountainBG />
      </div>

      {/* DARK OVERLAY */}
      <div className="fixed inset-0 bg-black/70 -z-10" />

      <div className="relative flex min-h-screen flex-col z-10">
        <Navbar />

        <main className="flex-1">
          <EventDetails event={event} />
        </main>

        <Footer />
      </div>
    </>
  );
}
