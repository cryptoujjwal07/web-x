"use client";

import Link from "next/link";
import { Calendar, Clock, MapPin } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Event, EventStatus, EventCategory } from "@/lib/types";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const statusStyles: Record<EventStatus, string> = {
  LIVE: "bg-destructive text-destructive-foreground animate-pulse",
  TODAY: "bg-warning text-warning-foreground",
  UPCOMING: "bg-success text-success-foreground",
};

const categoryStyles: Record<EventCategory, string> = {
  Tech: "bg-primary/10 text-primary border-primary/20",
  Hackathon: "bg-accent/10 text-accent border-accent/20",
  Cultural: "bg-chart-4/20 text-chart-4 border-chart-4/20",
  Sports: "bg-destructive/10 text-destructive border-destructive/20",
};

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <motion.div
      whileHover={{
        rotateX: 12,
        rotateY: -12,
        scale: 1.06,
      }}
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 18,
      }}
      style={{
        transformStyle: "preserve-3d",
        perspective: "1200px",
      }}
      className="h-full"
    >
      <Card className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl">
        
        <CardHeader
          className="space-y-3 pb-3"
          style={{ transform: "translateZ(30px)" }}
        >
          <div className="flex items-start justify-between gap-2">
            <Badge
              variant="outline"
              className={cn(
                "text-xs font-medium backdrop-blur-md",
                categoryStyles[event.category]
              )}
            >
              {event.category}
            </Badge>
            <Badge
              className={cn(
                "text-xs font-semibold",
                statusStyles[event.status]
              )}
            >
              {event.status}
            </Badge>
          </div>

          <h3 className="line-clamp-2 text-lg font-semibold leading-tight text-card-foreground transition-colors group-hover:text-primary">
            {event.title}
          </h3>
        </CardHeader>

        <CardContent
          className="flex-1 space-y-3 pb-4"
          style={{ transform: "translateZ(20px)" }}
        >
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" />
              <span className="line-clamp-1">{event.venue}</span>
            </div>
          </div>
        </CardContent>

        <CardFooter
          className="flex gap-2 pt-0"
          style={{ transform: "translateZ(25px)" }}
        >
          <Button variant="outline" className="flex-1 bg-transparent" asChild>
            <Link href={`/event/${event.id}`}>View Details</Link>
          </Button>
          <Button className="flex-1" asChild>
            <Link href={`/event/${event.id}#register`}>Register Now</Link>
          </Button>
        </CardFooter>

      </Card>
    </motion.div>
  );
}
