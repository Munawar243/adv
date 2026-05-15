"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Search, ArrowLeft, CheckCircle, FileText, LineChart, Zap, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: FileText,
    title: "Technical SEO",
    description: "Comprehensive site audits, schema markup, site speed optimization, and crawlability improvements."
  },
  {
    icon: Search,
    title: "Keyword Research",
    description: "Data-driven keyword strategy that targets high-intent search terms your customers are using."
  },
  {
    icon: LineChart,
    title: "Performance Tracking",
    description: "Real-time dashboards and detailed reports to track rankings, traffic, and conversion metrics."
  },
  {
    icon: Globe,
    title: "Content Strategy",
    description: "SEO-optimized content planning and creation that drives organic traffic and builds authority."
  }
]

const benefits = [
  "Average 200% increase in organic traffic",
  "First page rankings for target keywords",
  "Detailed competitor analysis",
  "Monthly performance reports",
  "Local SEO optimization",
  "Google Search Console management"
]

export default function SEOAnalyticsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 size-[600px] rounded-full bg-yellow-500/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 size-[400px] rounded-full bg-orange-500/10 blur-3xl" />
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
            <div className="size-16 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center mb-6">
              <Search className="size-8 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              SEO &{" "}
              <span className="gradient-text">Analytics</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Dominate search rankings and gain actionable insights with 
              advanced SEO strategies and comprehensive analytics.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/schedule-audit">
                <Button size="lg" className="gap-2">
                  <Search className="size-4" />
                  Get SEO Audit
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
            <h2 className="text-3xl font-bold mb-4">SEO Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive SEO solutions to improve visibility and drive organic growth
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
                <div className="size-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center mb-4">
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
                Why Choose Our SEO Services?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We use proven strategies and data-driven approaches to 
                deliver sustainable organic growth for your business.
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
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 p-8 border border-border">
                <div className="h-full rounded-xl bg-card/50 backdrop-blur flex items-center justify-center">
                  <Search className="size-32 text-primary/20" />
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
              Ready to Rank Higher?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get a comprehensive SEO audit and discover opportunities to improve your search visibility.
            </p>
            <Link href="/schedule-audit">
              <Button size="lg" className="gap-2">
                <Search className="size-4" />
                Get Free SEO Audit
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
