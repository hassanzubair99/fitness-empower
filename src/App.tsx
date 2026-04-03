/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, ChevronDown, Mail, Lock, User, ArrowLeft, Eye, EyeOff, Plus, Trash2, TrendingUp, Calendar, Dumbbell, Save, Calculator, Scale, Salad, Target, ArrowRight, ChevronLeft, ChevronRight, Quote, Sun, Moon, Layout, Facebook, Instagram, Twitter, Youtube, MapPin, Phone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

type View = "home" | "login" | "signup" | "forgot-password" | "programs";
type Theme = "dark" | "light";

interface WorkoutLog {
  id: string;
  date: string;
  exercise: string;
  sets: number;
  reps: number;
  weight: number;
}

export default function App() {
  const [currentView, setCurrentView] = useState<View>("home");
  const [showPassword, setShowPassword] = useState(false);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">("monthly");
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("fitmaker_theme");
    return (saved as Theme) || "dark";
  });

  useEffect(() => {
    localStorage.setItem("fitmaker_theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);
  
  // Workout Tracker State
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLog[]>(() => {
    const saved = localStorage.getItem("fitmaker_workout_logs");
    return saved ? JSON.parse(saved) : [
      { id: "1", date: "2026-03-28", exercise: "Bench Press", sets: 3, reps: 10, weight: 60 },
      { id: "2", date: "2026-03-30", exercise: "Bench Press", sets: 3, reps: 10, weight: 65 },
      { id: "3", date: "2026-04-01", exercise: "Bench Press", sets: 3, reps: 8, weight: 70 },
      { id: "4", date: "2026-04-03", exercise: "Bench Press", sets: 3, reps: 8, weight: 72.5 },
    ];
  });

  const [newLog, setNewLog] = useState({
    exercise: "Bench Press",
    sets: 3,
    reps: 10,
    weight: 60
  });

  useEffect(() => {
    localStorage.setItem("fitmaker_workout_logs", JSON.stringify(workoutLogs));
  }, [workoutLogs]);

  const addLog = () => {
    const log: WorkoutLog = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
      ...newLog
    };
    setWorkoutLogs([log, ...workoutLogs]);
  };

  const deleteLog = (id: string) => {
    setWorkoutLogs(workoutLogs.filter(log => log.id !== id));
  };

  const renderNavbar = () => (
    <nav className={`flex h-24 items-center justify-between px-6 md:px-12 border-b border-white/5 relative z-50 ${theme === "dark" ? "bg-[#0F0F0F]/80" : "bg-white/80"} backdrop-blur-md transition-colors duration-300`}>
      {/* Logo Section */}
      <div 
        className="flex items-center gap-3 cursor-pointer" 
        onClick={() => setCurrentView("home")}
      >
        <div className="h-10 w-10 rounded-md bg-red-600 shadow-lg shadow-red-600/20" />
        <div className="flex flex-col">
          <h1 className={`text-xl font-bold tracking-tight leading-none ${theme === "dark" ? "text-white" : "text-black"}`}>
            Fit<span className="text-red-600">Maker</span>
          </h1>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">
            Transform Your Body
          </p>
        </div>
      </div>

      {/* Search Icon */}
      <div className="ml-6 hidden lg:block">
        <button className={`flex h-10 w-10 items-center justify-center rounded-xl ${theme === "dark" ? "bg-white/5 hover:bg-white/10" : "bg-black/5 hover:bg-black/10"} transition-colors`}>
          <Search className="h-5 w-5 text-gray-400" />
        </button>
      </div>

      {/* Navigation Links */}
      <div className="hidden lg:flex items-center gap-8 ml-auto mr-12">
        <div className="relative group cursor-pointer" onClick={() => setCurrentView("home")}>
          <span className={`text-sm font-semibold ${currentView === "home" ? (theme === "dark" ? "text-white" : "text-black") : "text-gray-400"} group-hover:${theme === "dark" ? "text-white" : "text-black"} transition-colors`}>Home</span>
          {currentView === "home" && (
            <motion.div 
              layoutId="underline"
              className="absolute -bottom-2 left-0 h-0.5 w-full bg-red-600"
            />
          )}
        </div>
        
        <div 
          className="flex items-center gap-1 group cursor-pointer relative"
          onClick={() => setCurrentView("programs")}
        >
          <span className={`text-sm font-semibold ${currentView === "programs" ? (theme === "dark" ? "text-white" : "text-black") : "text-gray-400"} group-hover:${theme === "dark" ? "text-white" : "text-black"} transition-colors`}>Programs</span>
          <ChevronDown className={`h-4 w-4 ${currentView === "programs" ? (theme === "dark" ? "text-white" : "text-black") : "text-gray-400"} group-hover:${theme === "dark" ? "text-white" : "text-black"} transition-colors`} />
          {currentView === "programs" && (
            <motion.div 
              layoutId="underline"
              className="absolute -bottom-2 left-0 h-0.5 w-full bg-red-600"
            />
          )}
        </div>

        <div className="flex items-center gap-1 group cursor-pointer">
          <span className={`text-sm font-semibold text-gray-400 group-hover:${theme === "dark" ? "text-white" : "text-black"} transition-colors`}>Coaching</span>
          <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-white transition-colors" />
        </div>

        <div className="cursor-pointer">
          <span className={`text-sm font-semibold text-gray-400 hover:${theme === "dark" ? "text-white" : "text-black"} transition-colors`}>Membership</span>
        </div>

        <div className="cursor-pointer">
          <span className={`text-sm font-semibold text-gray-400 hover:${theme === "dark" ? "text-white" : "text-black"} transition-colors`}>About Us</span>
        </div>
      </div>

      {/* Auth Buttons & Theme Toggle */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className={`p-2 rounded-full ${theme === "dark" ? "bg-white/5 hover:bg-white/10 text-yellow-400" : "bg-black/5 hover:bg-black/10 text-indigo-600"} transition-all`}
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
        <button 
          onClick={() => setCurrentView("login")}
          className={`px-6 py-2 rounded-full border border-orange-600/50 text-orange-600 text-sm font-bold hover:bg-orange-600/10 transition-all`}
        >
          Login
        </button>
        <button 
          onClick={() => setCurrentView("signup")}
          className="px-6 py-2 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/20 transition-all"
        >
          Sign Up
        </button>
      </div>
    </nav>
  );

  const renderHome = () => (
    <main className="relative min-h-[calc(100vh-96px)] flex flex-col px-6 md:px-12 lg:px-24">
      {/* Hero Content */}
      <div className="flex-grow flex items-center py-12">
        {/* Background Glow */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/20 rounded-full blur-[120px] -z-10" />
        <div className="absolute top-1/2 right-[10%] -translate-y-1/2 w-[400px] h-[400px] bg-orange-600/30 rounded-full blur-[100px] -z-10" />

        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <div className="z-10">
            <motion.h2 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4"
            >
              Achieve Your <br />
              <span className="text-6xl md:text-7xl lg:text-8xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 uppercase drop-shadow-2xl">
                FITNESS GOALS
              </span> <br />
              With FitMaker
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-400 text-sm md:text-base max-w-lg mb-10 leading-relaxed"
            >
              Join The Fitmaker Community And Transform Your Fitness Journey. Our Expert Coaches And Personalized Programs Are Designed To Help You Achieve Your Goals And Exceed Your Expectations. Ready To Make A Change?
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <button 
                onClick={() => setCurrentView("signup")}
                className="px-8 py-4 bg-red-600 rounded-full font-bold text-lg hover:bg-red-700 hover:scale-105 transition-all shadow-lg shadow-red-600/20"
              >
                Start Your Journey
              </button>
              <button className="px-8 py-4 bg-transparent border border-orange-600/50 rounded-full font-bold text-lg hover:bg-orange-600/10 hover:scale-105 transition-all">
                Explore Programs
              </button>
            </motion.div>
          </div>

          {/* Right Content - Athlete & Stats */}
          <div className="relative flex justify-center items-center">
            <div className="absolute w-[80%] aspect-square bg-gradient-to-br from-orange-600/80 to-red-700/80 rounded-full -z-10 blur-sm" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative z-10"
            >
              <img 
                src="https://i.ibb.co/pjsk5QCP/handsome-muscular-blond-male-white-t-shirt-holds-dumbbell-grey-artistic-backgroundk-1.png" 
                alt="Muscular Athlete" 
                className="w-full max-w-[500px] drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)]"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Floating Stat Cards */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute top-[10%] -left-4 md:-left-12 z-20 bg-[#1A1A1A]/80 backdrop-blur-md border border-red-600/30 p-4 rounded-2xl shadow-xl hover:scale-110 transition-transform cursor-default"
            >
              <p className="text-2xl font-bold text-white">+ 80</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">Coaches</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="absolute top-[5%] -right-4 md:-right-12 z-20 bg-[#1A1A1A]/80 backdrop-blur-md border border-red-600/30 p-4 rounded-2xl shadow-xl hover:scale-110 transition-transform cursor-default"
            >
              <p className="text-2xl font-bold text-white">+ 1300</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">Positive Reviews</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              className="absolute bottom-[10%] -left-8 md:-left-16 z-20 bg-[#1A1A1A]/80 backdrop-blur-md border border-red-600/30 p-4 rounded-2xl shadow-xl hover:scale-110 transition-transform cursor-default"
            >
              <p className="text-2xl font-bold text-white">+ 1000</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">Workout Videos</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 }}
              className="absolute bottom-[5%] -right-8 md:-right-16 z-20 bg-[#1A1A1A]/80 backdrop-blur-md border border-red-600/30 p-4 rounded-2xl shadow-xl hover:scale-110 transition-transform cursor-default"
            >
              <p className="text-2xl font-bold text-white">+ 1500</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">Trainers</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats Bar Section */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-16 border-t border-white/5 relative z-10"
      >
        {/* Stat 1 */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left px-4">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-4xl font-bold text-red-600">96%</span>
            <span className="text-sm font-bold text-white uppercase tracking-tight">Client Satisfaction</span>
          </div>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed">
            Our Members Love Their Results And Experience
          </p>
        </div>

        {/* Stat 2 */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left px-4 relative">
          <div className="hidden lg:block absolute left-0 top-0 h-full w-[1px] bg-red-600/50" />
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-4xl font-bold text-orange-600">+5</span>
            <span className="text-sm font-bold text-white uppercase tracking-tight">Years Of Experience</span>
          </div>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed">
            Trust In Our Proven Track Record Of Transforming
          </p>
        </div>

        {/* Stat 3 */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left px-4 relative">
          <div className="hidden lg:block absolute left-0 top-0 h-full w-[1px] bg-red-600/50" />
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-4xl font-bold text-red-600">+800</span>
            <span className="text-sm font-bold text-white uppercase tracking-tight">Active Members</span>
          </div>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed">
            Join Our Thriving Fitness Community
          </p>
        </div>

        {/* Stat 4 */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left px-4 relative">
          <div className="hidden lg:block absolute left-0 top-0 h-full w-[1px] bg-red-600/50" />
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-4xl font-bold text-orange-600">24/7</span>
            <span className="text-sm font-bold text-white uppercase tracking-tight">Support Available</span>
          </div>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed">
            Expert Assistance Whenever You Need It
          </p>
        </div>
      </motion.div>

      {/* Our Services Section */}
      <section className="py-24 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4"
          >
            Our <span className="text-red-600">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base px-4"
          >
            At This Part You Can Easily Access All Of Our Services. Take A Look At Them And Choose Whichever You Want.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Service 1: Losing Weight */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group relative h-[500px] rounded-[32px] overflow-hidden bg-[#1A1A1A] border border-white/5 hover:border-red-600/30 transition-all"
          >
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800" 
              alt="Losing Weight" 
              className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <h3 className="text-2xl font-black text-red-600 mb-2 uppercase italic tracking-tighter">Losing Weight</h3>
              <p className="text-[10px] font-bold text-white uppercase tracking-widest mb-4">Click To Join Our Losing Weight Plans</p>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Achieve Sustainable Weight Loss With Our Customized Programs, Designed To Help You Burn Fat And Build A Healthier, Leaner Body. Start Your Journey To A Fitter You Today.
              </p>
              <button className="flex items-center gap-2 text-sm font-bold text-white group/btn">
                Learn More <span className="text-red-600 group-hover/btn:translate-x-2 transition-transform">→</span>
              </button>
            </div>
          </motion.div>

          {/* Service 2: Building Muscle */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group relative h-[500px] rounded-[32px] overflow-hidden bg-[#1A1A1A] border border-white/5 hover:border-red-600/30 transition-all"
          >
            <img 
              src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=800" 
              alt="Building Muscle" 
              className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <h3 className="text-2xl font-black text-red-600 mb-2 uppercase italic tracking-tighter">Building Muscle</h3>
              <p className="text-[10px] font-bold text-white uppercase tracking-widest mb-4">Click To Join Our Building Muscle Plans</p>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Develop Strength And Define Your Muscles With Tailored Programs Designed To Help You Gain Lean Mass Efficiently. Click On The Button Below And Start Your Journey Right Now.
              </p>
              <button className="flex items-center gap-2 text-sm font-bold text-white group/btn">
                Learn More <span className="text-red-600 group-hover/btn:translate-x-2 transition-transform">→</span>
              </button>
            </div>
          </motion.div>

          {/* Service 3: Training in Home */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="group relative h-[500px] rounded-[32px] overflow-hidden bg-[#1A1A1A] border border-white/5 hover:border-red-600/30 transition-all"
          >
            <img 
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800" 
              alt="Training in Home" 
              className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <h3 className="text-2xl font-black text-red-600 mb-2 uppercase italic tracking-tighter">Training In Home</h3>
              <p className="text-[10px] font-bold text-white uppercase tracking-widest mb-4">Click To See Our Ultimate Home Plans</p>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Stay Fit And Strong With Our Effective Home Workout Plans, Requiring Minimal Equipment. You Can Have Access To A Lot Of Plans By Just Clicking On Learn More!
              </p>
              <button className="flex items-center gap-2 text-sm font-bold text-white group/btn">
                Learn More <span className="text-red-600 group-hover/btn:translate-x-2 transition-transform">→</span>
              </button>
            </div>
          </motion.div>

          {/* Service 4: Gym Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="group relative h-[500px] rounded-[32px] overflow-hidden bg-[#1A1A1A] border border-white/5 hover:border-red-600/30 transition-all"
          >
            <img 
              src="https://images.unsplash.com/photo-1534367507873-d2d7e24959cf?auto=format&fit=crop&q=80&w=800" 
              alt="Gym Plan" 
              className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <h3 className="text-2xl font-black text-red-600 mb-2 uppercase italic tracking-tighter">Gym Plan</h3>
              <p className="text-[10px] font-bold text-white uppercase tracking-widest mb-4">Click, Enter Your Details, Get Your Plan!</p>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Maximize Your Gym Sessions With Structured Plans That Guide You Towards Your Fitness Goals. Get A Personalized Plan Tailored To Your Needs.
              </p>
              <button className="flex items-center gap-2 text-sm font-bold text-white group/btn">
                Learn More <span className="text-red-600 group-hover/btn:translate-x-2 transition-transform">→</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Plans Section */}
      <section className="py-24 relative z-10">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4"
          >
            Our <span className="text-red-600">Plans</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base px-4 mb-10"
          >
            Select The Plan That Suits Your Fitness Goals And Let Our Expert Coaches Guide You Every Step Of The Way.
          </motion.p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-16">
            <div className="bg-[#1A1A1A] p-1 rounded-full border border-white/5 flex items-center">
              <button 
                onClick={() => setBillingCycle("monthly")}
                className={`px-8 py-2 rounded-full text-sm font-bold transition-all ${billingCycle === "monthly" ? "bg-red-600 text-white" : "text-gray-500 hover:text-white"}`}
              >
                Monthly
              </button>
              <button 
                onClick={() => setBillingCycle("annually")}
                className={`px-8 py-2 rounded-full text-sm font-bold transition-all ${billingCycle === "annually" ? "bg-red-600 text-white" : "text-gray-500 hover:text-white"}`}
              >
                Annually
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Pro Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#1A1A1A] rounded-[32px] p-10 border border-orange-600/30 flex flex-col items-center text-center relative group hover:border-orange-600 transition-all"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-6">Package</span>
            <h3 className="text-3xl font-black mb-4 uppercase italic">Pro Plan</h3>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Description</p>
            <p className="text-xs text-gray-400 mb-8 leading-relaxed">
              Our Pro Plan Offers Advanced Workouts And Personalized Nutrition Coaching To Help You Reach Your Goals Faster. Sign Up Right Now!
            </p>
            <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest mb-4">Features</p>
            <ul className="text-xs text-gray-400 space-y-3 mb-10 text-left w-full">
              <li className="flex items-center gap-2">• Access To All Of Our Exercise Videos</li>
              <li className="flex items-center gap-2">• Progress Tracking</li>
              <li className="flex items-center gap-2">• Supportive Online Community</li>
              <li className="flex items-center gap-2">• Advanced, Personalized Workout Plans</li>
              <li className="flex items-center gap-2">• Comprehensive Nutrition Coaching</li>
              <li className="flex items-center gap-2">• Access To Advanced Workout Programs</li>
              <li className="flex items-center gap-2">• Body Composition Analysis</li>
            </ul>
            <div className="mt-auto w-full">
              <div className="flex items-baseline justify-center gap-1 mb-8">
                <span className="text-4xl font-black">{billingCycle === "monthly" ? "99$" : "999$"}</span>
                <span className="text-xs text-gray-500">/USDT</span>
              </div>
              <button className="w-full py-4 bg-orange-600 rounded-2xl font-bold text-lg hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20">
                Choose This Plan
              </button>
            </div>
          </motion.div>

          {/* Custom Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#1A1A1A] rounded-[32px] p-10 border-2 border-red-600 flex flex-col items-center text-center relative group shadow-2xl shadow-red-600/10"
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest">Most Popular</div>
            <span className="text-xs font-bold uppercase tracking-widest text-red-600 mb-6">Package</span>
            <h3 className="text-3xl font-black mb-4 uppercase italic">Custom Plan</h3>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Description</p>
            <p className="text-xs text-gray-400 mb-8 leading-relaxed">
              Experience A Fully Tailored Fitness Experience With Our Custom Plan. Work One-On-One With A Dedicated Trainer To Achieve Your Goals.
            </p>
            <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest mb-4">Features</p>
            <ul className="text-xs text-gray-400 space-y-3 mb-10 text-left w-full">
              <li className="flex items-center gap-2">• Access To All Of Our Exercise Videos</li>
              <li className="flex items-center gap-2">• Progress Tracking</li>
              <li className="flex items-center gap-2">• Supportive Online Community</li>
              <li className="flex items-center gap-2">• Fully Customized Workout And Nutrition Plan</li>
              <li className="flex items-center gap-2">• Weekly Check-Ins With Your Trainer</li>
              <li className="flex items-center gap-2">• Access To All Platform Features</li>
              <li className="flex items-center gap-2">• Exclusive Gear Discounts</li>
            </ul>
            <div className="mt-auto w-full">
              <div className="flex items-baseline justify-center gap-1 mb-8">
                <span className="text-4xl font-black">{billingCycle === "monthly" ? "149$" : "1499$"}</span>
                <span className="text-xs text-gray-500">/USDT</span>
              </div>
              <button className="w-full py-4 bg-red-600 rounded-2xl font-bold text-lg hover:bg-red-700 transition-all shadow-lg shadow-red-600/20">
                Choose This Plan
              </button>
            </div>
          </motion.div>

          {/* Beginner Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-[#1A1A1A] rounded-[32px] p-10 border border-orange-600/30 flex flex-col items-center text-center relative group hover:border-orange-600 transition-all"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-6">Package</span>
            <h3 className="text-3xl font-black mb-4 uppercase italic">Beginner Plan</h3>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Description</p>
            <p className="text-xs text-gray-400 mb-8 leading-relaxed">
              Start Your Fitness Journey With Our Beginner Plan. Build A Strong Foundation With Basic Workouts And Essential Nutrition Guidance.
            </p>
            <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest mb-4">Features</p>
            <ul className="text-xs text-gray-400 space-y-3 mb-10 text-left w-full">
              <li className="flex items-center gap-2">• Access To All Of Our Exercise Videos</li>
              <li className="flex items-center gap-2">• Progress Tracking</li>
              <li className="flex items-center gap-2">• Supportive Online Community</li>
              <li className="flex items-center gap-2">• Personalized Workout Plans</li>
              <li className="flex items-center gap-2">• Basic Nutrition Guidance</li>
              <li className="flex items-center gap-2">• Access To Group Fitness Classes</li>
            </ul>
            <div className="mt-auto w-full">
              <div className="flex items-baseline justify-center gap-1 mb-8">
                <span className="text-4xl font-black">{billingCycle === "monthly" ? "49$" : "499$"}</span>
                <span className="text-xs text-gray-500">/USDT</span>
              </div>
              <button className="w-full py-4 bg-orange-600 rounded-2xl font-bold text-lg hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20">
                Choose This Plan
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Fitness Tools Section */}
      <section className="py-24 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-4"
            >
              Our Fitness <span className="text-red-600">Tools</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-sm md:text-base"
            >
              Access A Variety Of Tools To Help You Reach Your Fitness Goals More Effectively
            </motion.p>
          </div>
          
          <div className="flex flex-col items-end gap-4">
            <div className="flex gap-2">
              <button className="h-10 w-10 rounded-lg border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <ChevronLeft className="h-6 w-6 text-white" />
              </button>
              <button className="h-10 w-10 rounded-lg border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <ChevronRight className="h-6 w-6 text-white" />
              </button>
            </div>
            <div className="flex gap-1">
              <div className="h-1.5 w-12 bg-red-600 rounded-full" />
              <div className="h-1.5 w-12 bg-white/10 rounded-full" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Tool 1: Calorie Calculator */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group bg-[#111111] rounded-3xl p-8 border border-white/5 relative overflow-hidden hover:border-red-600/30 transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 blur-[60px] -z-10" />
            <div className="mb-8 relative">
              <div className="absolute inset-0 bg-red-600/20 blur-2xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="h-24 w-24 mx-auto flex items-center justify-center border-2 border-white/10 rounded-2xl group-hover:border-red-600/50 transition-colors relative z-10">
                <Calculator className="h-12 w-12 text-white group-hover:text-red-600 transition-colors" />
                <div className="absolute -top-2 -right-2 bg-red-600 text-[8px] font-black px-1.5 py-0.5 rounded uppercase">Kcal</div>
              </div>
            </div>
            <h3 className="text-xl font-black text-center mb-8 uppercase italic tracking-tighter group-hover:text-red-600 transition-colors">Calorie Calculator</h3>
            <button className="flex items-center gap-2 text-xs font-bold text-white group/btn mx-auto">
              Learn More <ArrowRight className="h-4 w-4 text-red-600 group-hover/btn:translate-x-2 transition-transform" />
            </button>
          </motion.div>

          {/* Tool 2: BMI Calculator */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group bg-[#111111] rounded-3xl p-8 border border-white/5 relative overflow-hidden hover:border-orange-600/30 transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/5 blur-[60px] -z-10" />
            <div className="mb-8 relative">
              <div className="absolute inset-0 bg-orange-600/20 blur-2xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="h-24 w-24 mx-auto flex items-center justify-center border-2 border-white/10 rounded-2xl group-hover:border-orange-600/50 transition-colors relative z-10">
                <Scale className="h-12 w-12 text-white group-hover:text-orange-600 transition-colors" />
                <div className="absolute -top-2 -right-2 bg-orange-600 text-[8px] font-black px-1.5 py-0.5 rounded uppercase">BMI</div>
              </div>
            </div>
            <h3 className="text-xl font-black text-center mb-8 uppercase italic tracking-tighter group-hover:text-orange-600 transition-colors">BMI Calculator</h3>
            <button className="flex items-center gap-2 text-xs font-bold text-white group/btn mx-auto">
              Learn More <ArrowRight className="h-4 w-4 text-orange-600 group-hover/btn:translate-x-2 transition-transform" />
            </button>
          </motion.div>

          {/* Tool 3: Macronutrient Calculator */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group bg-[#111111] rounded-3xl p-8 border border-white/5 relative overflow-hidden hover:border-red-600/30 transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 blur-[60px] -z-10" />
            <div className="mb-8 relative">
              <div className="absolute inset-0 bg-red-600/20 blur-2xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="h-24 w-24 mx-auto flex items-center justify-center border-2 border-white/10 rounded-2xl group-hover:border-red-600/50 transition-colors relative z-10">
                <Salad className="h-12 w-12 text-white group-hover:text-red-600 transition-colors" />
              </div>
            </div>
            <h3 className="text-xl font-black text-center mb-8 uppercase italic tracking-tighter group-hover:text-red-600 transition-colors">Macronutrient Calculator</h3>
            <button className="flex items-center gap-2 text-xs font-bold text-white group/btn mx-auto">
              Learn More <ArrowRight className="h-4 w-4 text-red-600 group-hover/btn:translate-x-2 transition-transform" />
            </button>
          </motion.div>

          {/* Tool 4: Goal Setting Tool */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="group bg-[#111111] rounded-3xl p-8 border border-white/5 relative overflow-hidden hover:border-orange-600/30 transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/5 blur-[60px] -z-10" />
            <div className="mb-8 relative">
              <div className="absolute inset-0 bg-orange-600/20 blur-2xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="h-24 w-24 mx-auto flex items-center justify-center border-2 border-white/10 rounded-2xl group-hover:border-orange-600/50 transition-colors relative z-10">
                <Target className="h-12 w-12 text-white group-hover:text-orange-600 transition-colors" />
              </div>
            </div>
            <h3 className="text-xl font-black text-center mb-8 uppercase italic tracking-tighter group-hover:text-orange-600 transition-colors">Goal Setting Tool</h3>
            <button className="flex items-center gap-2 text-xs font-bold text-white group/btn mx-auto">
              Learn More <ArrowRight className="h-4 w-4 text-orange-600 group-hover/btn:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 relative z-10 overflow-hidden">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4"
          >
            What Our <span className="text-red-600">Customers Say</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base px-4"
          >
            At This Part You Can See Few Of The Many Positive Reviews Of Our Customers.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-center max-w-7xl mx-auto px-4">
          {/* Main Testimonial Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent z-10" />
            <img 
              src="https://i.ibb.co/zhgSQcLV/side-view-fit-man-posing-while-wearing-tank-top-with-crossed-arms-1.png" 
              alt="Steven Haward" 
              className="w-full h-auto object-cover rounded-3xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Testimonial Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-red-950/40 backdrop-blur-xl border border-red-600/20 p-8 md:p-12 rounded-[40px] relative"
          >
            <Quote className="absolute top-8 right-8 h-16 w-16 text-red-600/20 fill-red-600/20" />
            <div className="relative z-10">
              <h3 className="text-2xl font-black mb-1">Steven Haward</h3>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-8">Our Trainer</p>
              <p className="text-sm text-gray-300 leading-relaxed italic">
                "I've Been Using Fitmaker For The Past Three Months, And I'm Genuinely Impressed. The Website Is Easy To Navigate, And Everything Is Laid Out Clearly. I Purchased The Premium Plan, And The Personalized Coaching Has Been A Game-Changer For Me. My Coach Is Incredibly Supportive And Always Available To Answer My Questions. The Weekly Video Sessions Keep Me Motivated, And The Custom Meal Plans Have Helped Me Stay On Track With My Goals. Highly Recommended For Anyone Serious About Their Fitness Journey!"
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Meet Our Trainers Section */}
      <section className="py-24 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 px-4">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`text-4xl md:text-5xl font-black mb-4 ${theme === "dark" ? "text-white" : "text-black"}`}
            >
              Meet Our <span className="text-red-600">Trainers</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-sm md:text-base"
            >
              At This Part You Can See Few Of The Many Positive Reviews Of Our Customers.
            </motion.p>
          </div>
          
          <div className="flex flex-col items-end gap-4">
            <div className="flex gap-2">
              <button className={`h-10 w-10 rounded-lg border ${theme === "dark" ? "border-white/10" : "border-black/10"} flex items-center justify-center hover:bg-white/5 transition-colors`}>
                <ChevronLeft className={`h-6 w-6 ${theme === "dark" ? "text-white" : "text-black"}`} />
              </button>
              <button className={`h-10 w-10 rounded-lg border ${theme === "dark" ? "border-white/10" : "border-black/10"} flex items-center justify-center hover:bg-white/5 transition-colors`}>
                <ChevronRight className={`h-6 w-6 ${theme === "dark" ? "text-white" : "text-black"}`} />
              </button>
            </div>
            <div className="flex gap-1">
              <div className="h-1.5 w-4 bg-white/10 rounded-full" />
              <div className="h-1.5 w-4 bg-white/10 rounded-full" />
              <div className="h-1.5 w-8 bg-red-600 rounded-full" />
              <div className="h-1.5 w-4 bg-white/10 rounded-full" />
              <div className="h-1.5 w-4 bg-white/10 rounded-full" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
          {[
            { name: "Sam Cole", img: "https://i.ibb.co/zhgSQcLV/side-view-fit-man-posing-while-wearing-tank-top-with-crossed-arms-1.png" },
            { name: "Michael Harris", img: "https://i.ibb.co/p6GVKQdv/Frame-370.png" },
            { name: "John Anderson", img: "https://i.ibb.co/Xrzc2kMy/Frame-371.png" },
            { name: "Tom Blake", img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=800" }
          ].map((trainer, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`group relative h-[450px] rounded-3xl overflow-hidden ${theme === "dark" ? "bg-[#1A1A1A]" : "bg-gray-100"} border border-white/5 hover:border-red-600/30 transition-all`}
            >
              <div className="absolute inset-0 z-0 flex items-center justify-center opacity-10 pointer-events-none">
                <span className="text-6xl font-black uppercase italic italic whitespace-nowrap rotate-[-90deg] tracking-tighter text-red-600">FITMAKER TRAINER</span>
              </div>
              <img 
                src={trainer.img} 
                alt={trainer.name} 
                className="absolute inset-0 w-full h-full object-cover z-10 group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-20" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-30">
                <h3 className="text-2xl font-black text-white mb-1 uppercase italic tracking-tighter">{trainer.name}</h3>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Personal Trainer</p>
                <button className="flex items-center gap-2 text-xs font-bold text-white group/btn">
                  Learn More <ArrowRight className="h-4 w-4 text-red-600 group-hover/btn:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Blog Posts Section */}
      <section className="py-24 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 px-4">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`text-4xl md:text-5xl font-black mb-4 ${theme === "dark" ? "text-white" : "text-black"}`}
            >
              Fitmaker <span className="text-red-600">Blog Posts</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-sm md:text-base"
            >
              Discover Essential Tips To Maximize Your Workout Results And Reach Your Fitness Goals Faster.
            </motion.p>
          </div>
          
          <div className="flex flex-col items-end gap-4">
            <div className="flex gap-2">
              <button className={`h-10 w-10 rounded-lg border ${theme === "dark" ? "border-white/10" : "border-black/10"} flex items-center justify-center hover:bg-white/5 transition-colors`}>
                <ChevronLeft className={`h-6 w-6 ${theme === "dark" ? "text-white" : "text-black"}`} />
              </button>
              <button className={`h-10 w-10 rounded-lg border ${theme === "dark" ? "border-white/10" : "border-black/10"} flex items-center justify-center hover:bg-white/5 transition-colors`}>
                <ChevronRight className={`h-6 w-6 ${theme === "dark" ? "text-white" : "text-black"}`} />
              </button>
            </div>
            <div className="flex gap-1">
              <div className="h-1.5 w-4 bg-white/10 rounded-full" />
              <div className="h-1.5 w-8 bg-red-600 rounded-full" />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 px-4">
          {/* Featured Post */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative h-[600px] rounded-[32px] overflow-hidden border border-white/5 hover:border-red-600/30 transition-all"
          >
            <img 
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=1200" 
              alt="Building Muscle" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
              <h3 className="text-3xl md:text-4xl font-black text-white mb-6 uppercase italic tracking-tighter leading-tight">5 Essential Exercises <br /> For Building Muscle</h3>
              <div className="flex flex-wrap items-center gap-6 mb-8">
                <div className="flex items-center gap-2 text-gray-400">
                  <Calendar className="h-4 w-4 text-red-600" />
                  <span className="text-xs font-bold uppercase tracking-widest">August 14</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <Dumbbell className="h-4 w-4 text-red-600" />
                  <span className="text-xs font-bold uppercase tracking-widest">Strength Training</span>
                </div>
              </div>
              <button className="flex items-center gap-2 text-sm font-bold text-white group/btn">
                Learn More <ArrowRight className="h-5 w-5 text-red-600 group-hover/btn:translate-x-2 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Grid of Smaller Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "The Ultimate Guide To A Balanced Diet", category: "Nutrition", img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=600" },
              { title: "The Benefits Of HIIT Training", category: "Cardio", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=600" },
              { title: "Home Workouts For Busy People", category: "Home Workouts", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=600" },
              { title: "How To Always Stay Motivated", category: "Motivation", img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=600" }
            ].map((post, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative h-[287px] rounded-[32px] overflow-hidden border border-white/5 hover:border-red-600/30 transition-all"
              >
                <img 
                  src={post.img} 
                  alt={post.title} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="text-lg font-black text-white mb-4 uppercase italic tracking-tighter leading-tight">{post.title}</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Layout className="h-3 w-3 text-red-600" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">{post.category}</span>
                    </div>
                    <button className="flex items-center gap-1 text-[10px] font-bold text-white group/btn">
                      Learn More <ArrowRight className="h-3 w-3 text-red-600 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <button className="px-8 py-3 rounded-full border border-red-600 text-red-600 font-bold hover:bg-red-600 hover:text-white transition-all flex items-center gap-2 mx-auto">
            View All <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 relative z-10 max-w-5xl mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-4xl md:text-5xl font-black mb-16 text-center ${theme === "dark" ? "text-white" : "text-black"}`}
        >
          FAQ
        </motion.h2>

        <div className="space-y-4">
          {[
            {
              q: "What Is FitMaker And How Can It Help Me Reach Your Fitness Goals?",
              a: "FitMaker Is An Online Fitness Platform That Offers Personalized Workout Plans, Expert Coaching, And Comprehensive Nutritional Guidance. Whether You're Looking To Lose Weight, Build Muscle, Or Simply Stay Fit, Our Tailored Programs And Community Support Will Help You Achieve Your Fitness Goals."
            },
            {
              q: "How Do I Get Started With A Workout Plan On FitMaker?",
              a: "Getting started is easy! Simply sign up for an account, choose a plan that fits your needs, and our expert trainers will guide you through the initial setup and assessment process."
            },
            {
              q: "What Is Included In The Custom Plan?",
              a: "The Custom Plan includes 1-on-1 coaching, personalized workout routines, custom meal plans, weekly video check-ins, and 24/7 support from your dedicated trainer."
            },
            {
              q: "Can I Change My Plan After Signing Up?",
              a: "Yes, you can upgrade or downgrade your plan at any time through your account settings. Changes will be reflected in your next billing cycle."
            },
            {
              q: "What Kind Of Support Can I Expect From My Trainer?",
              a: "You can expect professional guidance, motivation, form correction via video, nutritional advice, and regular progress reviews to ensure you're on the right track."
            }
          ].map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                activeFaq === idx 
                  ? "border-red-600 bg-red-600/5 shadow-lg shadow-red-600/5" 
                  : `border-orange-900/30 ${theme === "dark" ? "bg-white/5" : "bg-black/5"} hover:border-orange-600/50`
              }`}
            >
              <button 
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full px-8 py-6 flex items-center justify-between text-left group"
              >
                <span className={`text-sm md:text-base font-bold uppercase tracking-tight transition-colors ${
                  activeFaq === idx ? "text-red-600" : (theme === "dark" ? "text-white" : "text-black")
                }`}>
                  {faq.q}
                </span>
                <div className={`h-8 w-8 rounded-lg flex items-center justify-center transition-all ${
                  activeFaq === idx ? "bg-red-600 text-white rotate-180" : "bg-white/5 text-gray-500"
                }`}>
                  <ChevronDown className="h-5 w-5" />
                </div>
              </button>
              
              <AnimatePresence>
                {activeFaq === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-8 pb-8">
                      <p className="text-sm text-gray-400 leading-relaxed max-w-4xl">
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-20 border-t ${theme === "dark" ? "bg-[#0A0A0A] border-white/5" : "bg-gray-100 border-black/5"} transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-md bg-red-600 shadow-lg shadow-red-600/20" />
                <div className="flex flex-col">
                  <h1 className={`text-xl font-bold tracking-tight leading-none ${theme === "dark" ? "text-white" : "text-black"}`}>
                    Fit<span className="text-red-600">Maker</span>
                  </h1>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">
                    Transform Your Body
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed mb-8 max-w-md">
                Transform Your Body with FitMaker, Your Trusted Partner in Fitness. With Over <span className="text-red-600 font-bold">5 Years</span> of Experience, We Offer Expert Coaching, Tailored Workout Plans, and Comprehensive Nutritional Guidance. <span className="text-orange-600 font-bold">Join Our Community</span> and Start Your Journey Towards a Healthier, Stronger You. Ready to Make a Change?
              </p>
              <div className="flex gap-6">
                <a href="#" className="h-10 w-10 rounded-xl border border-white/10 flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition-all group">
                  <Facebook className={`h-5 w-5 ${theme === "dark" ? "text-white" : "text-black"} group-hover:text-white`} />
                </a>
                <a href="#" className="h-10 w-10 rounded-xl border border-white/10 flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition-all group">
                  <Instagram className={`h-5 w-5 ${theme === "dark" ? "text-white" : "text-black"} group-hover:text-white`} />
                </a>
                <a href="#" className="h-10 w-10 rounded-xl border border-white/10 flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition-all group">
                  <Twitter className={`h-5 w-5 ${theme === "dark" ? "text-white" : "text-black"} group-hover:text-white`} />
                </a>
                <a href="#" className="h-10 w-10 rounded-xl border border-white/10 flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition-all group">
                  <Youtube className={`h-5 w-5 ${theme === "dark" ? "text-white" : "text-black"} group-hover:text-white`} />
                </a>
              </div>
            </div>

            {/* Links Sections */}
            <div>
              <h4 className="text-red-600 font-black uppercase tracking-widest text-sm mb-8 italic">Company</h4>
              <ul className="space-y-4">
                {["About Us", "Our Services", "Careers", "Blog", "Testimonial", "Contact Us"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-500 hover:text-red-600 transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-red-600 font-black uppercase tracking-widest text-sm mb-8 italic">Resources</h4>
              <ul className="space-y-4">
                {["Fitness Tools", "Workout Videos", "Nutrition Guides", "FAQ", "Success Stories", "Membership"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-500 hover:text-red-600 transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-red-600 font-black uppercase tracking-widest text-sm mb-8 italic">Programs</h4>
              <ul className="space-y-4">
                {["Weight Loss", "Building Muscles", "Home Workout", "Gym Plan", "Our Plans", "Fitness Group"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-500 hover:text-red-600 transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Section */}
            <div className="lg:col-span-1">
              <h4 className="text-orange-600 font-black uppercase tracking-widest text-sm mb-8 italic">Contact Us</h4>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl border border-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-red-600" />
                  </div>
                  <p className="text-sm text-gray-500 leading-tight">Usa - Washington DC</p>
                </li>
                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl border border-white/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-red-600" />
                  </div>
                  <p className="text-sm text-gray-500 leading-tight">1234-56789</p>
                </li>
                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl border border-white/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-red-600" />
                  </div>
                  <p className="text-sm text-gray-500 leading-tight break-all">Fitmaker@Gmail.Com</p>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-600">© 2026 FitMaker. All Rights Reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="text-xs text-gray-600 hover:text-red-600 transition-colors">Privacy Policy</a>
              <a href="#" className="text-xs text-gray-600 hover:text-red-600 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );

  const renderLogin = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="min-h-[calc(100vh-96px)] flex items-center justify-center p-6"
    >
      <div className="w-full max-w-md bg-[#1A1A1A] rounded-3xl p-8 border border-white/5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-3xl -z-10" />
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
          <p className="text-gray-400 text-sm">Enter your credentials to access your account</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input 
                type="email" 
                placeholder="name@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Password</label>
              <button 
                onClick={() => setCurrentView("forgot-password")}
                className="text-xs font-bold text-red-600 hover:text-red-500 transition-colors"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-12 focus:outline-none focus:border-red-600 transition-colors"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <button className="w-full bg-red-600 py-4 rounded-2xl font-bold text-lg hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 mt-4">
            Sign In
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Don't have an account?{" "}
            <button 
              onClick={() => setCurrentView("signup")}
              className="text-white font-bold hover:text-red-600 transition-colors"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </motion.div>
  );

  const renderSignup = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="min-h-[calc(100vh-96px)] flex items-center justify-center p-6"
    >
      <div className="w-full max-w-md bg-[#1A1A1A] rounded-3xl p-8 border border-white/5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-orange-600/10 blur-3xl -z-10" />
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Create Account</h2>
          <p className="text-gray-400 text-sm">Join the FitMaker community today</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input 
                type="text" 
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input 
                type="email" 
                placeholder="name@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-12 focus:outline-none focus:border-red-600 transition-colors"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 px-1">
            <input type="checkbox" className="accent-red-600" id="terms" />
            <label htmlFor="terms" className="text-xs text-gray-400">
              I agree to the <span className="text-white cursor-pointer hover:underline">Terms of Service</span> and <span className="text-white cursor-pointer hover:underline">Privacy Policy</span>
            </label>
          </div>

          <button className="w-full bg-red-600 py-4 rounded-2xl font-bold text-lg hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 mt-4">
            Create Account
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Already have an account?{" "}
            <button 
              onClick={() => setCurrentView("login")}
              className="text-white font-bold hover:text-red-600 transition-colors"
            >
              Log In
            </button>
          </p>
        </div>
      </div>
    </motion.div>
  );

  const renderForgotPassword = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="min-h-[calc(100vh-96px)] flex items-center justify-center p-6"
    >
      <div className="w-full max-w-md bg-[#1A1A1A] rounded-3xl p-8 border border-white/5 shadow-2xl relative overflow-hidden">
        <button 
          onClick={() => setCurrentView("login")}
          className="absolute top-8 left-8 text-gray-500 hover:text-white transition-colors flex items-center gap-2 text-sm font-bold"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <div className="text-center mb-8 mt-8">
          <h2 className="text-3xl font-bold mb-2">Reset Password</h2>
          <p className="text-gray-400 text-sm">Enter your email and we'll send you a reset link</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input 
                type="email" 
                placeholder="name@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-red-600 transition-colors"
              />
            </div>
          </div>

          <button className="w-full bg-red-600 py-4 rounded-2xl font-bold text-lg hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 mt-4">
            Send Reset Link
          </button>
        </form>
      </div>
    </motion.div>
  );

  const renderPrograms = () => {
    const chartData = workoutLogs
      .filter(log => log.exercise === newLog.exercise)
      .map(log => ({
        date: log.date,
        weight: log.weight,
        volume: log.sets * log.reps * log.weight
      }))
      .reverse();

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-[calc(100vh-96px)] p-6 md:p-12 lg:px-24"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-black uppercase italic italic mb-2">Workout <span className="text-red-600">Tracker</span></h2>
              <p className="text-gray-400">Log your progress and visualize your gains</p>
            </div>
            <div className="flex gap-4">
              <div className="bg-[#1A1A1A] p-4 rounded-2xl border border-white/5 flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-red-600/20 flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">Total Volume</p>
                  <p className="text-xl font-bold">
                    {workoutLogs.reduce((acc, log) => acc + (log.sets * log.reps * log.weight), 0).toLocaleString()} kg
                  </p>
                </div>
              </div>
              <div className="bg-[#1A1A1A] p-4 rounded-2xl border border-white/5 flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-orange-600/20 flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">Total Workouts</p>
                  <p className="text-xl font-bold">{new Set(workoutLogs.map(l => l.date)).size}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Log Form */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-[#1A1A1A] rounded-3xl p-8 border border-white/5">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Plus className="h-5 w-5 text-red-600" /> Log Exercise
                </h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Exercise Name</label>
                    <select 
                      value={newLog.exercise}
                      onChange={(e) => setNewLog({...newLog, exercise: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-red-600 transition-colors appearance-none"
                    >
                      <option value="Bench Press">Bench Press</option>
                      <option value="Squat">Squat</option>
                      <option value="Deadlift">Deadlift</option>
                      <option value="Overhead Press">Overhead Press</option>
                      <option value="Barbell Row">Barbell Row</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Sets</label>
                      <input 
                        type="number" 
                        value={newLog.sets}
                        onChange={(e) => setNewLog({...newLog, sets: parseInt(e.target.value) || 0})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-red-600 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Reps</label>
                      <input 
                        type="number" 
                        value={newLog.reps}
                        onChange={(e) => setNewLog({...newLog, reps: parseInt(e.target.value) || 0})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-red-600 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Weight (kg)</label>
                      <input 
                        type="number" 
                        step="0.5"
                        value={newLog.weight}
                        onChange={(e) => setNewLog({...newLog, weight: parseFloat(e.target.value) || 0})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-red-600 transition-colors"
                      />
                    </div>
                  </div>
                  <button 
                    onClick={addLog}
                    className="w-full bg-red-600 py-4 rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 flex items-center justify-center gap-2"
                  >
                    <Save className="h-5 w-5" /> Save Workout
                  </button>
                </div>
              </div>

              {/* History List */}
              <div className="bg-[#1A1A1A] rounded-3xl p-8 border border-white/5 max-h-[400px] overflow-y-auto custom-scrollbar">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2 sticky top-0 bg-[#1A1A1A] py-2">
                  <Dumbbell className="h-5 w-5 text-orange-600" /> Recent History
                </h3>
                <div className="space-y-4">
                  {workoutLogs.map((log) => (
                    <div key={log.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 group">
                      <div>
                        <p className="font-bold text-sm">{log.exercise}</p>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest">{log.date}</p>
                        <p className="text-xs text-gray-400 mt-1">{log.sets} x {log.reps} @ {log.weight}kg</p>
                      </div>
                      <button 
                        onClick={() => deleteLog(log.id)}
                        className="p-2 text-gray-500 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Progress Visualization */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-[#1A1A1A] rounded-3xl p-8 border border-white/5 h-[450px]">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-bold">Weight Progress: {newLog.exercise}</h3>
                  <div className="flex gap-2">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-red-600" />
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest">Weight (kg)</span>
                    </div>
                  </div>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                      <XAxis 
                        dataKey="date" 
                        stroke="#666" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        tickFormatter={(val) => val.split('-').slice(1).join('/')}
                      />
                      <YAxis 
                        stroke="#666" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        domain={['dataMin - 5', 'dataMax + 5']}
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #333', borderRadius: '12px' }}
                        itemStyle={{ color: '#fff', fontSize: '12px' }}
                        labelStyle={{ color: '#666', fontSize: '10px', marginBottom: '4px' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="weight" 
                        stroke="#dc2626" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorWeight)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-[#1A1A1A] rounded-3xl p-8 border border-white/5 h-[350px]">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-bold">Volume Progress: {newLog.exercise}</h3>
                  <div className="flex gap-2">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-orange-600" />
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest">Volume (Sets*Reps*Weight)</span>
                    </div>
                  </div>
                </div>
                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                      <XAxis 
                        dataKey="date" 
                        stroke="#666" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        tickFormatter={(val) => val.split('-').slice(1).join('/')}
                      />
                      <YAxis 
                        stroke="#666" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #333', borderRadius: '12px' }}
                        itemStyle={{ color: '#fff', fontSize: '12px' }}
                        labelStyle={{ color: '#666', fontSize: '10px', marginBottom: '4px' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="volume" 
                        stroke="#ea580c" 
                        strokeWidth={3}
                        dot={{ fill: '#ea580c', strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className={`min-h-screen ${theme === "dark" ? "bg-[#0F0F0F] text-white" : "bg-gray-50 text-black"} font-sans transition-colors duration-300 selection:bg-red-600 overflow-x-hidden`}>
      {renderNavbar()}
      
      <AnimatePresence mode="wait">
        {currentView === "home" && renderHome()}
        {currentView === "login" && renderLogin()}
        {currentView === "signup" && renderSignup()}
        {currentView === "forgot-password" && renderForgotPassword()}
        {currentView === "programs" && renderPrograms()}
      </AnimatePresence>

      {/* Footer (Optional but good for interactivity) */}
      <footer className="py-12 px-6 md:px-12 border-t border-white/5 bg-[#0F0F0F] text-center">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded bg-red-600" />
            <span className="text-lg font-bold">FitMaker</span>
          </div>
          <div className="flex gap-8 text-sm text-gray-500">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Use</span>
            <span className="hover:text-white cursor-pointer transition-colors">Cookies</span>
          </div>
          <p className="text-xs text-gray-600">© 2026 FitMaker. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
