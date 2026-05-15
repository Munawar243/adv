"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  CheckCircle2,
  Sparkles,
  Shield,
  TrendingUp,
  Clock,
  FileText,
  Users,
} from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"

const auditTypes = [
  {
    icon: Sparkles,
    title: "AI Readiness Audit",
    description: "Assess your organization's AI adoption potential",
  },
  {
    icon: Shield,
    title: "Security Assessment",
    description: "Comprehensive cybersecurity vulnerability analysis",
  },
  {
    icon: TrendingUp,
    title: "Marketing Audit",
    description: "Digital marketing performance evaluation",
  },
]

const benefits = [
  "Comprehensive analysis of your digital presence",
  "Actionable recommendations within 48 hours",
  "Custom strategy tailored to your goals",
  "ROI projections and implementation timeline",
  "No commitment or obligation required",
]

const processSteps = [
  {
    icon: FileText,
    title: "Submit Request",
    description: "Fill out the form with your details",
  },
  {
    icon: Users,
    title: "Discovery Call",
    description: "Brief call to understand your needs",
  },
  {
    icon: Clock,
    title: "Analysis",
    description: "We analyze your current situation",
  },
  {
    icon: CheckCircle2,
    title: "Receive Report",
    description: "Get detailed findings and recommendations",
  },
]

export default function ScheduleAuditPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    auditType: "",
    message: "",
    consent: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.consent) {
      toast.error("Please accept the terms to continue")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/audits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          message: formData.message,
          source: formData.auditType || "website",
        }),
      })

      const data = await response.json()

      if (data.success) {
        router.push("/schedule-audit/success")
      } else {
        toast.error(data.error || "Failed to submit request. Please try again.")
      }
    } catch {
      toast.error("An error occurred. Please try again later.")
    } finally {
      setIsSubmitting(false)
    }
  }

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
            Free Audit
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-balance">
            Schedule Your <span className="gradient-text">Free Digital Audit</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Get a comprehensive analysis of your digital presence and personalized
            recommendations to accelerate your growth.
          </p>
        </motion.div>

        {/* Audit Types */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {auditTypes.map((audit, index) => (
            <div
              key={audit.title}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <audit.icon className="size-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{audit.title}</h3>
              <p className="text-sm text-muted-foreground">{audit.description}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="p-8 rounded-2xl bg-card border border-border">
              <h2 className="text-2xl font-bold mb-6">Request Your Audit</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      placeholder="+1 (234) 567-890"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      placeholder="Your Company"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="auditType">Audit Type</Label>
                    <Select
                      value={formData.auditType}
                      onValueChange={(value) =>
                        setFormData({ ...formData, auditType: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select audit type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ai-readiness">AI Readiness Audit</SelectItem>
                        <SelectItem value="security">Security Assessment</SelectItem>
                        <SelectItem value="marketing">Marketing Audit</SelectItem>
                        <SelectItem value="comprehensive">
                          Comprehensive (All Areas)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Additional Information</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your current challenges and goals..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                </div>

                <div className="flex items-start gap-2">
                  <Checkbox
                    id="consent"
                    checked={formData.consent}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, consent: checked as boolean })
                    }
                  />
                  <Label htmlFor="consent" className="text-sm text-muted-foreground">
                    I agree to receive communications from Adwexy Tech and accept
                    the Privacy Policy and Terms of Service.
                  </Label>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full gradient-primary text-primary-foreground"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Request Free Audit"}
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Benefits */}
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="font-semibold mb-4">What You&apos;ll Get</h3>
              <ul className="space-y-3">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <CheckCircle2 className="size-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process */}
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="font-semibold mb-4">How It Works</h3>
              <div className="space-y-4">
                {processSteps.map((step, index) => (
                  <div key={step.title} className="flex items-start gap-3">
                    <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-sm font-bold text-primary">
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">{step.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            <div className="p-6 rounded-xl gradient-primary text-white">
              <p className="text-sm italic mb-4">
                &quot;The audit revealed opportunities we never knew existed. Within 3
                months, we saw a 200% increase in qualified leads.&quot;
              </p>
              <p className="font-semibold text-sm">— Sarah Chen, CTO at TechVentures</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
