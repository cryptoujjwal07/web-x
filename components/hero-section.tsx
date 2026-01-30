"use client";

import { ArrowRight, Calendar, Users, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const scrollToEvents = () => {
    document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Live Events Happening Now
          </div>
          
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
            Discover Campus Events That
            <span className="text-primary"> Inspire</span>
          </h1>
          
          <p className="mb-8 text-lg text-muted-foreground md:text-xl text-pretty">
            Your gateway to hackathons, tech workshops, cultural festivals, and sports events. 
            Never miss an opportunity to learn, compete, and connect.
          </p>
          
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" onClick={scrollToEvents} className="gap-2">
              Explore Events
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              Submit Event
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
            <span className="text-3xl font-bold text-foreground">50+</span>
            <span className="text-sm text-muted-foreground">Events This Month</span>
          </div>
          <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
              <Users className="h-6 w-6 text-accent" />
            </div>
            <span className="text-3xl font-bold text-foreground">5,000+</span>
            <span className="text-sm text-muted-foreground">Active Participants</span>
          </div>
          <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-warning/20">
              <Trophy className="h-6 w-6 text-warning" />
            </div>
            <span className="text-3xl font-bold text-foreground">$15K+</span>
            <span className="text-sm text-muted-foreground">Prizes Awarded</span>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
      </div>
    </section>
  );
}
