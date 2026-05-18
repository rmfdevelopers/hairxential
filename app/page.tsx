'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Scissors, 
  Award, 
  Palette, 
  MessageCircle, 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  CheckCheck, 
  Loader2, 
  ArrowRight, 
  Menu, 
  X, 
  ImageOff,
  ChevronRight,
  Star,
  Users
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: editorial
// Depth Treatment: glassmorphic
// Divider Style: D-QUOTE
// Typography Personality: oversized

// --- CONSTANTS & DATA ---

const COLORS = {
  primary: '#FF1493', // Midnight Rose Pink
  secondary: '#000000', // Black
  accent: '#FFFFFF', // White
};

const BRIEF = {
  brand: {
    name: "Hairxential",
    tagline: "The Art of Lace & Luxury Education",
    description: "Lagos' premier destination for expert lace frontal installations, bespoke wig coloring, and professional hair artistry training led by Ibrahim Aishat.",
    industry: "beauty",
    region: "nigeria",
  },
  contact: {
    whatsapp: "+2348000000000",
    email: "hello@hairxential.com",
    address: "Yaba, Lagos, Nigeria",
  },
  products: [
    { name: "Lace Frontal Installation", description: "Seamless, glueless, or adhesive melts tailored to your hairline and skin tone.", price: "₦45,000", url: "https://images.unsplash.com/photo-1758739011301-0d348a60d32e?q=80&w=1080" },
    { name: "Custom Wig Coloring", description: "Bespoke color services from honey blondes to vibrant custom artistic shades.", price: "₦35,000", url: "https://images.unsplash.com/photo-1582658420955-9787e458c39e?q=80&w=1080" },
    { name: "Professional Masterclass", description: "Comprehensive training on wig construction, lace melting, and business branding.", price: "₦250,000", url: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=1080" },
    { name: "Wig Revamp Service", description: "Deep conditioning, detangling, and restyling to bring your old units back to life.", price: "₦25,000", url: "https://images.unsplash.com/photo-1562910249-b9c07162c196?q=80&w=1080" }
  ],
  features: [
    { title: "Lace Specialist", description: "Advanced techniques for the most natural, undetectable frontal finishes in Yaba.", icon: Scissors },
    { title: "Elite Training", description: "Direct mentorship from Ibrahim Aishat on high-end wig artistry and techniques.", icon: Award },
    { title: "Color Artistry", description: "Premium coloring services that maintain hair integrity while achieving bold looks.", icon: Palette },
    { title: "Consultation First", description: "We prioritize hair health and custom fit through detailed pre-service sessions.", icon: MessageCircle }
  ],
  testimonials: [
    { name: "Chioma Adeleke", text: "The best lace melt I have ever had in Lagos. It looks like it's growing from my scalp!", role: "Fashion Model" },
    { name: "Bisi Olatunji", text: "I attended the masterclass and it completely changed my business. Aishat is a patient and brilliant teacher.", role: "Wig Stylist" },
    { name: "Nneka Okoro", text: "The color work here is unmatched. My wig stayed vibrant for months. Absolutely worth every Naira.", role: "Creative Director" }
  ],
  steps: [
    { number: "01", title: "Foundation", description: "Understanding lace types and scalp matching." },
    { number: "02", title: "Technique", description: "Ventilating, plucking, and custom coloring." },
    { number: "03", title: "Business", description: "Pricing your work and building a premium brand." }
  ],
  stats: [
    { number: "1k+", label: "Happy Clients", icon: Users },
    { number: "200+", label: "Students Trained", icon: Award },
    { number: "5+", label: "Years Experience", icon: Star }
  ],
  gallery: [
    "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1080",
    "https://images.unsplash.com/photo-1758888262906-1a9c65b2288c?q=80&w=1080",
    "https://images.unsplash.com/photo-1622989107967-1b74cc324bc2?q=80&w=1080",
    "https://images.unsplash.com/photo-1598859159221-1fffc50b4932?q=80&w=1080"
  ]
};

// --- COMPONENTS ---

const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, isVisible };
};

