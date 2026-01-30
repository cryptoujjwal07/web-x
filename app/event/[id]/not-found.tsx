import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { CalendarX } from "lucide-react";

export default function EventNotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="text-center">
          <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-muted">
            <CalendarX className="h-10 w-10 text-muted-foreground" />
          </div>
          <h1 className="mb-2 text-3xl font-bold text-foreground">Event Not Found</h1>
          <p className="mb-6 text-muted-foreground">
            {"The event you're looking for doesn't exist or has been removed."}
          </p>
          <Button asChild>
            <Link href="/">Browse All Events</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
