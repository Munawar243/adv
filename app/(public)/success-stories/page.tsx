"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, TrendingUp, Shield, Zap, Users, Award, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const caseStudies = [
  {
    id: 1,
    company: "TechFlow Industries",
    industry: "SaaS Technology",
    logo: "/logos/techflow.svg",
    image: "/case-studies/techflow.jpg",
    challenge: "Struggling with low conversion rates and inefficient lead management processes that were costing millions in lost revenue.",
    solution: "Implemented AI-powered lead scoring, automated marketing workflows, and comprehensive security infrastructure.",
    results: [
      { metric: "Lead Conversion", value: "+340%", icon: TrendingUp },
      { metric: "Security Score", value: "99.9%", icon: Shield },
      { metric: "Time Saved", value: "120hrs/mo", icon: Zap },
    ],
    testimonial: "Adwexy transformed our entire digital strategy. The results exceeded all our expectations.",
    author: "Sarah Chen",
    role: "VP of Marketing",
    tags: ["AI Solutions", "Digital Marketing", "Cybersecurity"],
  },
  {
    id: 2,
    company: "GlobalRetail Corp",
    industry: "E-commerce",
    logo: "/logos/globalretail.svg",
    image: "/case-studies/globalretail.jpg",
    challenge: "Needed to scale their e-commerce platform while maintaining security compliance and improving customer experience.",
    solution: "Complete cloud migration, AI-driven personalization engine, and enterprise-grade security implementation.",
    results: [
      { metric: "Revenue Growth", value: "+185%", icon: TrendingUp },
      { metric: "Uptime", value: "99.99%", icon: Shield },
      { metric: "Page Speed", value: "2.1s→0.8s", icon: Zap },
    ],
    testimonial: "The team at Adwexy delivered beyond what we thought was possible in our timeline.",
    author: "Michael Torres",
    role: "CTO",
    tags: ["Cloud Services", "Web Development", "AI Solutions"],
  },
  {
    id: 3,
    company: "HealthFirst Medical",
    industry: "Healthcare",
    logo: "/logos/healthfirst.svg",
    image: "/case-studies/healthfirst.jpg",
    challenge: "Required HIPAA-compliant digital transformation while improving patient engagement and operational efficiency.",
    solution: "Secure patient portal, AI-assisted scheduling, compliance automation, and integrated marketing campaigns.",
    results: [
      { metric: "Patient Engagement", value: "+225%", icon: Users },
      { metric: "Compliance Rate", value: "100%", icon: Award },
      { metric: "Efficiency Gain", value: "+67%", icon: BarChart3 },
    ],
    testimonial: "Adwexy understood our unique compliance requirements and delivered a solution that works.",
    author: "Dr. Emily Watson",
    role: "Chief Medical Officer",
    tags: ["Cybersecurity", "Digital Marketing", "AI Solutions"],
  },
  {
    id: 4,
    company: "FinanceHub Pro",
    industry: "Financial Services",
    logo: "/logos/financehub.svg",
    image: "/case-studies/financehub.jpg",
    challenge: "Needed to modernize legacy systems while ensuring SOC 2 compliance and improving customer acquisition.",
    solution: "Complete platform modernization, security audit and remediation, SEO optimization, and lead generation campaigns.",
    results: [
      { metric: "New Clients", value: "+420%", icon: Users },
      { metric: "SOC 2 Certified", value: "Type II", icon: Award },
      { metric: "Organic Traffic", value: "+890%", icon: TrendingUp },
    ],
    testimonial: "The ROI we have seen from working with Adwexy has been absolutely phenomenal.",
    author: "Robert Kim",
    role: "CEO",
    tags: ["SEO & Analytics", "Cybersecurity", "Web Development"],
  },
]

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "$2.5B+", label: "Revenue Generated" },
  { value: "50+", label: "Industries Served" },
]

export default function SuccessStoriesPage() {
  return (
    <main className="min-h-screen pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="absolute top-1/4 left-1/4 size-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 size-96 bg-accent/10 rounded-full blur-3xl" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge variant="secondary" className="mb-4">
              Success Stories
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Real Results for{" "}
              <span className="gradient-text">Real Businesses</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Discover how we have helped companies across industries achieve 
              extraordinary growth through AI, cybersecurity, and digital marketing excellence.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          >
            {stats.map((stat, index) => (
              <Card key={index} className="glass-card text-center p-6">
                <CardContent className="p-0">
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="glass-card overflow-hidden">
                  <CardContent className="p-0">
                    <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                      {/* Image Side */}
                      <div className={`relative h-64 lg:h-auto lg:min-h-[500px] overflow-hidden ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                        <Image
                          src={study.image}
                          alt={`${study.company} building`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        {/* Dark gradient overlay so company info stays readable */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                        {/* Company label pinned to bottom */}
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <div className="flex items-center gap-3">
                            <div className="size-12 shrink-0 rounded-xl bg-background/90 backdrop-blur flex items-center justify-center">
                              <span className="text-lg font-bold gradient-text">
                                {study.company.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <h3 className="text-lg font-bold text-white">{study.company}</h3>
                              <p className="text-sm text-white/70">{study.industry}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Content Side */}
                      <div className={`p-8 lg:p-12 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {study.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="space-y-6">
                          <div>
                            <h4 className="text-sm font-semibold text-primary mb-2">THE CHALLENGE</h4>
                            <p className="text-muted-foreground">{study.challenge}</p>
                          </div>

                          <div>
                            <h4 className="text-sm font-semibold text-primary mb-2">OUR SOLUTION</h4>
                            <p className="text-muted-foreground">{study.solution}</p>
                          </div>

                          <div>
                            <h4 className="text-sm font-semibold text-primary mb-4">THE RESULTS</h4>
                            <div className="grid grid-cols-3 gap-4">
                              {study.results.map((result, i) => (
                                <div key={i} className="text-center p-4 rounded-xl bg-secondary/50">
                                  <result.icon className="size-5 mx-auto mb-2 text-primary" />
                                  <div className="text-xl font-bold">{result.value}</div>
                                  <div className="text-xs text-muted-foreground">{result.metric}</div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <blockquote className="border-l-2 border-primary pl-4 italic text-muted-foreground">
                            &ldquo;{study.testimonial}&rdquo;
                            <footer className="mt-2 text-sm not-italic">
                              <strong>{study.author}</strong>, {study.role}
                            </footer>
                          </blockquote>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="relative overflow-hidden">
              <div className="absolute inset-0 gradient-primary opacity-90" />
              <CardContent className="relative p-12 md:p-16 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                  Ready to Be Our Next Success Story?
                </h2>
                <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                  Join hundreds of companies that have transformed their business with our 
                  AI-powered solutions, cybersecurity expertise, and digital marketing strategies.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/schedule-audit">
                    <Button size="lg" variant="secondary" className="gap-2">
                      Schedule Free Audit
                      <ArrowRight className="size-4" />
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                      Contact Sales
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
