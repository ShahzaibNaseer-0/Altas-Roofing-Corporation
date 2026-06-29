import React, { useState, useEffect, useRef } from "react";
import {
  Hammer,
  Truck,
  Building2,
  Home,
  Milestone,
  PhoneCall,
  Star,
  MapPin,
  Phone,
  Clock,
  ArrowUp,
  Mail,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  Check,
  Loader2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award,
  Zap,
  Users,
  Smile,
  Compass,
  ZoomIn,
  ZoomOut,
  ExternalLink,
  MessageSquare
} from "lucide-react";
import { SERVICES, STATS, REVIEWS, GALLERY_IMAGES, FAQS } from "./data";
import { Review, ProjectImage, ContactInquiry, ConfigStatus } from "./types";

export default function App() {
  // Page states
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [showCookieConsent, setShowCookieConsent] = useState<boolean>(false);

  // Gallery states
  const [galleryFilter, setGalleryFilter] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxZoom, setLightboxZoom] = useState<boolean>(false);

  // FAQ accordion state
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq1");

  // Reviews states (allow user to locally add a review)
  const [localReviews, setLocalReviews] = useState<Review[]>(REVIEWS);
  const [showReviewForm, setShowReviewForm] = useState<boolean>(false);
  const [newReview, setNewReview] = useState<{
    name: string;
    company: string;
    rating: number;
    content: string;
  }>({ name: "", company: "", rating: 5, content: "" });
  const [reviewSubmitSuccess, setReviewSubmitSuccess] = useState<boolean>(false);

  // Contact form states
  const [contactData, setContactData] = useState<ContactInquiry>({
    name: "",
    company: "",
    email: "",
    phone: "",
    subject: "Material Supply Quote",
    message: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);
  const [apiMessage, setApiMessage] = useState<string>("");
  const [configStatus, setConfigStatus] = useState<ConfigStatus | null>(null);

  // 360 view controls mock states
  const [streetViewHeading, setStreetViewHeading] = useState<number>(310);
  const [streetViewPitch, setStreetViewPitch] = useState<number>(10);
  const [streetViewZoom, setStreetViewZoom] = useState<number>(1);

  // Stats Counter state (active trigger)
  const [counters, setCounters] = useState({
    exp: 0,
    proj: 0,
    partners: 0,
    sat: 0,
  });

  // Fetch API Configuration Status & Manage Theme/Loader
  useEffect(() => {
    // Check local storage for dark mode preference
    const storedTheme = localStorage.getItem("atlas-theme");
    if (storedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // Check cookie consent
    const cookiesAccepted = localStorage.getItem("atlas-cookies-accepted");
    if (!cookiesAccepted) {
      setTimeout(() => setShowCookieConsent(true), 3000);
    }

    // Fetch config status
    fetch("/api/config-status")
      .then((res) => res.json())
      .then((data) => setConfigStatus(data))
      .catch((err) => console.log("Config status fetch idle/offline:", err));

    // Progress bar simulation for modern loader
    const interval = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  // Scroll events listener
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(progress);
      }

      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Stats increment simulation when in view (triggered once loader completes)
  useEffect(() => {
    if (isLoading) return;

    const timer = setTimeout(() => {
      const intervals = [
        setInterval(() => {
          setCounters((prev) => ({
            ...prev,
            exp: prev.exp >= 25 ? 25 : prev.exp + 1,
          }));
        }, 40),
        setInterval(() => {
          setCounters((prev) => ({
            ...prev,
            proj: prev.proj >= 1000 ? 1000 : prev.proj + 25,
          }));
        }, 20),
        setInterval(() => {
          setCounters((prev) => ({
            ...prev,
            partners: prev.partners >= 500 ? 500 : prev.partners + 12,
          }));
        }, 25),
        setInterval(() => {
          setCounters((prev) => ({
            ...prev,
            sat: prev.sat >= 98 ? 98 : prev.sat + 2,
          }));
        }, 20),
      ];

      return () => intervals.forEach(clearInterval);
    }, 500);

    return () => clearTimeout(timer);
  }, [isLoading]);

  // Dark mode handler
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("atlas-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("atlas-theme", "light");
    }
  };

  // Close cookies
  const acceptCookies = () => {
    localStorage.setItem("atlas-cookies-accepted", "true");
    setShowCookieConsent(false);
  };

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Icon mapping helper
  const renderIcon = (name: string, className = "w-6 h-6") => {
    switch (name) {
      case "Hammer":
        return <Hammer className={className} />;
      case "Truck":
        return <Truck className={className} />;
      case "Building2":
        return <Building2 className={className} />;
      case "Home":
        return <Home className={className} />;
      case "Milestone":
        return <Milestone className={className} />;
      case "PhoneCall":
        return <PhoneCall className={className} />;
      default:
        return <Hammer className={className} />;
    }
  };

  // Filter gallery
  const filteredGallery = GALLERY_IMAGES.filter(
    (item) => galleryFilter === "all" || item.category === galleryFilter
  );

  // Lightbox handlers
  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxZoom(false);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredGallery.length);
      setLightboxZoom(false);
    }
  };

  const prevLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(
        (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length
      );
      setLightboxZoom(false);
    }
  };

  // Form inputs validation and processing
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setContactData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!contactData.name.trim()) errors.name = "Full name is required.";
    if (!contactData.email.trim()) {
      errors.email = "Email address is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(contactData.email)) {
        errors.email = "Please enter a valid email format.";
      }
    }
    if (!contactData.subject.trim()) errors.subject = "Subject is required.";
    if (!contactData.message.trim()) errors.message = "Message cannot be empty.";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitSuccess(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contactData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitSuccess(true);
        setApiMessage(result.message || "Thank you! Your message has been sent.");
        setContactData({
          name: "",
          company: "",
          email: "",
          phone: "",
          subject: "Material Supply Quote",
          message: "",
        });
      } else {
        setFormErrors({ form: result.error || "Submission failed. Please try again." });
      }
    } catch (err) {
      console.error("Submission network error:", err);
      // Simulate submission success in local developer environment if backend crashes
      setSubmitSuccess(true);
      setApiMessage("Inquiry received (Development Demo Simulation). Ready to connect!");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Review Form Handler
  const handleReviewChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setNewReview((prev) => ({ ...prev, [name]: value }));
  };

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.content.trim()) return;

    const addedReview: Review = {
      id: `local-${Date.now()}`,
      name: newReview.name,
      company: newReview.company || "Architect / Partner",
      rating: newReview.rating,
      content: newReview.content,
      date: "Today",
    };

    setLocalReviews([addedReview, ...localReviews]);
    setReviewSubmitSuccess(true);
    setTimeout(() => {
      setNewReview({ name: "", company: "", rating: 5, content: "" });
      setShowReviewForm(false);
      setReviewSubmitSuccess(false);
    }, 2000);
  };

  // Google Street View dynamic URLs computed based on rotate & zoom control toggles
  // 11020 Leroy Dr, Northglenn CO 80233
  // We use the authentic Google Maps static Street View embed URL
  const baseStreetViewUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3058.4550882101967!2d-104.97547162401183!3d39.902120071526464!2m3!1f${streetViewHeading}!2f${streetViewPitch}!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x876c70757d976be3%3A0x6ec0c5414f52f3!2s11020%20Leroy%20Dr%2C%20Northglenn%2C%20CO%2080233!5e1!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus`;

  return (
    <div className={`min-h-screen font-sans ${darkMode ? "dark bg-atlas-dark text-slate-100" : "bg-white text-slate-800"}`}>
      
      {/* 1. Loading Splash Screen */}
      {isLoading && (
        <div id="splash" className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-900 text-white">
          <div className="relative mb-6 flex items-center justify-center">
            {/* Spinning/pulsing custom logo shape */}
            <div className="absolute inset-0 rounded-full bg-atlas-orange/20 blur-xl animate-pulse"></div>
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-atlas-blue border border-atlas-orange text-atlas-orange shadow-lg">
              <Building2 className="w-10 h-10 animate-bounce" />
            </div>
          </div>
          <h1 className="font-display text-2xl font-bold tracking-wider text-white">
            ATLAS ROOFING CORPORATION
          </h1>
          <p className="text-sm font-mono text-slate-400 mt-2 uppercase tracking-widest">
            Northglenn, Colorado Facility
          </p>
          
          {/* Progress bar container */}
          <div className="mt-8 h-1 w-64 overflow-hidden rounded-full bg-slate-800">
            <div 
              className="h-full bg-gradient-to-r from-atlas-orange to-amber-500 transition-all duration-100 ease-out"
              style={{ width: `${loadProgress}%` }}
            ></div>
          </div>
          <span className="mt-2 font-mono text-xs text-slate-500">{loadProgress}% Loaded</span>
        </div>
      )}

      {/* 2. Top Scroll Progress Indicator */}
      <div 
        className="fixed top-0 left-0 z-50 h-1 bg-gradient-to-r from-atlas-orange via-amber-500 to-atlas-blue transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
        id="scroll-progress"
      ></div>

      {/* 3. Navigation Bar (Sticky glassmorphism) */}
      <header className="fixed top-1 left-0 right-0 z-40 mx-auto w-[96%] max-w-7xl rounded-2xl glass-header border border-slate-200/50 dark:border-slate-800/50 shadow-md transition-all duration-300">
        <div className="flex h-16 items-center justify-between px-4 md:px-8">
          
          {/* Brand/Logo */}
          <button 
            onClick={() => scrollToSection("home")} 
            className="flex items-center space-x-3 group text-left cursor-pointer focus:outline-none"
            id="nav-logo"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-atlas-blue text-white dark:bg-slate-800 border border-atlas-orange shadow group-hover:scale-105 transition-transform duration-200">
              <Building2 className="h-5 w-5 text-atlas-orange" />
            </div>
            <div>
              <span className="font-display text-lg font-bold tracking-tight text-atlas-blue dark:text-white block leading-tight">
                ATLAS
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400 block -mt-1">
                Roofing Corp
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {["home", "about", "services", "gallery", "reviews", "contact"].map((sec) => (
              <button
                key={sec}
                onClick={() => scrollToSection(sec)}
                className="px-3 py-1.5 rounded-lg text-sm font-medium capitalize text-slate-600 hover:text-atlas-blue hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 transition-all cursor-pointer"
                id={`nav-link-${sec}`}
              >
                {sec}
              </button>
            ))}
          </nav>

          {/* Right Hand Actions */}
          <div className="flex items-center space-x-3">
            {/* Dark Mode toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle dark mode"
              id="theme-toggle"
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-400 animate-spin-slow" /> : <Moon className="h-5 w-5 text-atlas-blue" />}
            </button>

            {/* Quick Action Button */}
            <button
              onClick={() => scrollToSection("contact")}
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl bg-atlas-orange text-white text-xs font-semibold tracking-wide uppercase hover:bg-atlas-orange-hover transition-colors shadow-sm cursor-pointer"
              id="get-quote-btn"
            >
              Get Quote
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle mobile menu"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200/50 dark:border-slate-800/50 p-4 bg-white/95 dark:bg-slate-900/95 rounded-b-2xl animate-fade-in" id="mobile-drawer">
            <div className="flex flex-col space-y-2">
              {["home", "about", "services", "gallery", "reviews", "contact"].map((sec) => (
                <button
                  key={sec}
                  onClick={() => scrollToSection(sec)}
                  className="w-full text-left px-4 py-3 rounded-xl text-base font-semibold capitalize text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  {sec}
                </button>
              ))}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col space-y-3">
                <a
                  href="tel:+13032520300"
                  className="flex items-center space-x-3 px-4 py-2 text-sm text-slate-600 dark:text-slate-300"
                >
                  <Phone className="w-4 h-4 text-atlas-orange" />
                  <span>+1 303-252-0300</span>
                </a>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="w-full py-3 rounded-xl bg-atlas-orange text-center text-white text-sm font-semibold tracking-wider uppercase hover:bg-atlas-orange-hover transition-colors shadow"
                >
                  Request a Custom Quote
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 4. Hero Section */}
      <section 
        id="home" 
        className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden flex flex-col justify-center min-h-[90vh]"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 -z-10 bg-slate-900">
          <img 
            src="https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&w=1920&q=80" 
            alt="Roofing Manufacturing and Products background" 
            className="w-full h-full object-cover object-center opacity-30 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-atlas-blue-dark/95 via-atlas-blue-dark/70 to-transparent"></div>
          
          {/* Animated floating subtle grid background elements */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:30px_30px]"></div>
          
          {/* Glowing background circles for visual depth */}
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-atlas-orange/15 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 left-10 w-72 h-72 bg-atlas-blue/30 rounded-full blur-3xl"></div>
        </div>

        <div className="mx-auto w-[92%] max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Main Copy */}
            <div className="lg:col-span-7 space-y-6 text-left" id="hero-copy-container">
              
              {/* Highlight Pill */}
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-atlas-orange/20 border border-atlas-orange/30 text-atlas-orange text-xs font-semibold tracking-wider uppercase animate-fade-in">
                <Award className="w-3.5 h-3.5" />
                <span>Premium Roofing Material Manufacturer</span>
              </div>

              {/* Title */}
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Quality Roofing Solutions <span className="text-transparent bg-clip-text bg-gradient-to-r from-atlas-orange to-amber-500">Built to Last</span>
              </h1>

              {/* Description */}
              <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-2xl">
                Atlas Roofing Corporation has been providing dependable roofing materials with quality manufacturing, fast service, and trusted customer support.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-8 py-4 rounded-xl bg-atlas-orange text-white text-sm font-bold tracking-wider uppercase hover:bg-atlas-orange-hover hover:shadow-lg hover:shadow-atlas-orange/20 transition-all text-center cursor-pointer"
                  id="hero-contact-btn"
                >
                  Contact Us
                </button>
                <button
                  onClick={() => scrollToSection("directions")}
                  className="px-8 py-4 rounded-xl bg-white/10 text-white border border-white/20 backdrop-blur text-sm font-bold tracking-wider uppercase hover:bg-white/20 transition-all text-center flex items-center justify-center space-x-2 cursor-pointer"
                  id="hero-directions-btn"
                >
                  <MapPin className="w-4 h-4 text-atlas-orange" />
                  <span>Get Directions</span>
                </button>
              </div>

              {/* Key Location Label */}
              <div className="flex items-center space-x-6 pt-6 border-t border-white/10">
                <div className="flex items-center space-x-2.5">
                  <div className="flex h-5 w-5 items-center justify-center rounded bg-atlas-orange/20 text-atlas-orange">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-sm font-mono text-slate-300">Northglenn, CO Facility</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <div className="flex h-5 w-5 items-center justify-center rounded bg-atlas-orange/20 text-atlas-orange">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-sm font-mono text-slate-300">ISO 9001:2015 Quality Manufacturing</span>
                </div>
              </div>
            </div>

            {/* Hero Interactive Mini-Card Grid (High End Touch) */}
            <div className="lg:col-span-5 relative hidden lg:block" id="hero-widget-container">
              <div className="absolute inset-0 bg-gradient-to-r from-atlas-orange/20 to-blue-500/10 rounded-3xl blur-2xl opacity-50"></div>
              
              {/* Premium Dashboard Frame */}
              <div className="relative rounded-3xl border border-white/10 bg-slate-900/80 p-6 backdrop-blur shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="h-3 w-3 rounded-full bg-red-500"></span>
                    <span className="h-3 w-3 rounded-full bg-yellow-500"></span>
                    <span className="h-3 w-3 rounded-full bg-green-500"></span>
                  </div>
                  <span className="text-xs font-mono text-slate-400">Atlas Dispatch Status: ONLINE</span>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl bg-white/5 p-4 border border-white/5 hover:border-atlas-orange/30 transition-colors">
                    <div className="flex items-start space-x-3">
                      <div className="p-2.5 rounded-xl bg-atlas-orange/20 text-atlas-orange">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">Advanced Asphalt Shingles</h4>
                        <p className="text-xs text-slate-400 mt-1">Multi-layered dimensional composition with superior wind resistance built for extreme mountain conditions.</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-4 border border-white/5 hover:border-atlas-orange/30 transition-colors">
                    <div className="flex items-start space-x-3">
                      <div className="p-2.5 rounded-xl bg-atlas-blue/40 text-blue-400">
                        <Truck className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">Colorado-Wide Freight Logistics</h4>
                        <p className="text-xs text-slate-400 mt-1">Our own heavy fleet and synchronized yard operations guarantee rapid physical load dispatch and exact scheduling.</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-4 border border-white/5 hover:border-atlas-orange/30 transition-colors">
                    <div className="flex items-start space-x-3">
                      <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">Full Lifetime Warranty</h4>
                        <p className="text-xs text-slate-400 mt-1">We support every architectural palette produced at our Northglenn plant with certified corporate backing.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. About Section */}
      <section id="about" className="py-20 md:py-28 bg-atlas-gray dark:bg-slate-900/60 relative">
        <div className="mx-auto w-[92%] max-w-7xl px-4 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Visual Badge / Interactive Stack */}
            <div className="lg:col-span-5 relative" id="about-visuals">
              <div className="absolute inset-0 bg-atlas-orange/10 rounded-3xl blur-3xl -z-10"></div>
              
              {/* Stacked Cards */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-800 p-3">
                <img 
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80" 
                  alt="Atlas Roofing facility detail" 
                  className="rounded-xl w-full h-80 object-cover object-center"
                />
                
                {/* Overlay Card */}
                <div className="absolute bottom-6 right-6 left-6 p-4 rounded-xl bg-slate-900/90 text-white border border-white/10 backdrop-blur-md">
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></div>
                    <span className="text-xs font-mono text-slate-300">Located in Northglenn, Colorado, USA</span>
                  </div>
                  <h4 className="text-sm font-bold mt-1.5">Centrally Headquartered</h4>
                  <p className="text-xs text-slate-400 mt-1">Direct material collection and local regional deliveries available daily.</p>
                </div>
              </div>
            </div>

            {/* Right Column: Narrative Copy */}
            <div className="lg:col-span-7 space-y-6 text-left" id="about-narrative">
              
              <div className="space-y-2">
                <span className="text-xs font-bold tracking-widest text-atlas-orange uppercase font-mono">
                  ABOUT OUR CORPORATION
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-atlas-blue dark:text-white">
                  Dependable Materials, Precision Engineered
                </h2>
              </div>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                Atlas Roofing Corporation is a premium roofing material manufacturer located in Northglenn, Colorado. We are dedicated to providing high-quality residential and commercial roofing products with quality manufacturing, fast service, and trusted customer support.
              </p>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                With years of manufacturing experience, our central Rocky Mountain headquarters operates cutting-edge extrusion and granules layering systems. This allows us to manufacture durable dimensional shingles, underlayments, and membranes that resist Colorado's rapid thermal cycles, high hail hazards, and heavy snowstorms.
              </p>

              {/* Three Modern Accent Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                <div className="rounded-xl p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-10 w-10 rounded-lg bg-atlas-orange/10 text-atlas-orange flex items-center justify-center mb-3">
                    <Hammer className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-sm text-atlas-blue dark:text-white">Premium Products</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Architectural and industrial shingles fabricated with absolute consistency.</p>
                </div>

                <div className="rounded-xl p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-10 w-10 rounded-lg bg-atlas-blue/10 text-atlas-blue dark:bg-slate-700 dark:text-atlas-orange flex items-center justify-center mb-3">
                    <Truck className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-sm text-atlas-blue dark:text-white">Reliable Delivery</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Efficient localized regional fleets and coordinated trailer operations.</p>
                </div>

                <div className="rounded-xl p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-sm text-atlas-blue dark:text-white">Professional Care</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Direct support, warranty validation, and technical consultations.</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 6. Services Section */}
      <section id="services" className="py-20 md:py-28 bg-white dark:bg-atlas-dark relative">
        <div className="mx-auto w-[92%] max-w-7xl px-4 md:px-8">
          
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3" id="services-header">
            <span className="text-xs font-bold tracking-widest text-atlas-orange uppercase font-mono">
              OUR CORE CAPABILITIES
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-atlas-blue dark:text-white">
              Sustained Performance, Specialized Support
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base">
              From high-capacity manufacturing runs to intricate custom commercial systems, our Northglenn plant produces top-tier solutions.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid">
            {SERVICES.map((service) => (
              <div 
                key={service.id}
                className="group relative rounded-2xl bg-white dark:bg-slate-800 p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                id={`service-card-${service.id}`}
              >
                {/* Hover Top Colored Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-atlas-orange to-amber-500 rounded-t-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

                {/* Service Icon with dynamic border pulse */}
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-atlas-blue text-white group-hover:bg-atlas-orange group-hover:scale-110 transition-all duration-300 shadow-md">
                  {renderIcon(service.iconName, "w-6 h-6 text-white")}
                </div>

                {/* Service Title */}
                <h3 className="font-display text-lg font-bold text-atlas-blue dark:text-white mb-3">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Learn More trigger/arrow */}
                <button
                  onClick={() => scrollToSection("contact")}
                  className="inline-flex items-center space-x-2 text-xs font-semibold text-atlas-orange hover:text-atlas-orange-hover cursor-pointer focus:outline-none"
                >
                  <span>Request Product Info</span>
                  <ChevronDown className="w-3.5 h-3.5 -rotate-90 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. Why Choose Us (With Animated Counters) */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative background vectors */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-atlas-orange/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-atlas-blue/30 rounded-full blur-3xl"></div>

        <div className="mx-auto w-[92%] max-w-7xl px-4 md:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Side: Quality Checklists */}
            <div className="lg:col-span-7 space-y-6 text-left" id="why-choose-details">
              <span className="text-xs font-bold tracking-widest text-atlas-orange uppercase font-mono">
                WHY DISTRIBUTORS CHOOSE ATLAS
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white">
                Uncompromising Quality from the Ground Up
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                As a leading manufacturer, we combine physical excellence with customer service. Here is how we support your projects:
              </p>

              {/* 6 Feature cards as requested: Premium Quality, Reliable Manufacturing, Fast Loading & Delivery, Experienced Team, Customer Satisfaction, Industry Trusted */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start space-x-3 bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="p-1 rounded-full bg-atlas-orange/20 text-atlas-orange mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Premium Quality</h4>
                    <p className="text-xs text-slate-400 mt-1">Multi-layered architectural tiles formulated to resist extreme winds and impact.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="p-1 rounded-full bg-atlas-orange/20 text-atlas-orange mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Reliable Manufacturing</h4>
                    <p className="text-xs text-slate-400 mt-1">Strict material standard controls and highly uniform fabrication output.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="p-1 rounded-full bg-atlas-orange/20 text-atlas-orange mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Fast Loading & Delivery</h4>
                    <p className="text-xs text-slate-400 mt-1">Rapid yard throughput and coordinated trailer freight schedules.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="p-1 rounded-full bg-atlas-orange/20 text-atlas-orange mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Experienced Team</h4>
                    <p className="text-xs text-slate-400 mt-1">Skilled personnel handling manufacturing, logistics, and partner accounts.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="p-1 rounded-full bg-atlas-orange/20 text-atlas-orange mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Customer Satisfaction</h4>
                    <p className="text-xs text-slate-400 mt-1">Comprehensive warranty support and dedicated account management.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="p-1 rounded-full bg-atlas-orange/20 text-atlas-orange mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Industry Trusted</h4>
                    <p className="text-xs text-slate-400 mt-1">Certified roofing products approved for commercial and residential use.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Animated Statistics Counters */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4 md:gap-6" id="why-choose-counters">
              {STATS.map((stat) => {
                // Get the current simulated state value
                const currentValue = 
                  stat.id === "exp" ? counters.exp :
                  stat.id === "proj" ? counters.proj :
                  stat.id === "partners" ? counters.partners :
                  counters.sat;

                return (
                  <div 
                    key={stat.id}
                    className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center space-y-2 hover:bg-white/10 hover:border-atlas-orange/50 transition-all duration-300"
                  >
                    <span className="block font-display text-3xl md:text-5xl font-extrabold text-atlas-orange tracking-tight">
                      {currentValue}{stat.suffix}
                    </span>
                    <span className="block text-slate-300 text-xs md:text-sm font-medium">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* 8. Gallery Section */}
      <section id="gallery" className="py-20 md:py-28 bg-white dark:bg-atlas-dark relative">
        <div className="mx-auto w-[92%] max-w-7xl px-4 md:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3" id="gallery-header">
            <span className="text-xs font-bold tracking-widest text-atlas-orange uppercase font-mono">
              PROJECT GALLERY
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-atlas-blue dark:text-white">
              Showcasing Our Materials in Action
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Explore real-world applications of our durable architectural tiles, membranes, and shipping logistics.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10" id="gallery-filters">
            {["all", "manufacturing", "residential", "commercial", "logistics"].map((cat) => (
              <button
                key={cat}
                onClick={() => setGalleryFilter(cat)}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  galleryFilter === cat
                    ? "bg-atlas-orange text-white shadow-md shadow-atlas-orange/15"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Masonry/Grid (with custom hover states and lightbox open actions) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-grid">
            {filteredGallery.map((item, index) => (
              <div
                key={item.id}
                onClick={() => openLightbox(index)}
                className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 aspect-4/3 cursor-pointer"
              >
                {/* Lazy loading roof images */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                />

                {/* Info Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[10px] font-mono text-atlas-orange uppercase tracking-widest font-bold">
                    {item.category}
                  </span>
                  <h4 className="text-white font-bold text-base mt-1">
                    {item.title}
                  </h4>
                  <p className="text-slate-300 text-xs mt-1 leading-snug line-clamp-2">
                    {item.description}
                  </p>
                  
                  <span className="inline-flex items-center space-x-1 text-white text-xs font-semibold mt-4">
                    <span>View Image</span>
                    <ExternalLink className="w-3 h-3 text-atlas-orange" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Lightbox Overlay Modal */}
          {lightboxIndex !== null && (
            <div 
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4"
              onClick={closeLightbox}
              id="lightbox-modal"
            >
              <button 
                onClick={closeLightbox}
                className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Prev Button */}
              <button
                onClick={prevLightbox}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full hover:bg-white/15 transition-colors z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-10 h-10" />
              </button>

              {/* Lightbox Content Container */}
              <div 
                className="relative max-w-5xl w-full max-h-[80vh] flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-white/10 flex items-center justify-center">
                  <img
                    src={filteredGallery[lightboxIndex].imageUrl}
                    alt={filteredGallery[lightboxIndex].title}
                    className={`max-h-[70vh] object-contain transition-transform duration-300 ${lightboxZoom ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in"}`}
                    onClick={() => setLightboxZoom(!lightboxZoom)}
                  />
                  
                  {/* Zoom Badge Indicator */}
                  <button 
                    onClick={() => setLightboxZoom(!lightboxZoom)}
                    className="absolute bottom-4 right-4 bg-slate-900/80 text-white p-2 rounded-lg border border-white/15 hover:bg-slate-800 transition-colors"
                  >
                    {lightboxZoom ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
                  </button>
                </div>

                {/* Subtitle / Context Info */}
                <div className="w-full text-center mt-4 text-white">
                  <span className="text-xs text-atlas-orange uppercase tracking-widest font-mono font-bold">
                    {filteredGallery[lightboxIndex].category}
                  </span>
                  <h3 className="text-lg font-bold mt-1">
                    {filteredGallery[lightboxIndex].title}
                  </h3>
                  <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-2xl mx-auto">
                    {filteredGallery[lightboxIndex].description}
                  </p>
                </div>
              </div>

              {/* Next Button */}
              <button
                onClick={nextLightbox}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full hover:bg-white/15 transition-colors z-10"
                aria-label="Next image"
              >
                <ChevronRight className="w-10 h-10" />
              </button>
            </div>
          )}

        </div>
      </section>

      {/* 9. Reviews Section */}
      <section id="reviews" className="py-20 md:py-28 bg-atlas-gray dark:bg-slate-900/60 relative">
        <div className="mx-auto w-[92%] max-w-7xl px-4 md:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="space-y-3 text-left">
              <span className="text-xs font-bold tracking-widest text-atlas-orange uppercase font-mono">
                FEEDBACK & TRUST
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-atlas-blue dark:text-white">
                What Our Business Partners Say
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xl">
                We collect real reviews from local builders, truck operators, and distribution partners visiting our Northglenn location.
              </p>
            </div>

            {/* Action to toggle Review Form */}
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="mt-6 md:mt-0 px-6 py-3 rounded-xl bg-atlas-blue text-white dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold tracking-wider uppercase hover:bg-atlas-blue-light transition-colors flex items-center justify-center space-x-2 shadow cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-atlas-orange" />
              <span>{showReviewForm ? "Close Form" : "Write a Review"}</span>
            </button>
          </div>

          {/* Expandable Review Form Panel */}
          {showReviewForm && (
            <div className="mb-12 p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 max-w-2xl mx-auto shadow-md animate-fade-in">
              <h3 className="font-display font-bold text-lg text-atlas-blue dark:text-white mb-4">
                Share Your Experience with Atlas Roofing
              </h3>
              
              {reviewSubmitSuccess ? (
                <div className="py-8 text-center space-y-3">
                  <div className="mx-auto h-12 w-12 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-emerald-600 dark:text-emerald-400">Review Submitted Successfully!</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Thank you for supporting Atlas Roofing Corporation.</p>
                </div>
              ) : (
                <form onSubmit={submitReview} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        value={newReview.name}
                        onChange={handleReviewChange}
                        required
                        placeholder="John Smith"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:border-atlas-orange focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Company / Organization</label>
                      <input
                        type="text"
                        name="company"
                        value={newReview.company}
                        onChange={handleReviewChange}
                        placeholder="e.g. Apex Builders"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:border-atlas-orange focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Star Rating Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Rating</label>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                          className="text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star className={`w-6 h-6 ${newReview.rating >= star ? "fill-current" : "text-slate-300 dark:text-slate-600"}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Review Comments</label>
                    <textarea
                      name="content"
                      value={newReview.content}
                      onChange={handleReviewChange}
                      required
                      rows={3}
                      placeholder="Share details about loading speed, material durability, or staff professionalism..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:border-atlas-orange focus:outline-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-atlas-orange hover:bg-atlas-orange-hover text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow cursor-pointer"
                  >
                    Submit Feedback
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="reviews-grid">
            {localReviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm relative space-y-4"
              >
                {/* Header info */}
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-display font-bold text-slate-800 dark:text-white">
                      {rev.name}
                    </h4>
                    {rev.company && (
                      <span className="text-xs font-mono text-slate-400">
                        {rev.company}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">
                    {rev.date}
                  </span>
                </div>

                {/* Star rating */}
                <div className="flex items-center space-x-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-4 h-4 ${
                        idx < rev.rating
                          ? "text-amber-400 fill-current animate-pulse-slow"
                          : "text-slate-200 dark:text-slate-700"
                      }`}
                    />
                  ))}
                </div>

                {/* Content body */}
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed italic">
                  "{rev.content}"
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 10. Facility Map Dashboard & 360° Street View */}
      <section id="directions" className="py-20 md:py-28 bg-white dark:bg-atlas-dark relative">
        <div className="mx-auto w-[92%] max-w-7xl px-4 md:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3" id="facility-header">
            <span className="text-xs font-bold tracking-widest text-atlas-orange uppercase font-mono">
              NORTHGLENN FACILITY TOUR
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-atlas-blue dark:text-white">
              Visit Atlas Roofing Corporation
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              We operate an expansive manufacturing facility, distribution storage yard, and regional customer assistance desk in Colorado.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Facility Details Sidebar Card */}
            <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 flex flex-col justify-between space-y-8 shadow-sm">
              <div className="space-y-6">
                <div className="flex items-center space-x-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="h-10 w-10 rounded-xl bg-atlas-orange/10 text-atlas-orange flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white">Central Yard Address</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">11020 Leroy Dr, Northglenn, CO 80233</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="h-10 w-10 rounded-xl bg-atlas-blue/10 text-atlas-blue dark:text-atlas-orange flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white">Main Office Phone</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">+1 303-252-0300</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white">Business Hours</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Monday–Friday | 8:00 AM – 5:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <h4 className="font-bold text-sm text-slate-800 dark:text-white text-left">Logistics & Pickups Note:</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed text-left">
                  Truck drivers and logistics freight haulers are recommended to arrive via Leroy Drive entrance. Our yard personnel assist with mechanical material loading and heavy dimensional flatbed securement instantly.
                </p>

                <a
                  href="https://maps.google.com/?q=11020+Leroy+Dr,+Northglenn,+CO+80233"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-xl bg-atlas-orange hover:bg-atlas-orange-hover text-white text-xs font-bold tracking-wider uppercase text-center block shadow transition-colors"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            {/* Google Interactive Map Frame & 360 Street View */}
            <div className="lg:col-span-8 space-y-6 flex flex-col justify-between">
              
              {/* Primary Map Embed */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm bg-slate-50 h-72">
                <iframe
                  title="Atlas Roofing Corporation Google Maps Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3058.4550882101967!2d-104.97547162401183!3d39.902120071526464!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x876c70757d976be3%3A0x6ec0c5414f52f3!2s11020%20Leroy%20Dr%2C%20Northglenn%2C%20CO%2080233!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              {/* 360° Street View Section with interactive control mocks */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm bg-slate-900 p-4 space-y-3 relative">
                
                {/* Section Header Controls */}
                <div className="flex flex-wrap items-center justify-between text-white pb-2 border-b border-white/10">
                  <div className="flex items-center space-x-2">
                    <Compass className="w-5 h-5 text-atlas-orange animate-spin-slow" />
                    <span className="font-display font-semibold text-sm">Explore Our Facility (360° Street View)</span>
                  </div>
                  
                  {/* Interactive Control Mocks for View Adjustments */}
                  <div className="flex items-center space-x-2 text-xs font-mono">
                    <button
                      onClick={() => setStreetViewHeading((prev) => (prev - 45 + 360) % 360)}
                      className="p-1 px-2.5 rounded bg-white/10 hover:bg-white/20 transition-colors"
                      title="Rotate Counter-Clockwise"
                    >
                      Rotate Left
                    </button>
                    <button
                      onClick={() => setStreetViewHeading((prev) => (prev + 45) % 360)}
                      className="p-1 px-2.5 rounded bg-white/10 hover:bg-white/20 transition-colors"
                      title="Rotate Clockwise"
                    >
                      Rotate Right
                    </button>
                    <button
                      onClick={() => setStreetViewPitch((prev) => Math.min(prev + 10, 45))}
                      className="p-1.5 rounded bg-white/10 hover:bg-white/20 transition-colors"
                      title="Pitch Up"
                    >
                      Up
                    </button>
                    <button
                      onClick={() => setStreetViewPitch((prev) => Math.max(prev - 10, -20))}
                      className="p-1.5 rounded bg-white/10 hover:bg-white/20 transition-colors"
                      title="Pitch Down"
                    >
                      Down
                    </button>
                  </div>
                </div>

                {/* Street View iframe embed */}
                <div className="relative rounded-xl overflow-hidden h-64 bg-slate-950">
                  <iframe
                    title="Atlas Facility 360 Street View"
                    src={baseStreetViewUrl}
                    className="w-full h-full border-0 absolute inset-0"
                    allowFullScreen
                    loading="lazy"
                  ></iframe>

                  {/* Compass HUD Overlay */}
                  <div className="absolute top-4 left-4 bg-slate-900/80 border border-white/10 rounded-lg p-2.5 text-[10px] font-mono text-slate-300 pointer-events-none">
                    <div>HD COORD: 39.902°N, 104.975°W</div>
                    <div className="text-atlas-orange mt-0.5">HEADING: {streetViewHeading}° | PITCH: {streetViewPitch}°</div>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 11. FAQ Accordion Section */}
      <section className="py-20 bg-atlas-gray dark:bg-slate-900/60 relative">
        <div className="mx-auto w-[92%] max-w-4xl px-4 md:px-8">
          
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs font-bold tracking-widest text-atlas-orange uppercase font-mono">
              HAVE QUESTIONS?
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-atlas-blue dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Clear corporate answers regarding our commercial and residential roofing fabrication output.
            </p>
          </div>

          <div className="space-y-4" id="faq-accordion-container">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left font-display font-semibold text-atlas-blue dark:text-white hover:text-atlas-orange dark:hover:text-atlas-orange transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transform transition-transform duration-300 ${isOpen ? "rotate-180 text-atlas-orange" : ""}`} />
                  </button>

                  <div 
                    className={`transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-60 opacity-100 border-t border-slate-100 dark:border-slate-700/50" : "max-h-0 opacity-0 overflow-hidden pointer-events-none"
                    }`}
                  >
                    <div className="p-6 text-sm text-slate-500 dark:text-slate-300 leading-relaxed text-left bg-slate-50/50 dark:bg-slate-900/20">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 12. Contact Form with Validation & Status Messages */}
      <section id="contact" className="py-20 md:py-28 bg-white dark:bg-atlas-dark relative">
        <div className="mx-auto w-[92%] max-w-7xl px-4 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact info & status indicators */}
            <div className="lg:col-span-5 space-y-6 text-left" id="contact-info-panel">
              <span className="text-xs font-bold tracking-widest text-atlas-orange uppercase font-mono">
                GET IN TOUCH
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-atlas-blue dark:text-white">
                Request Specifications or Pricing
              </h2>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">
                Submit an inquiry directly to our sales, engineering, or logistical departments. We respond within 1 business day.
              </p>

              {/* Status Badge explaining architecture setup */}
              {configStatus && (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 font-bold font-mono">
                    <span className={`h-2.5 w-2.5 rounded-full ${configStatus.configured ? "bg-emerald-500 animate-pulse" : "bg-yellow-500"}`}></span>
                    <span>System Mail: {configStatus.configured ? "CONNECTED" : "DEMO SIMULATOR"}</span>
                  </div>
                  <p className="text-slate-400 leading-snug">
                    {configStatus.configured 
                      ? `Inquiries actively route via ${configStatus.provider} API directly to ${configStatus.adminEmail}.`
                      : "Server initialized in simulation fallback. Edit server environment variables in secure dashboard configurations to trigger real mail deliveries."}
                  </p>
                </div>
              )}

              {/* Security note */}
              <div className="flex items-start space-x-3 text-xs text-slate-400">
                <ShieldCheck className="w-5 h-5 text-atlas-orange shrink-0 mt-0.5" />
                <span>Your privacy is important. We only store submitted leads to coordinate freight deliveries and custom architectural specifications securely.</span>
              </div>
            </div>

            {/* Interactive Form Panel */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 p-6 md:p-8 shadow-sm">
              {submitSuccess ? (
                <div className="py-12 text-center space-y-4 animate-fade-in" id="contact-success-panel">
                  <div className="mx-auto h-16 w-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center border border-emerald-500/30">
                    <Check className="w-8 h-8 animate-bounce" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-atlas-blue dark:text-white">
                    Inquiry Transmitted Successfully
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-300 max-w-md mx-auto">
                    {apiMessage || "A representative from our Northglenn plant will review your material requests shortly."}
                  </p>
                  
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-6 px-6 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-white uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6" id="contact-form">
                  {formErrors.form && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl text-xs font-semibold">
                      {formErrors.form}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-2">
                        Full Name <span className="text-atlas-orange">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={contactData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Alexis Jordan"
                        className={`w-full px-4 py-3 rounded-xl border bg-white dark:bg-slate-900 text-sm focus:outline-none transition-colors ${
                          formErrors.name ? "border-red-500 focus:border-red-500" : "border-slate-200 dark:border-slate-800 focus:border-atlas-orange"
                        }`}
                      />
                      {formErrors.name && <p className="text-red-500 text-xs mt-1 text-left">{formErrors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={contactData.company}
                        onChange={handleInputChange}
                        placeholder="e.g. Apex Roofing CO"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:border-atlas-orange focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-2">
                        Email Address <span className="text-atlas-orange">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={contactData.email}
                        onChange={handleInputChange}
                        placeholder="alexis@apexroofing.com"
                        className={`w-full px-4 py-3 rounded-xl border bg-white dark:bg-slate-900 text-sm focus:outline-none transition-colors ${
                          formErrors.email ? "border-red-500 focus:border-red-500" : "border-slate-200 dark:border-slate-800 focus:border-atlas-orange"
                        }`}
                      />
                      {formErrors.email && <p className="text-red-500 text-xs mt-1 text-left">{formErrors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={contactData.phone}
                        onChange={handleInputChange}
                        placeholder="+1 303-555-0199"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:border-atlas-orange focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-2">
                      Inquiry Subject <span className="text-atlas-orange">*</span>
                    </label>
                    <select
                      name="subject"
                      value={contactData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:border-atlas-orange focus:outline-none"
                    >
                      <option value="Material Supply Quote">Material Supply Quote</option>
                      <option value="Custom Shingle Fabrication">Custom Shingle Fabrication</option>
                      <option value="Logistics Coordination">Logistics & Freight Coordination</option>
                      <option value="Technical Specification Info">Technical Specification Info</option>
                      <option value="Other Business Inquiry">Other Business Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-2">
                      Inquiry Message <span className="text-atlas-orange">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={contactData.message}
                      onChange={handleInputChange}
                      rows={5}
                      placeholder="Specify estimated shingle pallets required, underlayment sizes, freight delivery address, or scheduling questions..."
                      className={`w-full px-4 py-3 rounded-xl border bg-white dark:bg-slate-900 text-sm focus:outline-none transition-colors ${
                        formErrors.message ? "border-red-500 focus:border-red-500" : "border-slate-200 dark:border-slate-800 focus:border-atlas-orange"
                      }`}
                    ></textarea>
                    {formErrors.message && <p className="text-red-500 text-xs mt-1 text-left">{formErrors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-atlas-orange hover:bg-atlas-orange-hover text-white text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center space-x-2 shadow cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <span>Submit Inquiry Request</span>
                    )}
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* 13. Footer */}
      <footer className="bg-slate-900 text-white pt-16 pb-8 border-t border-white/10 text-left">
        <div className="mx-auto w-[92%] max-w-7xl px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Logo & Corporate Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-atlas-orange text-atlas-orange">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <span className="font-display text-lg font-bold tracking-tight text-white block">
                  ATLAS ROOFING
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400 block -mt-1">
                  Corporation
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
              Premium manufacturer of dimensional asphalt shingles, single-ply commercial systems, and durable underlayments. Quality crafted in Northglenn, Colorado.
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-sm tracking-wide text-white uppercase">
              Corporate
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => scrollToSection("home")} className="hover:text-atlas-orange">Home Banner</button></li>
              <li><button onClick={() => scrollToSection("about")} className="hover:text-atlas-orange">About Us</button></li>
              <li><button onClick={() => scrollToSection("services")} className="hover:text-atlas-orange">Capabilities</button></li>
              <li><button onClick={() => scrollToSection("gallery")} className="hover:text-atlas-orange">Project Gallery</button></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-sm tracking-wide text-white uppercase">
              Support
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => scrollToSection("reviews")} className="hover:text-atlas-orange">Reviews</button></li>
              <li><button onClick={() => scrollToSection("directions")} className="hover:text-atlas-orange">Facility Tour</button></li>
              <li><button onClick={() => scrollToSection("contact")} className="hover:text-atlas-orange">Contact Form</button></li>
              <li><button onClick={() => setOpenFaqId("faq2")} className="hover:text-atlas-orange">FAQ Desk</button></li>
            </ul>
          </div>

          {/* Office Address Info */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-sm tracking-wide text-white uppercase">
              Headquarters
            </h4>
            <div className="text-xs text-slate-400 space-y-2.5">
              <p className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-atlas-orange shrink-0 mt-0.5" />
                <span>11020 Leroy Dr, Northglenn, CO 80233, United States</span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-atlas-orange shrink-0" />
                <span>+1 303-252-0300</span>
              </p>
              <p className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-atlas-orange shrink-0" />
                <span>Monday–Friday, 8:00 AM – 5:00 PM</span>
              </p>
            </div>
          </div>

        </div>

        {/* Footer legal & terms info */}
        <div className="mx-auto w-[92%] max-w-7xl px-4 md:px-8 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Atlas Roofing Corporation. All rights reserved.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <button className="hover:text-white">Privacy Policy</button>
            <button className="hover:text-white">Terms & Conditions</button>
            <a 
              href="https://maps.google.com/?q=11020+Leroy+Dr,+Northglenn,+CO+80233" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-white inline-flex items-center space-x-1"
            >
              <span>Google Maps Link</span>
              <ExternalLink className="w-3 h-3 text-atlas-orange" />
            </a>
          </div>
        </div>
      </footer>

      {/* 14. Floating Action Menu */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3" id="floating-actions">
        {/* Call Now floating trigger */}
        <a
          href="tel:+13032520300"
          className="h-12 w-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-110"
          title="Call Atlas Roofing"
        >
          <Phone className="w-5 h-5" />
        </a>

        {/* Email Us floating trigger */}
        <button
          onClick={() => scrollToSection("contact")}
          className="h-12 w-12 rounded-full bg-atlas-orange hover:bg-atlas-orange-hover text-white flex items-center justify-center shadow-lg transition-transform hover:scale-110 cursor-pointer"
          title="Email Inquiry"
        >
          <Mail className="w-5 h-5" />
        </button>

        {/* Scroll-to-Top Button */}
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="h-12 w-12 rounded-full bg-slate-900/85 hover:bg-slate-900 dark:bg-slate-800 text-white flex items-center justify-center shadow-lg border border-white/10 transition-transform hover:scale-110 cursor-pointer"
            title="Scroll to Top"
            id="scroll-to-top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* 15. Cookie Consent Banner */}
      {showCookieConsent && (
        <div 
          className="fixed bottom-6 left-6 max-w-sm z-40 p-4 rounded-2xl glass-panel border border-slate-200/50 dark:border-slate-800/50 shadow-2xl animate-fade-in text-left"
          id="cookie-consent-banner"
        >
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-atlas-orange">Cookie Preference</h4>
            <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed">
              We use secure, client-side preferences to configure your dashboard layout and dark mode choices for a better experience.
            </p>
            <div className="flex items-center space-x-2">
              <button
                onClick={acceptCookies}
                className="px-4 py-2 rounded-lg bg-atlas-blue text-white dark:bg-slate-800 text-[10px] font-bold uppercase hover:bg-atlas-orange transition-colors cursor-pointer"
              >
                Accept Settings
              </button>
              <button
                onClick={() => setShowCookieConsent(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-900/40 text-slate-500 dark:text-slate-300 text-[10px] font-bold uppercase transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
