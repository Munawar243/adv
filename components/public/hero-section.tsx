"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Play, Shield, Sparkles, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  { value: "500+", label: "Clients Served" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "$50M+", label: "Revenue Generated" },
  { value: "24/7", label: "Support Available" },
]

const floatingCards = [
  { icon: Shield, label: "Cybersecurity", color: "from-blue-500 to-cyan-500" },
  { icon: Sparkles, label: "AI Solutions", color: "from-purple-500 to-pink-500" },
  { icon: TrendingUp, label: "Marketing", color: "from-green-500 to-emerald-500" },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />
        <div className="absolute top-1/4 left-1/4 size-96 rounded-full bg-primary/10 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 size-96 rounded-full bg-accent/10 blur-3xl animate-pulse delay-1000" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px),
              linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <Sparkles className="size-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                AI-Powered Digital Excellence
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance"
            >
              Transform Your Business with{" "}
              <span className="gradient-text">Intelligent Solutions</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 text-pretty"
            >
              Unlock the power of AI, fortify your digital presence with
              enterprise-grade cybersecurity, and accelerate growth with
              data-driven marketing strategies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link href="/schedule-audit">
                <Button
                  size="lg"
                  className="gradient-primary text-primary-foreground hover:opacity-90 glow-primary w-full sm:w-auto"
                >
                  Schedule Free Audit
                  <ArrowRight className="ml-2 size-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="group w-full sm:w-auto"
              >
                <Play className="mr-2 size-5 group-hover:text-primary transition-colors" />
                Watch Demo
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="text-center lg:text-left"
                >
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            {/* Central Glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="size-64 rounded-full gradient-primary opacity-20 blur-3xl" />
            </div>

            {/* Floating Cards */}
            <div className="relative h-[500px]">
              {floatingCards.map((card, index) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.2, type: "spring" }}
                  className="absolute glass rounded-2xl p-6 shadow-xl"
                  style={{
                    top: index === 0 ? "10%" : index === 1 ? "40%" : "70%",
                    left: index === 0 ? "20%" : index === 1 ? "50%" : "15%",
                    animation: `float ${3 + index * 0.5}s ease-in-out infinite`,
                    animationDelay: `${index * 0.5}s`,
                  }}
                >
                  <div
                    className={`size-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-3`}
                  >
                    <card.icon className="size-6 text-white" />
                  </div>
                  <p className="font-semibold">{card.label}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Enterprise-grade solutions
                  </p>
                </motion.div>
              ))}

              {/* Connecting Lines */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 500 500"
              >
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, delay: 1.5 }}
                  d="M150 100 Q250 250 350 200 Q450 150 300 350"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  className="opacity-30"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--primary)" />
                    <stop offset="100%" stopColor="var(--accent)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1 h-2 rounded-full bg-muted-foreground"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
