import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

import heroBanner from "@/assets/dataservices.png";
import heroImage from "@/assets/dataser.png"; // 


import {
  BarChart3,
  Database,
  ShieldCheck,
  TrendingUp,
  Cloud,
  Layers,
  ArrowRight,
  Zap,
  Target,
  Globe,
  PieChart,
  Activity,
  Code,
  Brain,
  Rocket,
  CheckCircle,
  Award,
  Clock,
  Sparkles,
  Workflow,
  ShoppingCart,
  GitBranch,
  DatabaseZap,
  CloudLightning,
  PlayCircle,
  Star,
  Building,
  Factory,
} from "lucide-react";

/* ================= TYPES ================= */
interface Service {
  title: string;
  desc: string;
  icon: JSX.Element;
  features: string[];
}

interface Step {
  title: string;
  desc: string;
  icon: JSX.Element;
}

interface Industry {
  name: string;
  desc: string;
  icon: JSX.Element;
}

interface CaseStudy {
  title: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
}

/* ================= CORE SERVICES ================= */
const coreServices: Service[] = [
  {
    title: "Advanced Analytics & AI",
    desc: "Leverage machine learning and predictive analytics to uncover hidden patterns.",
    icon: <Brain className="w-12 h-12" />,
    features: [
      "Predictive Modeling",
      "Machine Learning Pipelines",
      "AI-Driven Insights",
      "Real-time Analytics",
    ],
  },
  {
    title: "Business Intelligence",
    desc: "Interactive dashboards and KPI tracking for business visibility.",
    icon: <PieChart className="w-12 h-12" />,
    features: [
      "Executive Dashboards",
      "KPI Scorecards",
      "Interactive Reports",
      "Self-Service Analytics",
    ],
  },
  {
    title: "Data Engineering",
    desc: "End-to-end data pipeline development with modern architectures.",
    icon: <Workflow className="w-12 h-12" />,
    features: [
      "Data Pipeline Architecture",
      "Real-time Streaming",
      "Data Warehouse Design",
      "Data Quality Management",
    ],
  },
  {
    title: "Cloud Data Migration",
    desc: "Seamless migration to cloud platforms with minimal downtime.",
    icon: <CloudLightning className="w-12 h-12" />,
    features: [
      "Cloud Strategy Planning",
      "Migration Automation",
      "Cost Optimization",
      "Performance Tuning",
    ],
  },
  {
    title: "Data Governance",
    desc: "Comprehensive data governance ensuring compliance and security.",
    icon: <ShieldCheck className="w-12 h-12" />,
    features: [
      "Data Security & Privacy",
      "Regulatory Compliance",
      "Master Data Management",
      "Data Cataloging",
    ],
  },
  {
    title: "Real-time Analytics",
    desc: "Streaming analytics for immediate insights and decisions.",
    icon: <Activity className="w-12 h-12" />,
    features: [
      "Stream Processing",
      "Event-driven Architecture",
      "Real-time Dashboards",
      "Alerting Systems",
    ],
  },
];

/* ================= PROCESS ================= */
const processSteps: Step[] = [
  {
    title: "Discovery & Assessment",
    desc: "Analyze data landscape and business objectives.",
    icon: <Target className="w-10 h-10" />,
  },
  {
    title: "Strategy & Architecture",
    desc: "Design scalable data architectures.",
    icon: <Layers className="w-10 h-10" />,
  },
  {
    title: "Implementation",
    desc: "Develop data pipelines and analytics solutions.",
    icon: <Code className="w-10 h-10" />,
  },
  {
    title: "Optimization & Scale",
    desc: "Monitor performance and scale as business grows.",
    icon: <TrendingUp className="w-10 h-10" />,
  },
];

/* ================= INDUSTRIES ================= */
const industries: Industry[] = [
  {
    name: "Healthcare & Life Sciences",
    desc: "Patient analytics and clinical research",
    icon: <Activity className="w-10 h-10" />,
  },
  {
    name: "Financial Services",
    desc: "Risk analysis and fraud detection",
    icon: <TrendingUp className="w-10 h-10" />,
  },
  {
    name: "Retail & E-commerce",
    desc: "Customer analytics and sales forecasting",
    icon: <ShoppingCart className="w-10 h-10" />,
  },
  {
    name: "Manufacturing",
    desc: "IoT analytics and supply chain optimization",
    icon: <Factory className="w-10 h-10" />,
  },
  {
    name: "Technology & SaaS",
    desc: "Product analytics and growth metrics",
    icon: <Cloud className="w-10 h-10" />,
  },
  {
    name: "Government",
    desc: "Citizen services and policy analytics",
    icon: <Building className="w-10 h-10" />,
  },
];

