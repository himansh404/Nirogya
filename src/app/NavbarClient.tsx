"use client";
import React, { useState } from "react";
import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";
import { Activity, Dumbbell, HomeIcon, LayoutDashboard, UserIcon, UtensilsCrossed, ZapIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar, {
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
} from "@/components/Navbar";

const navLinks = [
  
  {
    name: (
      <>
        <Activity size={16} className="inline mr-1" />
        Generate
      </>
    ),
    link: "/generate-program",
  },
  {
    name: (
      <>
        <Dumbbell size={16} className="inline mr-1" />
        Exercises
      </>
    ),
    link: "/exercises",
  },
  {
    name: (
      <>
        <UserIcon size={16} className="inline mr-1" />
        Profile
      </>
    ),
    link: "/profile",
  },
  {
  name: (
    <>
      <LayoutDashboard size={16} className="inline mr-1" />
      Dashboard
    </>
  ),
  link: "/dashboard",
},
{
    name: (
      <>
        <UtensilsCrossed size={16} className="inline mr-1" />
        Recipes
      </>
    ),
    link: "/recipes",
  },
];

export default function NavbarClient() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isSignedIn } = useUser();

  return (
    <Navbar>
      <NavBody>
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2">
          <div className="p-1 bg-primary/10 rounded">
            <ZapIcon className="w-4 h-4 text-primary" />
          </div>
          <span className="text-xl font-bold font-mono">
            Nirog<span className="text-primary">Gya</span>.ai
          </span>
        </Link>
        {/* NAVIGATION */}
        <nav className="flex items-center gap-5">
          {isSignedIn ? (
            <>
              {navLinks.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.link}
                  className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <Button
                asChild
                variant="outline"
                className="ml-2 border-primary/50 text-primary hover:text-white hover:bg-primary/10"
              >
                <Link href="/generate-program">Get Started</Link>
              </Button>
              <UserButton />
            </>
          ) : (
            <>
              <SignInButton>
                <Button
                  variant="outline"
                  className="border-primary/50 text-primary hover:text-white hover:bg-primary/10"
                >
                  Sign In
                </Button>
              </SignInButton>
              <SignUpButton>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Sign Up
                </Button>
              </SignUpButton>
            </>
          )}
        </nav>
      </NavBody>
      {/* MOBILE NAV */}
      <MobileNav>
        <MobileNavHeader>
          <Link href="/" className="flex items-center gap-2">
            <div className="p-1 bg-primary/10 rounded">
              <ZapIcon className="w-4 h-4 text-primary" />
            </div>
            <span className="text-xl font-bold font-mono">
              Nirog<span className="text-primary">Gya</span>.ai
            </span>
          </Link>
          <MobileNavToggle isOpen={mobileOpen} onClick={() => setMobileOpen((v) => !v)} />
        </MobileNavHeader>
        <MobileNavMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)}>
          {isSignedIn ? (
            <>
              {navLinks.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.link}
                  className="flex items-center gap-2 text-lg font-medium text-black dark:text-white py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Button
                asChild
                variant="outline"
                className="mt-4 w-full border-primary/50 text-primary hover:text-white hover:bg-primary/10"
              >
                <Link href="/generate-program">Get Started</Link>
              </Button>
              <div className="mt-4">
                <UserButton />
              </div>
            </>
          ) : (
            <>
              <SignInButton>
                <Button
                  variant="outline"
                  className="w-full border-primary/50 text-primary hover:text-white hover:bg-primary/10 mb-2"
                >
                  Sign In
                </Button>
              </SignInButton>
              <SignUpButton>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Sign Up
                </Button>
              </SignUpButton>
            </>
          )}
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}