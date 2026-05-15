"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Code, ArrowLeft, CheckCircle, Globe, ShoppingCart, Smartphone, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: Globe,
    title: "Custom Web Applications",
    description: "Bespoke web solutions built with modern frameworks like Next.js, React, and Node.js for optimal performance."
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description: "Full-featured online stores with seamless checkout, inventory management, and payment integration."
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description: "Beautiful, mobile-first designs that provide exceptional user experiences across all devices."
  },
  {
    icon: Layers,
    title: "API Development",
    description: "Robust backend APIs and integrations that power your applications and connect your systems."
  }
]

const benefits = [
  "Modern tech stack for scalability",
  "SEO-optimized architecture",
  "99.9% uptime guarantee",
  "Ongoing maintenance and support",
  "Security best practices built-in",
  "Performance optimized code"
]

export default function WebDevelopmentPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 size-[600px] rounded-full bg-orange-500/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 size-[400px] rounded-full bg-red-500/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/services">
            <Button variant="ghost" className="mb-8 gap-2">
              <ArrowLeft className="size-4" />
              Back to Services
            </Button>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="size-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-6">
              <Code className="size-8 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Modern{" "}
              <span className="gradient-text">Web Development</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Build powerful, scalable web applications with cutting-edge 
              technologies and exceptional user experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/schedule-audit">
                <Button size="lg" className="gap-2">
                  <Code className="size-4" />
                  Start Your Project
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline">
                  Talk to an Expert
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Development Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              End-to-end web development solutions from concept to deployment
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
              >
                <div className="size-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-4">
                  <feature.icon className="size-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6">
                Why Choose Our Development Team?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We build web applications that are fast, secure, and designed 
                to scale with your business growth.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="size-5 text-primary flex-shrink-0" />
                    <span>{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-orange-500/20 to-red-500/20 p-8 border border-border">
                <div className="h-full rounded-xl bg-card/50 backdrop-blur flex items-center justify-center">
                  <Code className="size-32 text-primary/20" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">
              Ready to Build Something Great?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let&apos;s discuss your project and create a custom solution that drives results.
            </p>
            <Link href="/schedule-audit">
              <Button size="lg" className="gap-2">
                <Code className="size-4" />
                Start Your Project
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