/* ================= CASE STUDIES ================= */
const caseStudies: CaseStudy[] = [
  {
    title: "Retail Chain Optimization",
    industry: "Retail",
    challenge: "Fragmented sales data across 200+ stores",
    solution: "Centralized data warehouse with real-time dashboards",
    results: [
      "25% reduction in stockouts",
      "18% increase in sales",
      "30% faster reporting",
    ],
  },
  {
    title: "Healthcare Analytics Platform",
    industry: "Healthcare",
    challenge: "Inability to analyze patient outcomes",
    solution: "Integrated platform with AI-powered predictive models",
    results: [
      "40% improvement in predictions",
      "22% reduced readmission rates",
      "Real-time dashboards",
    ],
  },
];

/* ================= TOOLS ================= */
const tools = [
  { name: "Power BI", icon: <BarChart3 className="w-7 h-7" />, category: "Viz" },
  { name: "Tableau", icon: <PieChart className="w-7 h-7" />, category: "Viz" },
  { name: "Snowflake", icon: <DatabaseZap className="w-7 h-7" />, category: "Warehouse" },
  { name: "Azure", icon: <Cloud className="w-7 h-7" />, category: "Cloud" },
  { name: "AWS", icon: <Database className="w-7 h-7" />, category: "Cloud" },
  { name: "Python", icon: <Code className="w-7 h-7" />, category: "Code" },
  { name: "Spark", icon: <Zap className="w-7 h-7" />, category: "Processing" },
  { name: "dbt", icon: <Workflow className="w-7 h-7" />, category: "Transform" },
  { name: "Kafka", icon: <Activity className="w-7 h-7" />, category: "Streaming" },
  { name: "TensorFlow", icon: <Brain className="w-7 h-7" />, category: "AI/ML" },
  { name: "Git", icon: <GitBranch className="w-7 h-7" />, category: "DevOps" },
];

/* ================= BENEFITS ================= */
const benefits = [
  {
    title: "Increased Revenue",
    desc: "20-30% higher revenue growth",
    icon: <TrendingUp className="w-10 h-10" />,
  },
  {
    title: "Cost Reduction",
    desc: "15-25% cost optimization",
    icon: <Zap className="w-10 h-10" />,
  },
  {
    title: "Faster Decisions",
    desc: "60% faster decision making",
    icon: <Clock className="w-10 h-10" />,
  },
  {
    title: "Competitive Edge",
    desc: "Strategic advantage through analytics",
    icon: <Award className="w-10 h-10" />,
  },
];

/* ================= COMPONENT ================= */
const DataServices: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">


{/* ================= HERO ================= */}
<section className="relative w-full overflow-hidden pt-0">

  {/* 🔹 FULL WIDTH IMAGE (NO BLACK SIDES) */}
  <img
    src={heroImage}
    alt="Data Services"
    className="w-full h-[75vh] md:h-[80vh] object-cover object-center"
  />

  {/* 🔹 CONTENT OVER IMAGE */}
  <div className="absolute inset-0 flex items-start md:items-center">
    <div className="max-w-7xl mx-auto px-6 pt-4 md:pt-0 w-full">

      <div
        className="max-w-3xl text-white"
        style={{ textShadow: "0 2px 14px rgba(0,0,0,0.65)" }}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-black/40 rounded-full px-4 py-2 mb-4">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">
            Transforming Data Into Business Value
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
          Data Services That Drive{" "}
          <span className="text-sky-300">Digital Transformation</span>
        </h1>

        {/* Description */}
        <p className="text-lg text-gray-100 mb-6 leading-relaxed">
          We architect, build, and optimize data ecosystems that empower organizations
          to make smarter decisions and accelerate growth.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            asChild
            size="lg"
            className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-5 text-base w-full sm:w-auto"
          >
            <Link to="/contact">
              Start Your Journey <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white/10 px-8 py-5 text-base w-full sm:w-auto"
          >
            <Link to="/contact">
              View Case Studies
            </Link>
          </Button>
        </div>

      </div>
    </div>
  </div>
