"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const benefits = [
  "Free comprehensive digital audit",
  "Custom strategy recommendations",
  "ROI projections and timeline",
  "No commitment required",
]

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 gradient-primary opacity-90" />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: "32px 32px",
            }}
          />

          {/* Content */}
          <div className="relative px-6 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl sm:text-4xl font-bold text-white text-balance"
                >
                  Ready to Transform Your Digital Presence?
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="mt-4 text-lg text-white/80 text-pretty"
                >
                  Schedule your free audit today and discover how our AI-powered
                  solutions can accelerate your business growth.
                </motion.p>

                <motion.ul
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="mt-8 space-y-3"
                >
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3 text-white">
                      <CheckCircle2 className="size-5 text-white/80" />
                      {benefit}
                    </li>
                  ))}
                </motion.ul>
              </div>

              {/* Right CTA */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
              >
                <h3 className="text-2xl font-bold text-white mb-4">
                  Book Your Free Audit
                </h3>
                <p className="text-white/80 mb-6">
                  Get a comprehensive analysis of your digital presence and
                  personalized recommendations within 48 hours.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/schedule-audit" className="flex-1">
                    <Button
                      size="lg"
                      className="w-full bg-white text-primary hover:bg-white/90"
                    >
                      Schedule Audit
                      <ArrowRight className="ml-2 size-5" />
                    </Button>
                  </Link>
                  <Link href="/contact" className="flex-1">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full border-white/30 text-white hover:bg-white/10"
                    >
                      Contact Sales
                    </Button>
                  </Link>
                </div>
                <p className="mt-4 text-sm text-white/60 text-center">
                  No credit card required • Response within 24 hours
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
