import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import CountUp from "react-countup";
import {
  ShoppingCart, Cpu, BarChart3, ArrowRight,
  Activity, CheckCircle2, Server, Database, Layers, Network, Zap,
  ChevronRight, ExternalLink, ChevronDown, Users, Shield, User
} from "lucide-react";
import { Section, SectionHeader } from "@/components/Section";


export default function Home() {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);


  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary/30">
      {/* Global Background Elements */}
      <div className="fixed inset-0 pointer-events-none bg-grid-pattern opacity-40 z-0" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center pt-12 pb-10 px-4 z-10 overflow-hidden">
        <motion.div style={{ y: yBg }} className="absolute inset-0 z-0 flex items-center justify-center opacity-20">
          {/* Abstract tech shapes in background */}
          <div className="w-[120%] h-[1px] bg-primary/20 rotate-12 absolute" />
          <div className="w-[120%] h-[1px] bg-primary/20 -rotate-12 absolute" />
          <div className="w-64 h-64 border border-primary/20 rounded-full absolute" />
          <div className="w-96 h-96 border border-primary/10 rounded-full absolute" />
        </motion.div>

        {/* Animated floating dots */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/40 pointer-events-none"
            style={{ left: `${10 + i * 11}%`, top: `${20 + (i % 3) * 25}%` }}
            animate={{ y: [0, -18, 0], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}

        <div className="max-w-5xl w-full mx-auto text-center relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs sm:text-sm font-mono mb-6"
          >
            <Activity className="w-4 h-4 animate-pulse" />
            <span>SYSTEM.STATUS == ONLINE</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-4 drop-shadow-lg px-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            AI_Fooder
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-base sm:text-lg md:text-2xl text-card-foreground mb-6 max-w-3xl mx-auto leading-relaxed px-2"
          >
            Real-Time <span className="text-primary font-bold">ML-Powered</span> CSAO System with Voice AI Integration
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 w-full px-2"
          >
            <motion.button
              onClick={() => scrollToSection('architecture')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 sm:px-8 sm:py-4 bg-primary text-primary-foreground font-bold rounded-none border border-primary hover:bg-primary/90 transition-all uppercase tracking-widest box-glow-strong flex items-center gap-2 w-full sm:w-auto justify-center text-sm sm:text-base"
            >
              Explore System <ChevronRight className="w-5 h-5" />
            </motion.button>

            {/* Animated View AI Fooder.com Button */}
            <motion.a
              href="https://ai-fooder.pages.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative px-6 py-3 sm:px-8 sm:py-4 font-bold text-sm sm:text-base rounded-none uppercase tracking-widest flex items-center gap-2 w-full sm:w-auto justify-center overflow-hidden cursor-pointer select-none"
              style={{ border: '1px solid rgba(57,255,20,0.6)' }}
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
              initial="initial"
            >
              {/* Animated shimmer sweep */}
              <motion.span
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(105deg, transparent 40%, rgba(57,255,20,0.18) 50%, transparent 60%)' }}
                variants={{
                  initial: { x: '-100%' },
                  hover: { x: '200%', transition: { duration: 0.6, ease: 'easeInOut' } }
                }}
              />
              {/* Glowing background fill on hover */}
              <motion.span
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at center, rgba(57,255,20,0.12) 0%, transparent 70%)' }}
                variants={{
                  initial: { opacity: 0 },
                  hover: { opacity: 1, transition: { duration: 0.3 } }
                }}
              />
              {/* Pulse ring */}
              <motion.span
                className="absolute inset-0 rounded-none border border-primary pointer-events-none"
                variants={{
                  initial: { opacity: 0, scale: 1 },
                  hover: { opacity: [0, 0.8, 0], scale: [1, 1.06, 1.12], transition: { duration: 1, repeat: Infinity, ease: 'easeOut' } }
                }}
              />
              {/* Text + icon */}
              <motion.span
                className="relative z-10 flex items-center gap-2"
                variants={{
                  initial: { color: 'rgba(57,255,20,0.85)' },
                  hover: { color: '#39ff14', textShadow: '0 0 12px rgba(57,255,20,0.9)', transition: { duration: 0.2 } }
                }}
              >
                <motion.span
                  variants={{
                    initial: { rotate: 0 },
                    hover: { rotate: [-8, 8, -4, 4, 0], transition: { duration: 0.5 } }
                  }}
                >
                  <ExternalLink className="w-5 h-5" />
                </motion.span>
                View AI Fooder.com
              </motion.span>
            </motion.a>
          </motion.div>

          {/* Bouncing scroll-down arrow — BELOW content, not overlapping */}
          <motion.div
            className="mt-12 flex flex-col items-center gap-1 cursor-pointer z-10"
            onClick={() => scrollToSection('summary')}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="text-primary/50 text-xs font-mono tracking-widest uppercase">Scroll</span>
            <ChevronDown className="w-5 h-5 text-primary/70" />
            <ChevronDown className="w-4 h-4 text-primary/40 -mt-3" />
          </motion.div>
        </div>
      </section>

      {/* 2. EXECUTIVE SUMMARY */}
      <Section id="summary" className="bg-card/50 border-y border-white/5 backdrop-blur-sm z-10">
        <SectionHeader title="Executive Summary" subtitle="Performance over Baseline" />
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { label: "AOV Uplift", value: "+14.2%", icon: BarChart3, desc: "Average Order Value increase via contextual pairing" },
            { label: "Attach Rate", value: "32%", icon: Layers, desc: "Cart-to-Recommendation conversion rate" },
            { label: "CTR", value: "4.8x", icon: Zap, desc: "Higher click-through vs standard rule-based rails" }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 + 0.2 }}
              className="bg-background border-glow p-5 rounded-xl flex flex-col items-center text-center group"
            >
              <motion.div
                className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300"
                whileHover={{ scale: 1.15, rotate: 5 }}
              >
                <stat.icon className="w-6 h-6 text-primary" />
              </motion.div>
              <h3 className="text-3xl font-bold text-primary mb-1 font-mono">{stat.value}</h3>
              <p className="text-base font-bold text-foreground mb-1">{stat.label}</p>
              <p className="text-sm text-muted-foreground">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* 3. ARCHITECTURE SECTION */}
      <Section id="architecture" className="z-10">
        <SectionHeader title="System Architecture" subtitle="Sub-50ms Recommendation Pipeline" />
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-2 overflow-x-auto pb-8">
            {[
              { title: "Cart State", icon: ShoppingCart, detail: "Current Context" },
              { title: "Retrieval", icon: Database, detail: "Vector + Keyword" },
              { title: "ONNX Rank", icon: Cpu, detail: "LambdaRank Model" },
              { title: "Hybrid Score", icon: Network, detail: "Rules + ML Fusion" },
              { title: "Response", icon: Server, detail: "JSON to Client" }
            ].map((step, idx, arr) => (
              <div key={idx} className="flex flex-col lg:flex-row items-center shrink-0">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="bg-card border-glow p-6 rounded-lg w-48 text-center relative group box-glow"
                >
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
                  {/* Animate cart icon specially */}
                  {step.title === 'Cart State' ? (
                    <motion.div
                      animate={{ y: [0, -5, 0], rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      className="mx-auto mb-4 w-fit"
                    >
                      <step.icon className="w-10 h-10 text-primary" />
                    </motion.div>
                  ) : (
                    <step.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                  )}
                  <h4 className="font-bold text-foreground mb-1 uppercase text-sm">{step.title}</h4>
                  <p className="text-xs text-muted-foreground font-mono">{step.detail}</p>
                </motion.div>
                {idx < arr.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    whileInView={{ opacity: 1, width: "auto" }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15 + 0.1 }}
                    className="hidden lg:flex px-4 items-center justify-center text-primary/50"
                  >
                    <ArrowRight className="w-6 h-6 animate-pulse" />
                  </motion.div>
                )}
                {/* Mobile downward arrow */}
                {idx < arr.length - 1 && (
                  <div className="lg:hidden py-4 text-primary/50">
                    <ArrowRight className="w-6 h-6 rotate-90 animate-pulse" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 4. AI INNOVATION */}
      <Section id="innovation" className="bg-card/30 border-y border-white/5 z-10">
        <SectionHeader title="AI Innovation" subtitle="Beyond Basic Collaborative Filtering" />
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-5">
            <FeatureBlock
              title="LambdaRank Optimization"
              desc="We framed recommendation as a learning-to-rank problem, optimizing directly for NDCG to ensure the most relevant items appear first in the rail."
            />
            <FeatureBlock
              title="Edge-Optimized ONNX"
              desc="Model converted to ONNX format, reducing inference latency by 60% compared to native LightGBM, allowing real-time scoring on commodity hardware."
            />
            <FeatureBlock
              title="Sequential Cart Logic"
              desc="Context-aware engine that considers the order of items added to the cart, capturing nuanced purchasing intents rather than flat co-occurrence."
            />
            <FeatureBlock
              title="Voice AI + LLM Interface"
              desc="Powered by Groq Llama 3.3 70B for ultra-fast natural language parsing, allowing hands-free cart modifications and complex intent extraction."
            />
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-background rounded-xl border border-white/10 overflow-hidden"
          >
            <div className="grid grid-cols-2 bg-card border-b border-white/10 p-4">
              <div className="font-bold text-muted-foreground uppercase text-sm tracking-wider">Rule-Based Systems</div>
              <div className="font-bold text-primary uppercase text-sm tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> AI_Fooder (ML)
              </div>
            </div>
            <div className="divide-y divide-white/5">
              {[
                ["Static 'Frequently Bought Together'", "Dynamic Contextual Vectors"],
                ["Category Siloed", "Cross-Category Embeddings"],
                ["Prone to Cold Start", "Content + Collaborative Hybrid"],
                ["Manual Merchandising", "Automated LambdaRank"],
                ["High Latency DB Joins", "Sub-20ms ONNX Inference"]
              ].map((row, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="grid grid-cols-2 p-3 text-sm md:text-base hover:bg-white/3 transition-colors"
                >
                  <div className="text-muted-foreground pr-4">{row[0]}</div>
                  <div className="text-card-foreground font-medium pl-4 border-l border-white/5 text-primary/90">{row[1]}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* 5. PERFORMANCE & SCALE */}
      <Section id="performance" className="z-10">
        <SectionHeader title="Performance Metrics" subtitle="Engineered for Enterprise Scale" />
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            className="bg-card border-glow p-6 md:p-8 rounded-xl box-glow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6 uppercase flex items-center gap-3">
              <Activity className="text-primary" /> Latency Breakdown (P99)
            </h3>

            <div className="space-y-6">
              <LatencyBar label="Network Request" time={12} width="15%" />
              <LatencyBar label="Stage 1: Retrieval (PostgreSQL pgvector)" time={18} width="25%" />
              <LatencyBar label="Stage 2: Ranking (ONNX Inference)" time={8} width="10%" />
              <LatencyBar label="Feature Hydration & Response" time={5} width="8%" />

              <div className="pt-6 mt-6 border-t border-white/10 flex justify-between items-center text-xl">
                <span className="font-bold text-muted-foreground">Total P99 Latency</span>
                <span className="font-bold text-primary font-mono text-glow">43 ms</span>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* 6. BUSINESS IMPACT */}
      <Section id="impact" className="bg-primary/5 border-y border-primary/20 z-10 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(57,255,20,0.1)_0%,transparent_70%)] pointer-events-none" />
        <SectionHeader title="Business Impact" subtitle="Driving Measurable Growth" />

        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 relative z-10">
          <ImpactCounter end={32} suffix="%" label="Attach Rate" delay={0} />
          <ImpactCounter end={14} suffix="%" prefix="+" label="AOV Lift" delay={0.1} />
          <ImpactCounter end={4} suffix=".8x" label="CTR Increase" delay={0.2} />
          <ImpactCounter end={22} suffix="%" prefix="+" label="Revenue Lift" delay={0.3} />
        </div>
      </Section>

      {/* 7. TECH STACK */}
      <Section id="stack" className="z-10">
        <SectionHeader title="Technology Stack" subtitle="Modern, Scalable, Resilient" />
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Node.js", "Express", "React", "Tailwind CSS",
              "LightGBM", "ONNX Runtime", "Drizzle ORM", "PostgreSQL",
              "Groq Llama 3.3 70B", "Cloudflare Pages", "Render",
              "LRU Cache", "MD5 A/B Bucketing"
            ].map((tech, idx) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="px-6 py-3 border border-white/10 rounded-full bg-card hover:border-primary hover:text-primary transition-colors cursor-default text-sm md:text-base font-mono"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* PLATFORM ROLES SECTION */}
      <Section id="roles" className="z-10">
        <SectionHeader title="Platform Roles" subtitle="Three levels of access, built for scale" />
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            {
              icon: User,
              title: 'User',
              badge: 'Customer',
              color: '#ef4444',
              glow: 'rgba(239,68,68,0.3)',
              border: 'rgba(239,68,68,0.4)',
              image: '/user_dashboard.png',
              desc: 'The end-user experience — personalized, fast and AI-powered.',
              features: [
                '🍔 Browse restaurants & menus by category',
                '🤖 AI-powered personalized recommendations',
                '🛒 Smart cart with upsell suggestions',
                '🎙️ Voice AI ordering (Groq Llama 3.3 70B)',
                '📍 Real-time delivery tracking',
                '📋 Full order history & reorder',
                '👤 Google OAuth profile & preferences',
              ]
            },
            {
              icon: Shield,
              title: 'Admin',
              badge: 'Restaurant Manager',
              color: '#22c55e',
              glow: 'rgba(34,197,94,0.3)',
              border: 'rgba(34,197,94,0.4)',
              image: '/admin_dashboard.png',
              desc: 'Full restaurant control — manage menu, orders, and revenue.',
              features: [
                '🏪 Restaurant profile & settings management',
                '🍽️ Menu CRUD — add, edit, delete items',
                '📦 Live order management & status updates',
                '📊 Revenue & sales analytics dashboard',
                '🏷️ Category & tag management',
                '🔔 Order notifications & alerts',
                '📈 Item-level performance metrics',
              ]
            },
            {
              icon: Users,
              title: 'Super Admin',
              badge: 'Platform Owner',
              color: '#a855f7',
              glow: 'rgba(168,85,247,0.3)',
              border: 'rgba(168,85,247,0.4)',
              image: '/superadmin_dashboard.png',
              desc: 'God-mode control — full system oversight and AI tuning.',
              features: [
                '🌐 All users & restaurants management',
                '🤖 CSAO AI engine config & A/B tests',
                '📡 Real-time telemetry & system health',
                '🧪 Experiment group bucketing (MD5)',
                '🔒 Role & permission management',
                '📊 Platform-wide KPI dashboards',
                '⚙️ Feature flag & rollout controls',
              ]
            }
          ].map((role, idx) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="relative rounded-xl overflow-hidden flex flex-col"
              style={{ border: `1px solid ${role.border}`, background: 'rgba(0,0,0,0.4)' }}
            >
              {/* Glow top line */}
              <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, transparent, ${role.color}, transparent)` }} />

              {/* Badge */}
              <div className="absolute top-4 right-4 z-10">
                <span className="text-xs font-mono px-2 py-1 rounded-full" style={{ background: `${role.glow}`, color: role.color, border: `1px solid ${role.border}` }}>
                  {role.badge}
                </span>
              </div>

              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <motion.img
                  src={role.image}
                  alt={`${role.title} Dashboard`}
                  className="w-full h-full object-cover object-top"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.85) 100%)` }} />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-3 flex-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: role.glow }}>
                    <role.icon className="w-5 h-5" style={{ color: role.color }} />
                  </div>
                  <h3 className="text-xl font-bold uppercase tracking-wider" style={{ color: role.color }}>{role.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{role.desc}</p>
                <ul className="space-y-2 mt-1">
                  {role.features.map((f, fi) => (
                    <motion.li
                      key={fi}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 + fi * 0.06 }}
                      className="text-sm text-card-foreground flex items-start gap-2"
                    >
                      <span>{f}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* 8. FINAL VERDICT / CTA */}
      <Section id="verdict" className="z-10 pb-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-widest text-glow mb-4">
              Early Production
              <br />
              <span className="text-primary">→ Enterprise Ready</span>
            </h2>
            <div className="h-1 w-32 bg-primary mx-auto rounded-full box-glow-strong mt-6" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center gap-6"
          >
            <p className="text-muted-foreground text-lg max-w-lg mx-auto">
              Experience the full AI-powered food delivery system live.
            </p>

            {/* Big Animated CTA Button — Multicolor */}
            <motion.a
              href="https://ai-fooder.pages.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative px-6 py-4 sm:px-12 sm:py-6 font-bold text-base sm:text-xl rounded-none uppercase tracking-widest flex items-center gap-2 sm:gap-3 overflow-hidden cursor-pointer select-none"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(57,255,20,0.5)',
                  '0 0 20px rgba(0,200,255,0.5)',
                  '0 0 20px rgba(255,80,255,0.5)',
                  '0 0 20px rgba(255,200,0,0.5)',
                  '0 0 20px rgba(57,255,20,0.5)',
                ],
                borderColor: [
                  'rgba(57,255,20,0.9)',
                  'rgba(0,200,255,0.9)',
                  'rgba(255,80,255,0.9)',
                  'rgba(255,200,0,0.9)',
                  'rgba(57,255,20,0.9)',
                ]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              style={{ border: '2px solid rgba(57,255,20,0.9)' }}
              whileHover="hover"
              whileTap={{ scale: 0.94 }}
              initial="initial"
            >
              {/* Shimmer sweep */}
              <motion.span
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(105deg, transparent 35%, rgba(57,255,20,0.22) 50%, transparent 65%)' }}
                variants={{
                  initial: { x: '-120%' },
                  hover: { x: '220%', transition: { duration: 0.65, ease: 'easeInOut' } }
                }}
              />
              {/* Radial glow fill */}
              <motion.span
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at center, rgba(57,255,20,0.15) 0%, transparent 65%)' }}
                variants={{
                  initial: { opacity: 0 },
                  hover: { opacity: 1, transition: { duration: 0.25 } }
                }}
              />
              {/* Outer pulse ring */}
              <motion.span
                className="absolute inset-0 pointer-events-none"
                style={{ border: '2px solid rgba(57,255,20,0.6)' }}
                variants={{
                  initial: { opacity: 0, scale: 1 },
                  hover: {
                    opacity: [0, 1, 0],
                    scale: [1, 1.08, 1.16],
                    transition: { duration: 1.1, repeat: Infinity, ease: 'easeOut' }
                  }
                }}
              />
              {/* Second delayed pulse ring */}
              <motion.span
                className="absolute inset-0 pointer-events-none"
                style={{ border: '1px solid rgba(57,255,20,0.35)' }}
                variants={{
                  initial: { opacity: 0, scale: 1 },
                  hover: {
                    opacity: [0, 0.7, 0],
                    scale: [1, 1.14, 1.25],
                    transition: { duration: 1.1, repeat: Infinity, ease: 'easeOut', delay: 0.4 }
                  }
                }}
              />
              {/* Icon + Text */}
              <motion.span
                className="relative z-10 flex items-center gap-3"
                variants={{
                  initial: { color: 'rgba(57,255,20,0.85)' },
                  hover: { color: '#39ff14', textShadow: '0 0 18px rgba(57,255,20,1)', transition: { duration: 0.2 } }
                }}
              >
                <motion.span
                  variants={{
                    initial: { y: 0 },
                    hover: { y: [-3, 3, -2, 2, 0], transition: { duration: 0.55 } }
                  }}
                >
                  <ExternalLink className="w-6 h-6" />
                </motion.span>
                <motion.span
                  animate={{
                    color: [
                      '#39ff14',
                      '#00c8ff',
                      '#ff50ff',
                      '#ffc800',
                      '#39ff14',
                    ]
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                >
                  View AI Fooder.com
                </motion.span>
                <motion.span
                  variants={{
                    initial: { x: 0, opacity: 0.5 },
                    hover: { x: [0, 5, 0], opacity: 1, transition: { duration: 0.5, repeat: Infinity } }
                  }}
                >
                  <ChevronRight className="w-6 h-6" />
                </motion.span>
              </motion.span>
            </motion.a>
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-background py-8 text-center text-muted-foreground text-sm font-mono relative z-10">
        <p>SYSTEM.HALT // © {new Date().getFullYear()} @biranchicreativity. All rights reserved.</p>
      </footer>
    </div>
  );
}

// Subcomponents
function FeatureBlock({ title, desc }: { title: string; desc: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="border-l-2 border-primary/30 pl-6 hover:border-primary transition-colors"
    >
      <h4 className="text-xl font-bold text-foreground mb-2">{title}</h4>
      <p className="text-muted-foreground leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function LatencyBar({ label, time, width }: { label: string; time: number; width: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-2 font-mono">
        <span className="text-card-foreground">{label}</span>
        <span className="text-primary">{time} ms</span>
      </div>
      <div className="h-3 bg-background rounded-full overflow-hidden border border-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full bg-primary box-glow"
        />
      </div>
    </div>
  );
}

function ImpactCounter({ end, suffix = "", prefix = "", label, delay = 0 }: { end: number; suffix?: string; prefix?: string; label: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className="text-center p-4"
    >
      <div className="text-4xl md:text-6xl font-bold text-primary font-mono text-glow mb-1">
        {prefix}
        <CountUp end={end} duration={2.5} enableScrollSpy scrollSpyOnce />
        {suffix}
      </div>
      <div className="text-xs md:text-sm font-bold text-foreground uppercase tracking-widest">{label}</div>
    </motion.div>
  );
}
