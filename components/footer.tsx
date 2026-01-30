import Link from "next/link";
import { Zap, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Zap className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">CampusPulse</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your one-stop platform for all college events, hackathons, and activities. Stay connected, stay informed.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#events" className="text-muted-foreground transition-colors hover:text-foreground">
                  All Events
                </Link>
              </li>
              <li>
                <Link href="/#about" className="text-muted-foreground transition-colors hover:text-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="text-muted-foreground transition-colors hover:text-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="text-muted-foreground">Tech Events</span>
              </li>
              <li>
                <span className="text-muted-foreground">Hackathons</span>
              </li>
              <li>
                <span className="text-muted-foreground">Cultural Programs</span>
              </li>
              <li>
                <span className="text-muted-foreground">Sports Activities</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>123 University Ave, Campus City</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0" />
                <a href="mailto:events@campuspulse.edu" className="transition-colors hover:text-foreground">
                  events@campuspulse.edu
                </a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 shrink-0" />
                <a href="tel:+15550100" className="transition-colors hover:text-foreground">
                  +1 (555) 010-0100
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} CampusPulse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
