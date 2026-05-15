"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const testimonials = [
  {
    content:
      "Adwexy transformed our entire digital infrastructure. Their AI solutions reduced our operational costs by 40% and their cybersecurity audit identified critical vulnerabilities we never knew existed.",
    author: "Sarah Chen",
    role: "CTO, TechVentures Inc.",
    avatar: "/testimonials/sarah.jpg",
    rating: 5,
  },
  {
    content:
      "The ROI on our marketing campaigns increased by 300% within 6 months. Their data-driven approach and transparent reporting made all the difference.",
    author: "Michael Rodriguez",
    role: "CMO, GrowthScale",
    avatar: "/testimonials/michael.jpg",
    rating: 5,
  },
  {
    content:
      "Professional, responsive, and incredibly knowledgeable. They delivered a complete web platform that exceeded our expectations and scaled perfectly with our growth.",
    author: "Emily Watson",
    role: "Founder, StartupLab",
    avatar: "/testimonials/emily.jpg",
    rating: 5,
  },
  {
    content:
      "Their SEO expertise helped us reach #1 on Google for our key terms. The organic traffic increase directly translated to a 150% boost in qualified leads.",
    author: "David Kim",
    role: "VP Marketing, CloudFirst",
    avatar: "/testimonials/david.jpg",
    rating: 5,
  },
  {
    content:
      "Switching to their cloud services was seamless. Zero downtime during migration and our infrastructure costs dropped by 35%. Highly recommend!",
    author: "Jennifer Liu",
    role: "Director of IT, FinanceHub",
    avatar: "/testimonials/jennifer.jpg",
    rating: 5,
  },
  {
    content:
      "The AI chatbot they built handles 70% of our customer inquiries automatically. Customer satisfaction is up, and our support team can focus on complex issues.",
    author: "Robert Martinez",
    role: "Head of Support, RetailMax",
    avatar: "/testimonials/robert.jpg",
    rating: 5,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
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

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-secondary/30">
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
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-balance">
            Trusted by Industry{" "}
            <span className="gradient-text">Leaders</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            See what our clients have to say about their experience working with
            Adwexy Tech.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              variants={itemVariants}
              className="relative"
            >
              <div className="h-full p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow">
                {/* Quote Icon */}
                <Quote className="size-8 text-primary/20 mb-4" />

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-4 fill-yellow-500 text-yellow-500"
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                  &quot;{testimonial.content}&quot;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <Avatar className="size-10">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.author} />
                    <AvatarFallback className="bg-primary/10 text-primary text-sm">
                      {testimonial.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-sm">{testimonial.author}</p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
