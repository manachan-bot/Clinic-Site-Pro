import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, Stethoscope } from "lucide-react";
import { Button } from "./Button";
import { useUIStore } from "@/store/uiStore";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useUIStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "nav-glass py-2" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group z-50 relative">
            <div className="bg-primary text-white p-2.5 rounded-2xl group-hover:bg-secondary transition-all duration-500 shadow-lg shadow-primary/20 group-hover:shadow-secondary/20 group-hover:rotate-6">
              <Stethoscope className="w-6 h-6" />
            </div>
            <span className={cn(
              "text-2xl font-heading font-bold tracking-tight transition-colors duration-300",
              isScrolled ? "text-slate-900 dark:text-white" : "text-slate-900 dark:text-white" 
            )}>
              MediCare<span className="text-primary group-hover:text-secondary transition-colors duration-300">Plus</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-[15px] font-semibold transition-all duration-300 hover:text-primary relative py-1",
                  location === link.href ? "text-primary" : "text-slate-600 dark:text-slate-400"
                )}
              >
                {link.label}
                {location === link.href && (
                  <motion.div
                    layoutId="underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
            <div className="flex items-center gap-4 ml-6 pl-6 border-l border-slate-200 dark:border-slate-800">
              <ThemeToggle />
              <Link href="/contact">
                <Button className="btn-primary-gradient rounded-full px-7 font-bold">Book Appointment</Button>
              </Link>
            </div>
          </nav>

          {/* Mobile Toggle Group */}
          <div className="flex items-center gap-2 md:hidden z-50 relative">
            <ThemeToggle />
            <button
              className="p-2 text-slate-800 dark:text-slate-200"
              onClick={toggleMobileMenu}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white dark:bg-slate-900 z-40 pt-24 px-6 md:hidden flex flex-col items-center gap-8"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className={cn(
                  "text-2xl font-heading font-bold",
                  location === link.href ? "text-primary" : "text-slate-600 dark:text-slate-300"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={closeMobileMenu} className="w-full">
              <Button size="lg" className="w-full mt-4">Book Appointment</Button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