function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean; fallbackClassName?: string;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-zinc-900 border border-white/5 ${fallbackClassName ?? className ?? ''}`}>
        <ImageOff size={24} className="text-white/10" />
      </div>
    );
  }
  return (
    <Image 
      src={src} 
      alt={alt} 
      fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} 
      priority={priority}
      onError={() => setError(true)} 
    />
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center animate-scaleIn bg-secondary border border-white/10 rounded-3xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-50" />
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-6 border border-primary/40 relative z-10">
          <CheckCheck size={32} className="text-primary" />
        </div>
        <h3 className="font-heading text-3xl font-black text-white mb-3 relative z-10">Message Received</h3>
        <p className="text-white/60 max-w-sm text-lg relative z-10">We will get back to you shortly, darling. Lagos&apos; finest awaits.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-[#0a0a0a] p-8 sm:p-10 rounded-[2rem] border border-white/5 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full pointer-events-none" />
      <div className="relative z-10">
        <h3 className="font-heading text-3xl font-black text-white mb-8">Secure Your Session</h3>
        <div className="space-y-4">
          {(['name', 'email', 'phone'] as const).map(field => (
            <input
              key={field}
              type={field === 'email' ? 'email' : 'text'}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]}
              onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
              required={field !== 'phone'}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 text-sm outline-none transition-all duration-300 focus:bg-white/10 focus:border-primary group-hover:border-white/20"
            />
          ))}
          <textarea 
            rows={4} 
            placeholder="Tell us about your hair goals..."
            value={form.message}
            onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 text-sm outline-none resize-none transition-all duration-300 focus:bg-white/10 focus:border-primary"
          />
        </div>
        <button type="submit" disabled={loading}
          className="w-full mt-8 bg-primary text-white py-5 rounded-xl font-black text-base hover:brightness-110 hover:shadow-[0_0_30px_rgba(255,20,147,0.3)] transition-all duration-300 disabled:opacity-60 flex justify-center items-center gap-3 group">
          {loading ? <Loader2 className="animate-spin" size={20} /> : <>Book Now <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>}
        </button>
      </div>
    </form>
  );
}

// --- SECTIONS ---

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const heroReveal = useScrollReveal();
  const featuresReveal = useScrollReveal();
  const galleryReveal = useScrollReveal();
  const productsReveal = useScrollReveal();
  const processReveal = useScrollReveal();
  const aboutReveal = useScrollReveal();
  const testimonialsReveal = useScrollReveal();
  const contactReveal = useScrollReveal();

  return (
    <main className="min-h-screen bg-secondary">
      
      {/* --- HEADER --- */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-secondary/90 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#" className="flex items-baseline gap-1">
            <span className="font-heading text-2xl font-black tracking-tighter text-white">HAIRXENTIAL</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          </a>
          
          <nav className="hidden md:flex items-center gap-10">
            {['Services', 'Training', 'About', 'Contact'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-white/60 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest">{link}</a>
            ))}
            <a href="#contact" className="bg-white text-secondary px-6 py-2.5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-all">Book Session</a>
          </nav>

          <button onClick={() => setMobileMenu(true)} className="md:hidden text-white"><Menu size={28} /></button>
        </div>
      </header>

      {/* --- MOBILE NAV --- */}
      <div className={`fixed inset-0 z-[100] transition-transform duration-500 bg-secondary ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex flex-col h-full">
          <div className="flex justify-between items-center mb-20">
            <span className="font-heading text-2xl font-black text-white">HAIRXENTIAL</span>
            <button onClick={() => setMobileMenu(false)} className="text-white"><X size={32} /></button>
          </div>
          <div className="flex flex-col gap-8">
            {['Services', 'Training', 'About', 'Contact'].map((link) => (
              <a key={link} onClick={() => setMobileMenu(false)} href={`#${link.toLowerCase()}`} className="text-5xl font-heading font-black text-white hover:text-primary transition-colors">{link}</a>
            ))}
          </div>
          <div className="mt-auto pt-10 border-t border-white/10">
            <p className="text-white/40 text-sm mb-4">Lagos&apos; premier hair artistry.</p>
            <div className="flex gap-4">
              <Instagram className="text-white/60" />
              <Mail className="text-white/60" />
            </div>
          </div>
        </div>
      </div>

      {/* --- HERO --- */}
      <section id="hero" ref={heroReveal.ref} className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-secondary via-secondary to-primary/10 px-6 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
        
        <div className={`relative z-10 text-center max-w-6xl transition-all duration-1000 ${heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <h1 className="font-heading text-7xl md:text-[10rem] font-black text-white leading-[0.85] tracking-tightest mb-8">
            Lace & <br />
            <span className="text-glass italic">Luxury.</span>
          </h1>
          <p className="text-white/50 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed font-light mb-12">
            The Art of Lace Installations and Elite Hair Artistry training led by Ibrahim Aishat in the heart of Yaba.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="#contact" className="bg-primary text-white px-12 py-5 font-black text-lg hover:brightness-110 hover:scale-105 transition-all duration-300 rounded-full shadow-[0_0_40px_rgba(255,20,147,0.3)] uppercase tracking-widest">
              Book Consultation
            </a>
            <a href="#services" className="border border-white/10 backdrop-blur-md text-white px-12 py-5 font-bold text-lg hover:bg-white/10 transition-all duration-300 rounded-full uppercase tracking-widest">
              View Services
            </a>
          </div>
        </div>

        {/* Floating Decorative Orbs */}
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute top-40 left-20 w-16 h-16 bg-primary/30 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }} />
      </section>

      {/* --- FEATURES --- */}
      <section id="features" ref={featuresReveal.ref} className="py-32 px-6 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BRIEF.features.map((f, i) => (
              <div key={i} 
                className={`p-10 rounded-[2.5rem] border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-primary/20 transition-all duration-500 group transition-all duration-700 ${featuresReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${i * 120}ms` }}>
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 text-primary">
                  <f.icon size={28} />
                </div>
                <h3 className="font-heading font-black text-white text-2xl mb-4">{f.title}</h3>
                <p className="text-white/40 text-base leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- GALLERY --- */}
      <section id="gallery" ref={galleryReveal.ref} className="py-32 px-6 bg-secondary overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <h2 className={`font-heading text-6xl md:text-8xl font-black text-white leading-none transition-all duration-1000 ${galleryReveal.isVisible ? 'opacity-100 skew-y-0' : 'opacity-0 skew-y-2'}`}>
              Studio <br /><span className="text-primary">Portfolio.</span>
            </h2>
            <p className="text-white/40 max-w-sm text-lg italic uppercase tracking-widest border-l border-primary/30 pl-6">
              Unfiltered results from our studio floor in Yaba.
            </p>
          </div>
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {BRIEF.gallery.map((src, i) => (
              <div key={i} className={`break-inside-avoid group relative rounded-3xl overflow-hidden border border-white/5 transition-all duration-700 ${galleryReveal.isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-sm'}`} style={{ transitionDelay: `${i * 100}ms` }}>
                <SafeImage src={src} alt="Hair Artistry" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- DIVIDER QUOTE --- */}
      <div className="py-32 px-8 text-center bg-primary/5 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,20,147,0.1),transparent_70%)]" />
        <p className="relative font-heading text-4xl md:text-6xl font-black text-white max-w-5xl mx-auto leading-tight italic">
          &ldquo;Luxury isn&apos;t just a service; it&apos;s a standard of artistry we owe to every woman.&rdquo;
        </p>
        <p className="relative text-primary mt-8 text-xs tracking-[0.5em] uppercase font-black">Ibrahim Aishat — Founder</p>
      </div>

      {/* --- SERVICES (PRODUCTS) --- */}
      <section id="services" ref={productsReveal.ref} className="py-32 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-28">
            {BRIEF.products.map((p, i) => (
              <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16 md:gap-24 transition-all duration-1000 ${productsReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <div className="w-full md:w-1/2 relative group">
                  <div className="aspect-[4/5] relative rounded-[3rem] overflow-hidden shadow-2xl border border-white/10">
                    <SafeImage src={p.url} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-primary/10 mix-blend-overlay group-hover:bg-transparent transition-colors duration-700" />
                  </div>
                  <div className={`absolute -bottom-10 ${i % 2 === 0 ? '-right-10' : '-left-10'} w-2/3 h-2/3 bg-primary/10 rounded-[3rem] -z-10 blur-3xl`} />
                </div>
                <div className="w-full md:w-1/2">
                  <span className="font-heading text-primary text-2xl font-black italic mb-4 block">
                    Service 0{i + 1}
                  </span>
                  <h3 className="font-heading text-5xl md:text-7xl font-black text-white leading-none mb-8 tracking-tighter">
                    {p.name}
                  </h3>
                  <p className="text-white/50 text-xl leading-relaxed mb-10 max-w-lg">
                    {p.description}
                  </p>
                  <div className="flex items-center gap-10">
                    <span className="text-4xl font-heading font-black text-white">{p.price}</span>
                    <a href="#contact" className="inline-flex items-center gap-3 text-primary font-black uppercase tracking-widest border-b-2 border-primary/20 pb-2 hover:border-primary transition-all">
                      Inquire <ChevronRight size={18} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PROCESS (TRAINING) --- */}
      <section id="training" ref={processReveal.ref} className="py-32 px-6 bg-[#080808]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-heading text-6xl font-black text-white mb-6">The Masterclass.</h2>
            <p className="text-white/40 text-lg uppercase tracking-widest">A three-stage journey to elite wig technician mastery.</p>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent hidden md:block" />
            <div className="space-y-16">
              {BRIEF.steps.map((step, i) => (
                <div key={i} className={`flex gap-10 items-start group transition-all duration-1000 ${processReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{ transitionDelay: `${i * 200}ms` }}>
                  <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0 relative z-10 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                    <span className="font-black text-primary group-hover:text-white transition-colors">{step.number}</span>
                  </div>
                  <div className="pt-2">
                    <h3 className="font-heading text-4xl font-black text-white mb-3 tracking-tight">{step.title}</h3>
                    <p className="text-white/40 text-xl leading-relaxed max-w-2xl">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- ABOUT --- */}
      <section id="about" ref={aboutReveal.ref} className="py-32 px-6 bg-secondary overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className={`transition-all duration-1000 ${aboutReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <h2 className="font-heading text-6xl md:text-8xl font-black text-white mb-10 leading-[0.9] tracking-tighter">
              Meet <br />
              <span className="text-primary italic">Ibrahim Aishat.</span>
            </h2>
            <p className="text-white/50 text-xl leading-relaxed mb-12">
              The visionary behind Hairxential, Ibrahim Aishat is a master lace technician and educator dedicated to redefining hair standards in Nigeria. With years of experience in custom coloring and wig architecture, she empowers both clients and students through her meticulous artistry.
            </p>
            <div className="grid grid-cols-3 gap-8">
              {BRIEF.stats.map((s, i) => (
                <div key={i} className="transition-all duration-1000" style={{ transitionDelay: `${i * 150}ms` }}>
                  <p className="font-heading text-4xl font-black text-white mb-1">{s.number}</p>
                  <p className="text-white/40 text-xs uppercase tracking-[0.2em] font-bold">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={`relative aspect-[3/4] rounded-[4rem] overflow-hidden border border-white/10 transition-all duration-1000 delay-300 ${aboutReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
            <SafeImage src="https://images.unsplash.com/photo-1663582816158-42354522fe15?q=80&w=1080" alt="Ibrahim Aishat" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent opacity-60" />
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section id="testimonials" ref={testimonialsReveal.ref} className="py-32 bg-primary/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-20">
          <h2 className="font-heading text-5xl font-black text-white">Loved by the <span className="text-primary italic">Best.</span></h2>
        </div>
        <div className="flex w-[200%] gap-8 animate-slide-left hover:[animation-play-state:paused]">
          {[...BRIEF.testimonials, ...BRIEF.testimonials].map((t, i) => (
            <div key={i} className="w-[450px] shrink-0 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-12">
              <div className="flex gap-1 mb-8">
                {[1, 2, 3, 4, 5].map(n => <Star key={n} size={16} fill={COLORS.primary} className="text-primary" />)}
              </div>
              <p className="text-white/80 text-2xl font-light leading-relaxed mb-10 italic">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-4 border-t border-white/10 pt-8">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-primary font-black text-xl border border-primary/20">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-heading font-bold text-white text-lg">{t.name}</p>
                  <p className="text-white/40 text-xs uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CONTACT --- */}
      <section id="contact" ref={contactReveal.ref} className="py-32 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className={`transition-all duration-1000 ${contactReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 className="font-heading text-7xl font-black text-white leading-none mb-8 tracking-tighter">
              Start Your <br /><span className="text-primary">Transformation.</span>
            </h2>
            <p className="text-white/40 text-xl leading-relaxed mb-12 max-w-md">
              Elevate your look or master your craft. Lagos&apos; finest lace artistry is just a message away.
            </p>
            <div className="space-y-6">
              <a href={`https://wa.me/${BRIEF.contact.whatsapp}`} className="flex items-center gap-4 text-white hover:text-primary transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-all"><Phone size={20} /></div>
                <span className="text-lg font-bold">{BRIEF.contact.whatsapp}</span>
              </a>
              <a href={`mailto:${BRIEF.contact.email}`} className="flex items-center gap-4 text-white hover:text-primary transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-all"><Mail size={20} /></div>
                <span className="text-lg font-bold">{BRIEF.contact.email}</span>
              </a>
              <div className="flex items-center gap-4 text-white group">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center"><MapPin size={20} /></div>
                <span className="text-lg font-bold">{BRIEF.contact.address}</span>
              </div>
            </div>
          </div>
          <div className={`transition-all duration-1000 delay-300 ${contactReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-20 bg-[#050505] border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-16 mb-20">
            <div className="max-w-sm">
              <a href="#" className="font-heading text-3xl font-black text-white mb-6 block tracking-tighter">HAIRXENTIAL<span className="text-primary">.</span></a>
              <p className="text-white/40 leading-relaxed font-light mb-8 italic">
                Sharp lace installations and professional hair education — Lagos&apos; finest artistry, nationwide impact.
              </p>
              <div className="flex gap-4">
                {[Instagram, Mail, Phone].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-primary hover:border-primary transition-all">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div>
                <h4 className="font-heading font-black text-white mb-6 uppercase tracking-widest text-xs">Studio</h4>
                <ul className="space-y-4">
                  {['Services', 'Installations', 'Revamp', 'Coloring'].map(l => (
                    <li key={l}><a href="#" className="text-white/40 hover:text-white transition-colors text-sm">{l}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-heading font-black text-white mb-6 uppercase tracking-widest text-xs">Academy</h4>
                <ul className="space-y-4">
                  {['Masterclass', 'Curriculum', 'Certification', 'Mentorship'].map(l => (
                    <li key={l}><a href="#" className="text-white/40 hover:text-white transition-colors text-sm">{l}</a></li>
                  ))}
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <h4 className="font-heading font-black text-white mb-6 uppercase tracking-widest text-xs">Policy</h4>
                <ul className="space-y-4">
                  {['Booking Terms', 'Academy Policy', 'Privacy'].map(l => (
                    <li key={l}><a href="#" className="text-white/40 hover:text-white transition-colors text-sm">{l}</a></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/20 text-xs font-bold uppercase tracking-[0.3em]">
              © {new Date().getFullYear()} HAIRXENTIAL STUDIO. All Rights Reserved.
            </p>
            <p className="text-white/20 text-xs font-bold uppercase tracking-[0.3em]">
              Crafted for Lagos&apos; Finest.
            </p>
          </div>
        </div>
      </footer>

    </main>
  );
}