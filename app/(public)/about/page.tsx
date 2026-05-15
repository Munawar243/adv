"use client"

import { motion } from "framer-motion"
import { Target, Eye, Heart, Users, Award, Lightbulb } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We constantly push boundaries to deliver cutting-edge solutions.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "We operate with complete transparency and ethical standards.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work closely with clients as true partners in their success.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for the highest quality in everything we do.",
  },
]

const team = [
  {
    name: "Alexandra Chen",
    role: "CEO & Founder",
    avatar: "/team/alexandra.jpg",
    bio: "20+ years in tech leadership, former VP at Google",
  },
  {
    name: "Marcus Williams",
    role: "CTO",
    avatar: "/team/marcus.jpg",
    bio: "Former principal engineer at AWS",
  },
  {
    name: "Sarah Johnson",
    role: "VP of Cybersecurity",
    avatar: "/team/sarah.jpg",
    bio: "Former NSA cybersecurity analyst",
  },
  {
    name: "David Park",
    role: "VP of Marketing",
    avatar: "/team/david.jpg",
    bio: "Led growth at 3 successful startups",
  },
  {
    name: "Emily Rodriguez",
    role: "Head of AI",
    avatar: "/team/emily.jpg",
    bio: "PhD in Machine Learning from MIT",
  },
  {
    name: "James Thompson",
    role: "VP of Engineering",
    avatar: "/team/james.jpg",
    bio: "Former engineering director at Microsoft",
  },
]

const timeline = [
  { year: "2010", title: "Founded", description: "Started with a vision to transform digital businesses" },
  { year: "2014", title: "AI Division", description: "Launched our AI solutions practice" },
  { year: "2017", title: "Global Expansion", description: "Opened offices in 5 countries" },
  { year: "2020", title: "500+ Clients", description: "Reached milestone of serving 500 businesses" },
  { year: "2023", title: "Industry Leader", description: "Recognized as top digital transformation agency" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 size-96 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              About Us
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-balance">
              Pioneering <span className="gradient-text">Digital Excellence</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground text-pretty">
              Since 2010, we&apos;ve been helping businesses harness the power of
              technology to achieve extraordinary results. Our mission is to make
              advanced digital solutions accessible to organizations of all sizes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-card border border-border"
            >
              <div className="size-14 rounded-xl gradient-primary flex items-center justify-center mb-6">
                <Target className="size-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground">
                To empower businesses with innovative AI solutions, robust
                cybersecurity, and data-driven marketing strategies that drive
                measurable growth and lasting success in the digital age.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-card border border-border"
            >
              <div className="size-14 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-6">
                <Eye className="size-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
              <p className="text-muted-foreground">
                To be the world&apos;s most trusted partner in digital
                transformation, known for delivering exceptional value through
                innovation, integrity, and unwavering commitment to client success.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              Our Values
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold">
              What <span className="gradient-text">Drives Us</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border text-center hover:shadow-lg transition-shadow"
              >
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="size-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              Our Journey
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold">
              Years of <span className="gradient-text">Growth</span>
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                    <div className="p-6 rounded-xl bg-card border border-border inline-block">
                      <span className="text-primary font-bold text-xl">{item.year}</span>
                      <h3 className="font-semibold mt-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:block size-4 rounded-full bg-primary shrink-0" />
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              Our Team
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold">
              Meet the <span className="gradient-text">Experts</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Our leadership team brings decades of combined experience from the
              world&apos;s leading technology companies.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border text-center hover:shadow-lg transition-shadow group"
              >
                <Avatar className="size-20 mx-auto mb-4 ring-2 ring-primary/20 group-hover:ring-primary/50 transition-all">
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback className="bg-primary/10 text-primary text-lg">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-primary">{member.role}</p>
                <p className="text-sm text-muted-foreground mt-2">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
