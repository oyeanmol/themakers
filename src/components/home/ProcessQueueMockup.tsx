"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CheckCircle2, Clock, Layers, Sparkles } from "lucide-react";

interface TaskItem {
  id: string;
  title: string;
  tag: string;
  status: "queue" | "progress" | "review" | "completed";
}

const STEPS = [
  {
    num: "01",
    title: "Brief & Scope",
    desc: "Submit your task or project brief into your private task channel (Slack/WhatsApp/Trello). We clarify requirements within hours.",
  },
  {
    num: "02",
    title: "Build & Iterate",
    desc: "We execute your active tasks sequentially with 24-48 hour turnaround cycles, delivering live preview URLs and Figma files.",
  },
  {
    num: "03",
    title: "Review & Deploy",
    desc: "You review the work, request unlimited revisions if needed, and we deploy directly to your production servers.",
  },
];

const INITIAL_TASKS: TaskItem[] = [
  { id: "t1", title: "Checkout Flow UX Wireframes", tag: "UI/UX", status: "completed" },
  { id: "t2", title: "Next.js 14 Speed Optimization", tag: "Web Dev", status: "review" },
  { id: "t3", title: "Stripe Webhook Integration", tag: "Backend", status: "progress" },
  { id: "t4", title: "Dark Mode Token Migration", tag: "Design System", status: "queue" },
];

export const ProcessQueueMockup: React.FC = () => {
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);

  useEffect(() => {
    const interval = setInterval(() => {
      setTasks((prev) => {
        const next = [...prev];
        const progressIdx = next.findIndex((t) => t.status === "progress");
        const queueIdx = next.findIndex((t) => t.status === "queue");

        if (progressIdx !== -1) {
          next[progressIdx].status = "review";
        }
        if (queueIdx !== -1) {
          next[queueIdx].status = "progress";
        } else {
          return INITIAL_TASKS;
        }
        return next;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 md:py-32 bg-[#F1F5F9] text-[#0F172A] border-b border-[#CBD5E1]" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="ENGAGEMENT MODEL"
          title="How We Work: Transparent 3-Step Execution"
          subtitle="No complex project management layers. Just a streamlined queue moving your digital product forward."
          theme="light"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: 3 Steps */}
          <div className="lg:col-span-5 space-y-8">
            {STEPS.map((step) => (
              <div key={step.num} className="flex items-start gap-5">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#0F172A] text-white font-mono text-sm font-bold shrink-0 shadow-md">
                  {step.num}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-[#0F172A] mb-1.5">{step.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed font-normal">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Interactive Board Mockup */}
          <div className="lg:col-span-7 bg-[#0F172A] p-6 rounded-2xl border border-slate-700 shadow-2xl relative overflow-hidden text-white">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-700 text-xs">
              <div className="flex items-center gap-2 font-mono font-semibold text-white">
                <Layers className="w-4 h-4 text-[#38BDF8]" />
                <span>THEMAKERS ACTIVE TASK QUEUE</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-mono text-[11px]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                ACTIVE QUEUE
              </span>
            </div>

            {/* Task Columns / List Mockup */}
            <div className="space-y-3">
              <AnimatePresence>
                {tasks.map((task) => {
                  const isProgress = task.status === "progress";
                  const isReview = task.status === "review";
                  const isCompleted = task.status === "completed";

                  return (
                    <motion.div
                      key={task.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className={`p-4 rounded-xl border flex items-center justify-between text-xs transition-colors ${
                        isProgress
                          ? "bg-[#38BDF8]/15 border-[#38BDF8]/50 text-white"
                          : isReview
                          ? "bg-amber-500/15 border-amber-500/40 text-white"
                          : isCompleted
                          ? "bg-emerald-500/15 border-emerald-500/40 text-white/70"
                          : "bg-white/5 border-white/10 text-white/60"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {isCompleted && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                        {isReview && <Sparkles className="w-4 h-4 text-amber-400 shrink-0 animate-spin" />}
                        {isProgress && <Clock className="w-4 h-4 text-[#38BDF8] shrink-0 animate-pulse" />}
                        {!isCompleted && !isReview && !isProgress && (
                          <span className="w-2 h-2 rounded-full bg-white/30 shrink-0" />
                        )}
                        <div>
                          <div className="font-medium text-sm text-white">{task.title}</div>
                          <span className="text-[10px] font-mono text-white/50">{task.tag}</span>
                        </div>
                      </div>

                      {/* Status Tag Pill */}
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase font-semibold ${
                          isProgress
                            ? "bg-[#38BDF8] text-black"
                            : isReview
                            ? "bg-amber-400 text-black"
                            : isCompleted
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-white/10 text-white/50"
                        }`}
                      >
                        {task.status}
                      </span>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
