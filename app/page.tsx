"use client";

import { useState, useMemo } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { SearchBar } from "@/components/search-bar";
import { CategoryFilter } from "@/components/category-filter";
import { EventsGrid } from "@/components/events-grid";
import Hero3DBG from "@/components/hero-3d";
import About3DCard from "@/components/about-3d-card";
import IntroScreen from "@/components/intro-screen";
import { events } from "@/lib/data";


export default function HomePage() {
  const [showIntro, setShowIntro] = useState(true); // 🔥 INTRO STATE
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        searchQuery === "" ||
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.venue.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || event.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <>
      {/* ================= INTRO SCREEN ================= */}
      {showIntro && <IntroScreen onFinish={() => setShowIntro(false)} />}

      {/* ================= MAIN SITE ================= */}
      {!showIntro && (
        <div className="flex min-h-screen flex-col">
          <Navbar />

          <main className="flex-1">
            {/* ================= HERO WITH 3D ================= */}
            <div className="relative min-h-screen overflow-hidden">
              {/* 3D background */}
              <div className="absolute inset-0 -z-20 opacity-70">
                <Hero3DBG />
              </div>

              {/* Dark overlay for readability */}
              <div className="absolute inset-0 bg-black/70 -z-10" />

              <HeroSection />
            </div>

            {/* ================= EVENTS ================= */}
            <section id="events" className="py-20">
              <div className="container mx-auto px-4">
                <div className="mb-10 space-y-2">
                  <h2 className="text-3xl font-bold tracking-tight">
                    Upcoming Events
                  </h2>
                  <p className="text-muted-foreground">
                    Discover and register for events happening on campus
                  </p>
                </div>

                <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <SearchBar value={searchQuery} onChange={setSearchQuery} />
                  <CategoryFilter
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                  />
                </div>

                <EventsGrid events={filteredEvents} />
              </div>
            </section>

            {/* ================= ABOUT (PURE 3D CARD) ================= */}
            <section
              id="about"
              className="relative py-32 overflow-hidden bg-background"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-3xl -z-10" />
              <About3DCard />
            </section>
          </main>

          <Footer />
        </div>
      )}
    </>
  );
}
