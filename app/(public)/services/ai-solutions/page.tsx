"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Brain, ArrowLeft, CheckCircle, Sparkles, Cpu, LineChart, Bot } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: Sparkles,
    title: "Machine Learning Models",
    description: "Custom ML models trained on your data to predict outcomes, automate decisions, and uncover hidden patterns."
  },
  {
    icon: Bot,
    title: "Intelligent Automation",
    description: "Streamline workflows with AI-powered automation that handles repetitive tasks and adapts to your business needs."
  },
  {
    icon: LineChart,
    title: "Predictive Analytics",
    description: "Forecast trends, anticipate customer behavior, and make data-driven decisions with advanced predictive models."
  },
  {
    icon: Cpu,
    title: "Natural Language Processing",
    description: "Extract insights from text data, power chatbots, and automate document processing with NLP solutions."
  }
]

const benefits = [
  "Reduce operational costs by up to 40%",
  "Increase productivity with automated workflows",
  "Make faster, data-driven decisions",
  "Scale operations without proportional headcount",
  "Improve customer experience with personalization",
  "Stay ahead of competitors with cutting-edge AI"
]

export default function AIServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 size-[600px] rounded-full bg-purple-500/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 size-[400px] rounded-full bg-pink-500/10 blur-3xl" />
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
            <div className="size-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6">
              <Brain className="size-8 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              AI Solutions That{" "}
              <span className="gradient-text">Transform Business</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Harness the power of artificial intelligence to automate processes, 
              gain insights, and drive innovation across your organization.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/schedule-audit">
                <Button size="lg" className="gap-2">
                  <Sparkles className="size-4" />
                  Get AI Assessment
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
            <h2 className="text-3xl font-bold mb-4">Our AI Capabilities</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We deliver end-to-end AI solutions tailored to your specific business challenges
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
                <div className="size-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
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
                Why Choose Our AI Solutions?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our AI implementations are designed to deliver measurable ROI 
                and sustainable competitive advantages for your business.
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
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-8 border border-border">
                <div className="h-full rounded-xl bg-card/50 backdrop-blur flex items-center justify-center">
                  <Brain className="size-32 text-primary/20" />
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
              Ready to Unlock AI&apos;s Potential?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Schedule a free consultation to discover how AI can transform your business operations.
            </p>
            <Link href="/schedule-audit">
              <Button size="lg" className="gap-2">
                <Sparkles className="size-4" />
                Schedule Free AI Assessment
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
