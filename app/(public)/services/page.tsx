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
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Brain,
    title: "AI Solutions",
    description:
      "Leverage cutting-edge machine learning and intelligent automation to streamline operations, enhance decision-making, and unlock new possibilities for your business.",
    href: "/services/ai-solutions",
    color: "from-purple-500 to-pink-500",
    features: [
      "Custom ML model development",
      "Process automation & RPA",
      "Predictive analytics",
      "Natural language processing",
      "Computer vision solutions",
      "AI strategy consulting",
    ],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Protect your digital assets with enterprise-grade security solutions, comprehensive threat detection, and compliance management tailored to your industry.",
    href: "/services/cybersecurity",
    color: "from-blue-500 to-cyan-500",
    features: [
      "Vulnerability assessments",
      "Penetration testing",
      "Security audits",
      "Compliance management",
      "Incident response",
      "Security training",
    ],
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description:
      "Drive sustainable growth with data-driven marketing strategies, targeted campaigns, and comprehensive analytics that deliver measurable ROI.",
    href: "/services/digital-marketing",
    color: "from-green-500 to-emerald-500",
    features: [
      "PPC & paid advertising",
      "Social media marketing",
      "Content marketing",
      "Email automation",
      "Conversion optimization",
      "Marketing analytics",
    ],
  },
  {
    icon: Code,
    title: "Web Development",
    description:
      "Build modern, scalable web applications with cutting-edge technologies, exceptional user experiences, and performance optimization.",
    href: "/services/web-development",
    color: "from-orange-500 to-red-500",
    features: [
      "Custom web applications",
      "E-commerce platforms",
      "Progressive web apps",
      "API development",
      "UI/UX design",
      "Performance optimization",
    ],
  },
  {
    icon: Search,
    title: "SEO & Analytics",
    description:
      "Dominate search rankings and gain actionable insights with advanced SEO strategies, technical optimization, and comprehensive analytics.",
    href: "/services/seo-analytics",
    color: "from-yellow-500 to-orange-500",
    features: [
      "Technical SEO audits",
      "Keyword research",
      "On-page optimization",
      "Link building",
      "Local SEO",
      "Analytics setup",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud Services",
    description:
      "Scale your infrastructure with reliable cloud solutions, seamless migration services, and expert managed cloud operations.",
    href: "/services/cloud-services",
    color: "from-indigo-500 to-purple-500",
    features: [
      "Cloud architecture",
      "Migration services",
      "DevOps & CI/CD",
      "Infrastructure management",
      "Cost optimization",
      "Multi-cloud strategy",
    ],
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Our Services
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-balance">
            Comprehensive Solutions for{" "}
            <span className="gradient-text">Digital Excellence</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            From AI-powered automation to bulletproof security, we provide
            end-to-end solutions that drive measurable results for your business.
          </p>
        </motion.div>

        {/* Services List */}
        <div className="space-y-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div
                className={`relative rounded-2xl bg-card border border-border overflow-hidden hover:shadow-xl transition-shadow ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="grid lg:grid-cols-2 gap-8 p-8">
                  {/* Content */}
                  <div
                    className={`flex flex-col justify-center ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <div
                      className={cn(
                        "size-14 rounded-xl bg-gradient-to-br flex items-center justify-center mb-6",
                        service.color
                      )}
                    >
                      <service.icon className="size-7 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold mb-4">{service.title}</h2>
                    <p className="text-muted-foreground mb-6">
                      {service.description}
                    </p>
                    <Link href={service.href}>
                      <Button className="gradient-primary text-primary-foreground w-fit">
                        Learn More
                        <ArrowRight className="ml-2 size-4" />
                      </Button>
                    </Link>
                  </div>

                  {/* Features */}
                  <div
                    className={`flex flex-col justify-center ${
                      index % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="p-6 rounded-xl bg-secondary/50">
                      <h3 className="font-semibold mb-4">Key Features</h3>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-primary shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover Effect */}
                <div
                  className={cn(
                    "absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 bg-gradient-to-br pointer-events-none",
                    service.color
                  )}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="p-12 rounded-2xl bg-card border border-border">
            <h2 className="text-2xl font-bold mb-4">
              Not sure which service you need?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Schedule a free consultation with our experts. We&apos;ll analyze your
              needs and recommend the best solutions for your business.
            </p>
            <Link href="/schedule-audit">
              <Button size="lg" className="gradient-primary text-primary-foreground">
                Get Free Consultation
                <ArrowRight className="ml-2 size-5" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
