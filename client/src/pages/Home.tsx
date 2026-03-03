import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import CountUp from "react-countup";
import { 
  Terminal, ShoppingCart, Search, Cpu, BarChart3, ArrowRight, 
  Activity, CheckCircle2, Server, Database, Layers, Network, Zap,
  ChevronRight, Github
} from "lucide-react";
import { Section, SectionHeader } from "@/components/Section";
import { useCreateWaitlist } from "@/hooks/use-waitlist";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  
  const { mutate: joinWaitlist, isPending } = useCreateWaitlist();
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    joinWaitlist({ email }, {
      onSuccess: () => {
        toast({
          title: "Access Granted",
          description: "You've been added to the enterprise waitlist.",
          className: "bg-card border-primary text-primary-foreground",
        });
        setEmail("");
      },
      onError: (err) => {
        toast({
          title: "System Error",
          description: err.message,
          variant: "destructive",
        });
      }
    });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary/30">
      {/* Global Background Elements */}
      <div className="fixed inset-0 pointer-events-none bg-grid-pattern opacity-40 z-0" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 px-4 z-10 overflow-hidden">
        <motion.div style={{ y: yBg }} className="absolute inset-0 z-0 flex items-center justify-center opacity-20">
           {/* Abstract tech shapes in background */}
           <div className="w-[120%] h-[1px] bg-primary/20 rotate-12 absolute" />
           <div className="w-[120%] h-[1px] bg-primary/20 -rotate-12 absolute" />
           <div className="w-64 h-64 border border-primary/20 rounded-full absolute" />
           <div className="w-96 h-96 border border-primary/10 rounded-full absolute" />
        </motion.div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-mono mb-8"
          >
            <Activity className="w-4 h-4 animate-pulse" />
            <span>SYSTEM.STATUS == ONLINE</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-6 drop-shadow-lg"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            AI_Fooder
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-3xl text-card-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Real-Time <span className="text-primary font-bold">ML-Powered</span> CSAO System with Voice AI Integration
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <button 
              onClick={() => scrollToSection('architecture')}
              className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-none border border-primary hover:bg-primary/90 transition-all uppercase tracking-widest box-glow-strong hover:scale-105 active:scale-95 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Explore System <ChevronRight className="w-5 h-5" />
            </button>
            <button 
              className="px-8 py-4 bg-transparent text-primary font-bold rounded-none border border-primary/50 hover:bg-primary/10 transition-all uppercase tracking-widest flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Github className="w-5 h-5" /> View Source
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. EXECUTIVE SUMMARY */}
      <Section id="summary" className="bg-card/50 border-y border-white/5 backdrop-blur-sm z-10">
        <SectionHeader title="Executive Summary" subtitle="Performance over Baseline" />
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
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
              className="bg-background border-glow p-8 rounded-xl flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-4xl font-bold text-primary mb-2 font-mono">{stat.value}</h3>
              <p className="text-xl font-bold text-foreground mb-3">{stat.label}</p>
              <p className="text-muted-foreground">{stat.desc}</p>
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
                  <step.icon className="w-10 h-10 text-primary mx-auto mb-4" />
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
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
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
                <div key={i} className="grid grid-cols-2 p-4 text-sm md:text-base">
                  <div className="text-muted-foreground pr-4">{row[0]}</div>
                  <div className="text-card-foreground font-medium pl-4 border-l border-white/5">{row[1]}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* 5. PERFORMANCE & SCALE */}
      <Section id="performance" className="z-10">
        <SectionHeader title="Performance Metrics" subtitle="Engineered for Enterprise Scale" />
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-card border-glow p-8 md:p-12 rounded-xl box-glow">
            <h3 className="text-2xl font-bold mb-8 uppercase flex items-center gap-3">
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
          </div>
        </div>
      </Section>

      {/* 6. BUSINESS IMPACT */}
      <Section id="impact" className="bg-primary/5 border-y border-primary/20 z-10 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(57,255,20,0.1)_0%,transparent_70%)] pointer-events-none" />
        <SectionHeader title="Business Impact" subtitle="Driving Measurable Growth" />
        
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 relative z-10">
          <ImpactCounter end={32} suffix="%" label="Attach Rate" />
          <ImpactCounter end={14} suffix="%" prefix="+" label="AOV Lift" />
          <ImpactCounter end={4} suffix=".8x" label="CTR Increase" />
          <ImpactCounter end={22} suffix="%" prefix="+" label="Revenue Lift" />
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

      {/* 8. FINAL VERDICT / CTA */}
      <Section id="verdict" className="z-10 pb-32">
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
            className="bg-card border-glow p-8 md:p-12 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
            
            <h3 className="text-2xl font-bold mb-4">Initialize Deployment</h3>
            <p className="text-muted-foreground mb-8">Join the enterprise beta waitlist to get early access to the API and hosted models.</p>
            
            <form onSubmit={handleWaitlistSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ENTER_EMAIL_ADDRESS" 
                className="flex-1 bg-background border border-white/20 rounded-none px-4 py-3 font-mono text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-white placeholder:text-white/30"
              />
              <button 
                type="submit"
                disabled={isPending}
                className="bg-primary text-primary-foreground font-bold px-8 py-3 uppercase tracking-wider hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isPending ? (
                  <Terminal className="w-5 h-5 animate-pulse" />
                ) : (
                  <>Execute <ChevronRight className="w-5 h-5" /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-background py-8 text-center text-muted-foreground text-sm font-mono relative z-10">
        <p>SYSTEM.HALT // © {new Date().getFullYear()} AI_Fooder. All rights reserved.</p>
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

function ImpactCounter({ end, suffix = "", prefix = "", label }: { end: number; suffix?: string; prefix?: string; label: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="text-center p-6"
    >
      <div className="text-4xl md:text-6xl font-bold text-primary font-mono text-glow mb-2">
        {prefix}
        <CountUp end={end} duration={2.5} enableScrollSpy scrollSpyOnce />
        {suffix}
      </div>
      <div className="text-sm md:text-base font-bold text-foreground uppercase tracking-widest">{label}</div>
    </motion.div>
  );
}