</section>


      {/* ================= STATS ================= */}
      <section className="relative -mt-10 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Projects", value: "500+", icon: <Database className="w-6 h-6" /> },
              { label: "Dashboards", value: "850+", icon: <BarChart3 className="w-6 h-6" /> },
              { label: "Industries", value: "20+", icon: <Globe className="w-6 h-6" /> },
              { label: "Satisfaction", value: "98%", icon: <CheckCircle className="w-6 h-6" /> },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-sky-100 p-3 rounded-lg">
                    <div className="text-sky-600">{item.icon}</div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{item.value}</h3>
                    <p className="text-sm text-gray-600">{item.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BENEFITS ================= */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our <span className="text-sky-600">Data Expertise?</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Technical expertise with business acumen for measurable impact.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {benefits.map((benefit, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:border-sky-200 hover:shadow-lg transition-all"
              >
                <div className="bg-sky-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <div className="text-sky-600">{benefit.icon}</div>
                </div>
                <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              End-to-End <span className="text-sky-600">Data Solutions</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Complete services covering every aspect of your data journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreServices.map((service, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-sky-200 hover:shadow-lg transition-all"
              >
                <div className="mb-5">
                  <div className="bg-sky-100 w-14 h-14 rounded-xl flex items-center justify-center">
                    <div className="text-sky-600">{service.icon}</div>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.desc}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= INDUSTRIES ================= */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Industries We <span className="text-sky-600">Transform</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tailored solutions for diverse industry challenges.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((industry, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-5 hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-sky-100 p-3 rounded-lg">
                    <div className="text-sky-600">{industry.icon}</div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">{industry.name}</h3>
                    <p className="text-gray-600 text-sm">{industry.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-sky-600">Implementation Process</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Structured approach ensuring success at every stage.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((step, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-xl p-6 text-center"
              >
                <div className="mb-4">
                  <div className="bg-sky-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto">
                    <div className="text-sky-600">{step.icon}</div>
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CASE STUDIES ================= */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Success <span className="text-sky-600">Stories</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real-world examples of business transformation.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {caseStudies.map((study, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 border border-gray-200"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-sky-100 text-sky-600 px-4 py-1 rounded-full text-sm font-medium">
                    {study.industry}
                  </div>
                  <div className="text-sm text-gray-500">Case Study</div>
                </div>
                <h3 className="text-xl font-bold mb-4">{study.title}</h3>
                <div className="space-y-3 mb-5">
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Challenge</h4>
                    <p className="text-gray-600">{study.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Solution</h4>
                    <p className="text-gray-600">{study.solution}</p>
                  </div>
                </div>
                <div className="bg-sky-50 rounded-lg p-5">
                  <h4 className="font-bold text-gray-900 mb-3">Results</h4>
                  <ul className="space-y-2">
                    {study.results.map((result, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-gray-700">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TECHNOLOGY ================= */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Technology <span className="text-sky-600">Stack</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Industry-leading tools for robust, scalable solutions.
            </p>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
            {tools.map((tool, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-lg p-4 flex flex-col items-center hover:bg-sky-50 hover:shadow transition-all"
              >
                <div className="mb-3 text-sky-600">{tool.icon}</div>
                <span className="font-medium text-center">{tool.name}</span>
                <span className="text-xs text-gray-500 mt-1">{tool.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Advanced <span className="text-sky-600">Capabilities</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Cutting-edge features that set our solutions apart.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Automated Data Quality",
                desc: "AI-powered validation ensures 99.9% accuracy",
                icon: <CheckCircle className="w-10 h-10" />,
              },
              {
                title: "Predictive Analytics",
                desc: "Forecast trends with 95% confidence intervals",
                icon: <TrendingUp className="w-10 h-10" />,
              },
              {
                title: "Real-time Monitoring",
                desc: "24/7 monitoring with instant alerts",
                icon: <Activity className="w-10 h-10" />,
              },
              {
                title: "Data Visualization",
                desc: "Interactive dashboards with drill-down",
                icon: <PieChart className="w-10 h-10" />,
              },
              {
                title: "API Integration",
                desc: "Seamless integration with 500+ applications",
                icon: <Workflow className="w-10 h-10" />,
              },
              {
                title: "Security & Compliance",
                desc: "Enterprise-grade security with compliance",
                icon: <ShieldCheck className="w-10 h-10" />,
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 hover:shadow-lg transition-all"
              >
                <div className="bg-sky-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <div className="text-sky-600">{feature.icon}</div>
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients <span className="text-sky-600">Say</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Trusted by industry leaders worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "Reduced our reporting time by 80% and gave us new insights.",
                author: "Sarah Chen",
                role: "CTO, RetailCorp",
              },
              {
                quote: "Helped reduce inventory costs by 35% while improving availability.",
                author: "Michael Rodriguez",
                role: "Operations Director",
              },
              {
                quote: "Transformed our data chaos into clear business intelligence.",
                author: "Jessica Williams",
                role: "Data VP, HealthFirst",
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-xl p-6"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                <div>
                  <h4 className="font-bold text-lg">{testimonial.author}</h4>
                  <p className="text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-16 bg-gradient-to-r from-sky-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Rocket className="w-12 h-12 mx-auto mb-6 text-sky-200" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Data?
          </h2>
          <p className="text-lg text-sky-100 mb-8 max-w-xl mx-auto">
            Schedule a free data strategy consultation with our experts.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-sky-700 hover:bg-gray-100 px-8 py-6 text-base"
            >
              <Link to="/contact">
                Start Free Consultation <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-transparent border border-white text-white hover:bg-white/10 px-8 py-6 text-base"
            >
              <Link to="/demo">
                <PlayCircle className="w-5 h-5 mr-2" />
                View Demo
              </Link>
            </Button>
          </div>

          <div className="mt-8 text-sky-200 text-sm">
            <p>✓ 24/7 Support • ✓ 30-Day Guarantee • ✓ Certified Experts</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DataServices;