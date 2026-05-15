"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { CheckCircle2, ArrowRight, Mail, Clock, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

const nextSteps = [
  {
    icon: Mail,
    title: "Check Your Email",
    description: "We've sent a confirmation email with details about your audit.",
  },
  {
    icon: Calendar,
    title: "Discovery Call",
    description: "Our team will reach out within 24 hours to schedule a brief call.",
  },
  {
    icon: Clock,
    title: "Receive Report",
    description: "Get your comprehensive audit report within 48-72 hours.",
  },
]

export default function AuditSuccessPage() {
  return (
    <div className="min-h-screen py-24 flex items-center">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="size-24 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-8"
        >
          <CheckCircle2 className="size-12 text-green-500" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl font-bold mb-4">
            Request <span className="gradient-text">Submitted!</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-12">
            Thank you for requesting a free digital audit. Our team is excited to
            help you unlock your business potential.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid sm:grid-cols-3 gap-6 mb-12"
        >
          {nextSteps.map((step, index) => (
            <div
              key={step.title}
              className="p-6 rounded-xl bg-card border border-border text-center"
            >
              <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <step.icon className="size-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/">
            <Button variant="outline" size="lg">
              Return Home
            </Button>
          </Link>
          <Link href="/services">
            <Button size="lg" className="gradient-primary text-primary-foreground">
              Explore Services
              <ArrowRight className="ml-2 size-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
