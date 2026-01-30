"use client";

import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Trophy,
  Phone,
  MessageCircle,
  ChevronLeft,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Event, EventStatus, EventCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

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

interface EventDetailsProps {
  event: Event;
}

export function EventDetails({ event }: EventDetailsProps) {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Events
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Badge
              variant="outline"
              className={cn("text-sm font-medium", categoryStyles[event.category])}
            >
              {event.category}
            </Badge>
            <Badge className={cn("text-sm font-semibold", statusStyles[event.status])}>
              {event.status}
            </Badge>
          </div>

          <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
            {event.title}
          </h1>

          {/* Quick Info */}
          <div className="flex flex-wrap gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              <span>{event.venue}</span>
            </div>
            {event.teamSize && (
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span>{event.teamSize}</span>
              </div>
            )}
            {event.prizePool && (
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                <span>Prize Pool: {event.prizePool}</span>
              </div>
            )}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>About This Event</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {event.description}
                </p>
              </CardContent>
            </Card>

            {/* Schedule */}
            {event.schedule && event.schedule.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Event Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative space-y-0">
                    {event.schedule.map((item, index) => (
                      <div key={index} className="relative flex gap-4 pb-6 last:pb-0">
                        {/* Timeline line */}
                        {index !== event.schedule!.length - 1 && (
                          <div className="absolute left-[7px] top-4 h-full w-0.5 bg-border" />
                        )}
                        
                        {/* Timeline dot */}
                        <div className="relative z-10 mt-1 h-4 w-4 shrink-0 rounded-full border-2 border-primary bg-background" />
                        
                        {/* Content */}
                        <div className="flex-1 pb-2">
                          <div className="mb-1 text-sm font-medium text-primary">
                            {item.time}
                          </div>
                          <div className="font-semibold text-foreground">
                            {item.title}
                          </div>
                          {item.description && (
                            <div className="mt-1 text-sm text-muted-foreground">
                              {item.description}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Rules */}
            {event.rules && event.rules.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Rules & Guidelines</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {event.rules.map((rule, index) => (
                      <li key={index} className="flex gap-3">
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
                        <span className="text-muted-foreground">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Venue */}
            <Card>
              <CardHeader>
                <CardTitle>Venue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">{event.venue}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Please arrive 15 minutes before the scheduled time for registration.
                    </p>
                  </div>
                </div>
                {/* Map Placeholder */}
                <div className="mt-4 aspect-video w-full overflow-hidden rounded-lg border border-border bg-muted">
                  <div className="flex h-full items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <MapPin className="mx-auto h-12 w-12 opacity-50" />
                      <p className="mt-2 text-sm">Map view coming soon</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Register Card */}
            <Card id="register" className="sticky top-24">
              <CardHeader>
                <CardTitle>Register Now</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {event.prizePool && (
                  <div className="rounded-lg bg-primary/5 p-4 text-center">
                    <p className="text-sm text-muted-foreground">Prize Pool</p>
                    <p className="text-2xl font-bold text-primary">{event.prizePool}</p>
                  </div>
                )}
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium text-foreground">{event.date}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time</span>
                    <span className="font-medium text-foreground">{event.time}</span>
                  </div>
                  {event.teamSize && (
                    <>
                      <Separator />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Team Size</span>
                        <span className="font-medium text-foreground">{event.teamSize}</span>
                      </div>
                    </>
                  )}
                </div>

                <Button className="w-full" size="lg">
                  Register Now
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  Free registration • Limited spots available
                </p>
              </CardContent>
            </Card>

            {/* Coordinators */}
            {event.coordinators && event.coordinators.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Event Coordinators</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {event.coordinators.map((coordinator, index) => (
                    <div key={index} className="space-y-2">
                      <div>
                        <p className="font-medium text-foreground">{coordinator.name}</p>
                        <p className="text-sm text-muted-foreground">{coordinator.role}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1 gap-2 bg-transparent" asChild>
                          <a href={`tel:${coordinator.phone}`}>
                            <Phone className="h-4 w-4" />
                            Call
                          </a>
                        </Button>
                        {coordinator.whatsapp && (
                          <Button variant="outline" size="sm" className="flex-1 gap-2 bg-transparent" asChild>
                            <a
                              href={`https://wa.me/${coordinator.whatsapp.replace(/\D/g, "")}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <MessageCircle className="h-4 w-4" />
                              WhatsApp
                            </a>
                          </Button>
                        )}
                      </div>
                      {index !== event.coordinators!.length - 1 && (
                        <Separator className="mt-4" />
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
