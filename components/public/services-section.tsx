"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  Brain,
  Shield,
  TrendingUp,
  Code,
  Search,
  Cloud,
  ArrowRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Brain,
    title: "AI Solutions",
    description:
      "Leverage cutting-edge machine learning and intelligent automation to streamline operations and unlock new possibilities.",
    href: "/services/ai-solutions",
    color: "from-purple-500 to-pink-500",
    features: ["Machine Learning", "Process Automation", "Predictive Analytics"],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Protect your digital assets with enterprise-grade security solutions, threat detection, and compliance management.",
    href: "/services/cybersecurity",
    color: "from-blue-500 to-cyan-500",
    features: ["Threat Detection", "Compliance", "Penetration Testing"],
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description:
      "Drive growth with data-driven marketing strategies, targeted campaigns, and comprehensive analytics.",
    href: "/services/digital-marketing",
    color: "from-green-500 to-emerald-500",
    features: ["PPC Campaigns", "Social Media", "Content Marketing"],
  },
  {
    icon: Code,
    title: "Web Development",
    description:
      "Build modern, scalable web applications with cutting-edge technologies and exceptional user experiences.",
    href: "/services/web-development",
    color: "from-orange-500 to-red-500",
    features: ["Custom Development", "E-commerce", "Web Apps"],
  },
  {
    icon: Search,
    title: "SEO & Analytics",
    description:
      "Dominate search rankings and gain actionable insights with advanced SEO strategies and comprehensive analytics.",
    href: "/services/seo-analytics",
    color: "from-yellow-500 to-orange-500",
    features: ["Technical SEO", "Keyword Research", "Performance Tracking"],
  },
  {
    icon: Cloud,
    title: "Cloud Services",
    description:
      "Scale your infrastructure with reliable cloud solutions, migration services, and managed cloud operations.",
    href: "/services/cloud-services",
    color: "from-indigo-500 to-purple-500",
    features: ["Cloud Migration", "DevOps", "Infrastructure Management"],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export function ServicesSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[800px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Our Services
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-balance">
            Comprehensive Solutions for{" "}
            <span className="gradient-text">Digital Excellence</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            From AI-powered automation to bulletproof security, we provide
            end-to-end solutions that drive measurable results for your business.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants}>
              <Link href={service.href} className="block h-full group">
                <div className="relative h-full p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 overflow-hidden">
                  {/* Hover Glow Effect */}
                  <div
                    className={cn(
                      "absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br",
                      service.color
                    )}
                  />

                  {/* Icon */}
                  <div
                    className={cn(
                      "relative size-14 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4",
                      service.color
                    )}
                  >
                    <service.icon className="size-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 text-xs rounded-md bg-secondary text-secondary-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Arrow */}
                  <div className="flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more
                    <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
