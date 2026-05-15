"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Shield, ArrowLeft, CheckCircle, Lock, Eye, FileCheck, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: Eye,
    title: "Threat Detection & Response",
    description: "24/7 monitoring and rapid incident response to identify and neutralize threats before they impact your business."
  },
  {
    icon: FileCheck,
    title: "Compliance Management",
    description: "Stay compliant with industry regulations including GDPR, HIPAA, SOC 2, and PCI-DSS with our comprehensive solutions."
  },
  {
    icon: AlertTriangle,
    title: "Penetration Testing",
    description: "Proactive security assessments to identify vulnerabilities before malicious actors can exploit them."
  },
  {
    icon: Lock,
    title: "Zero Trust Architecture",
    description: "Implement modern security frameworks that verify every user and device attempting to access your systems."
  }
]

const benefits = [
  "Reduce security breach risk by 95%",
  "Meet all regulatory compliance requirements",
  "24/7 security operations center monitoring",
  "Rapid incident response and recovery",
  "Employee security awareness training",
  "Regular vulnerability assessments"
]

export default function CybersecurityPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 size-[600px] rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 size-[400px] rounded-full bg-cyan-500/10 blur-3xl" />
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
            <div className="size-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-6">
              <Shield className="size-8 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Enterprise-Grade{" "}
              <span className="gradient-text">Cybersecurity</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Protect your business with comprehensive security solutions that defend 
              against evolving threats while maintaining compliance.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/schedule-audit">
                <Button size="lg" className="gap-2">
                  <Shield className="size-4" />
                  Get Security Assessment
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
            <h2 className="text-3xl font-bold mb-4">Security Solutions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Multi-layered security approach to protect every aspect of your digital infrastructure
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
                <div className="size-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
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
                Why Choose Our Security Services?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We provide end-to-end security solutions that protect your business 
                from modern cyber threats while ensuring regulatory compliance.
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
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-8 border border-border">
                <div className="h-full rounded-xl bg-card/50 backdrop-blur flex items-center justify-center">
                  <Shield className="size-32 text-primary/20" />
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
              Secure Your Business Today
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get a comprehensive security assessment and protect your organization from cyber threats.
            </p>
            <Link href="/schedule-audit">
              <Button size="lg" className="gap-2">
                <Shield className="size-4" />
                Schedule Security Audit
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
