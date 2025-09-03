'use client';

import React from "react";
import { motion } from "framer-motion";
import { FileText, ClipboardList, CheckCircle2, ShieldCheck, Timer, Mail, Phone, FileSearch, Scale, Calendar, ArrowRight } from "lucide-react";
import Button from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Input from "@/components/ui/input";
import Textarea from "@/components/ui/textarea";

// Small helper for section wrappers
const Section = ({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) => (
  <section id={id} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
    {children}
  </section>
);

const Feature = ({ Icon, title, children }: { Icon: any; title: string; children: React.ReactNode }) => (
  <Card className="h-full shadow-sm border border-zinc-200">
    <CardHeader className="pb-3">
      <div className="flex items-center gap-3">
        <Icon className="w-6 h-6" aria-hidden />
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
      </div>
    </CardHeader>
    <CardContent className="text-sm leading-6 text-zinc-700">{children}</CardContent>
  </Card>
);

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="text-center">
    <div className="text-3xl md:text-4xl font-semibold">{value}</div>
    <div className="text-zinc-600 text-sm mt-1">{label}</div>
  </div>
);

const Step = ({ number, title, desc }: { number: number; title: string; desc: string }) => (
  <div className="relative pl-10">
    <div className="absolute left-0 top-0 w-7 h-7 rounded-full bg-zinc-900 text-white flex items-center justify-center text-sm font-semibold">{number}</div>
    <div className="font-medium">{title}</div>
    <div className="text-zinc-600 text-sm leading-6">{desc}</div>
  </div>
);

export default function ParalegalSite() {
  return (
    <div className="font-sans text-zinc-900">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-zinc-200">
        <Section className="flex items-center justify-between py-3">
          <a href="#top" className="flex items-center gap-2 font-semibold">
            <Scale className="w-5 h-5" aria-hidden />
            <span>Remote Legal Solutions LLC</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:underline">Services</a>
            <a href="#process" className="hover:underline">Process</a>
            <a href="#about" className="hover:underline">About</a>
            <a href="#faq" className="hover:underline">FAQ</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
          <a href="#contact" className="md:block hidden">
            <Button className="rounded-2xl">Request a Quote</Button>
          </a>
        </Section>
      </header>

      {/* Hero */}
      <div id="top" className="bg-gradient-to-b from-zinc-50 to-white">
        <Section className="grid lg:grid-cols-2 gap-10 items-center py-16 md:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
              Freelance Paralegal Services for <span className="underline decoration-4 decoration-zinc-900">Medical Record & Billing Chronologies</span>
            </h1>
            <p className="mt-4 text-zinc-700 text-lg leading-7">
              I help attorneys and claims professionals transform complex medical records into clear, defensible timelines and summaries—so you can litigate with confidence.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#contact"><Button size="lg" className="rounded-2xl">Get Started <ArrowRight className="w-4 h-4 ml-2" /></Button></a>
              <a href="mailto:lmsparalegal01@gmail.com"><Button variant="outline" size="lg" className="rounded-2xl flex items-center gap-2"><Mail className="w-4 h-4" /> Email Me</Button></a>
              <a href="tel:19789954505"><Button variant="outline" size="lg" className="rounded-2xl flex items-center gap-2"><Phone className="w-4 h-4" /> Call Me</Button></a>
              <a href="#services" className="text-sm underline">See services</a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6">
              <Stat value="24–72h" label="Typical turnaround" />
              <Stat value=">98%" label="Attorney satisfaction" />
              <Stat value="HIPAA" label="Compliant practices" />
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">What you’ll receive</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-zinc-700 grid gap-3">
                <div className="flex items-start gap-3"><ClipboardList className="w-5 h-5 mt-0.5" /><span>
                  Chronologies (medical & billing) with sources and Bates references
                </span></div>
                <div className="flex items-start gap-3"><FileSearch className="w-5 h-5 mt-0.5" /><span>
                  Document review notes highlighting key facts, causation, and damages
                </span></div>
                <div className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 mt-0.5" /><span>
                  Issue-spotting & variance flags (gaps, duplicate charges, inconsistencies)
                </span></div>
                <div className="flex items-start gap-3"><ShieldCheck className="w-5 h-5 mt-0.5" /><span>
                  HIPAA-conscious handling & secure file transfer
                </span></div>
              </CardContent>
            </Card>
          </motion.div>
        </Section>
      </div>

      {/* Services */}
      <Section id="services" className="py-14 md:py-20">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold">Core Services</h2>
          <a href="#contact" className="hidden md:block"><Button variant="outline" className="rounded-2xl">Request Scope</Button></a>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Feature Icon={ClipboardList} title="Medical Record Chronologies">
            Chronological summaries that map encounters, diagnoses, and providers—cross-referenced to page/Bates and source documents. Delivered as Word, PDF, or Excel.
          </Feature>
          <Feature Icon={FileText} title="Billing Chronologies & Audits">
            Itemized billing timelines that identify duplicates, CPT/ICD mismatches, gaps in treatment, and outliers to support negotiation or trial.
          </Feature>
          <Feature Icon={FileSearch} title="Document Review & Summaries">
            Focused review memos that surface key facts, causation, pre-existing conditions, and damages with pinpoint citations.
          </Feature>
          <Feature Icon={Timer} title="Rush & Trial Support">
            Expedited turnaround for hearings, mediations, and trial—ask about evening/weekend availability.
          </Feature>
          <Feature Icon={ShieldCheck} title="Confidential & Compliant">
            Secure file handling with NDA available upon request. HIPAA-conscious workflows and least-access principles.
          </Feature>
          <Feature Icon={Calendar} title="Ongoing Matter Support">
            Rolling updates to chronologies as new records arrive, keeping your case file synced and ready.
          </Feature>
        </div>
      </Section>

      {/* Process */}
      <div className="bg-zinc-50 border-y border-zinc-200">
        <Section id="process" className="py-14 md:py-20">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8">How It Works</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Step number={1} title="Scope & Quote" desc="Share case type, deadlines, and file volume. You’ll receive a flat or hourly quote." />
            <Step number={2} title="Secure Transfer" desc="Upload via your portal or secure link. I sign NDAs and follow HIPAA-conscious practices." />
            <Step number={3} title="Review & Build" desc="Records are indexed, de-duplicated, and synthesized into a clear, cite-backed chronology." />
            <Step number={4} title="Delivery & Revisions" desc="Receive files in your preferred format. Light revisions included within 7 days." />
          </div>
        </Section>
      </div>

      {/* About */}
      <Section id="about" className="py-14 md:py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">About the Paralegal</h2>
            <p className="text-zinc-700 leading-7">
              I’m Lauren Sorensen, an experienced freelance paralegal focused on personal injury, medical malpractice, and insurance matters. I translate complex medical and billing records into litigation-ready chronologies and concise review memos—saving attorneys hours per case.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm text-zinc-700">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 mt-0.5" /> Proficient with CPT/ICD coding references</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 mt-0.5" /> Familiar with Bates stamping & record indexing</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 mt-0.5" /> Advanced Excel & Word templates delivered</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-5 h-5 mt-0.5" /> U.S.-based, responsive communication</li>
            </ul>
          </div>
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Typical Deliverables</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-700 grid gap-3">
              <div>
                <div className="font-medium">Medical Record Chronology</div>
                <div>Timeline of encounters with provider, facility, diagnosis, treatment, and key notes. Bates/source citations included.</div>
              </div>
              <div>
                <div className="font-medium">Billing Chronology / Audit</div>
                <div>Itemized charges, dates of service, payor status, duplicates, unexplained variances, and suggested follow-ups.</div>
              </div>
              <div>
                <div className="font-medium">Document Review Memo</div>
                <div>Issue-spotting summary: liability, causation, damages, pre-existing conditions, and inconsistencies.</div>
              </div>
              <div className="text-xs text-zinc-500">Formats: DOCX, PDF, XLSX. Custom templates available.</div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* FAQ */}
      <div id="faq" className="bg-zinc-50 border-y border-zinc-200">
        <Section className="py-14 md:py-20">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-8 text-sm">
            <div>
              <div className="font-medium mb-1">Do you work with PI, med mal, and insurance defense?</div>
              <p className="text-zinc-700">Yes. I routinely support PI, med mal, and insurance matters for both plaintiff and defense counsel.</p>
            </div>
            <div>
              <div className="font-medium mb-1">What’s your pricing model?</div>
              <p className="text-zinc-700">Flat-rate per project or hourly. Share file volume and deadlines for a tailored quote.</p>
            </div>
            <div>
              <div className="font-medium mb-1">How do you handle confidentiality?</div>
              <p className="text-zinc-700">NDA available upon request. I follow HIPAA-conscious, least-access workflows and secure file transfer.</p>
            </div>
            <div>
              <div className="font-medium mb-1">Can you use our templates?</div>
              <p className="text-zinc-700">Absolutely. I can deliver in your firm’s preferred templates and formats.</p>
            </div>
          </div>
        </Section>
      </div>

      {/* Contact */}
      <Section id="contact" className="py-14 md:py-20">
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-2">Request a Quote</h2>
            <p className="text-zinc-700 mb-6">Share a bit about your matter and timeline. I’ll reply with next steps and a quote.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thanks! Your request has been recorded. Replace this with your form handler or email.");
              }}
              className="grid gap-4 max-w-xl"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <Input required placeholder="Name" />
                <Input required type="email" placeholder="Email" />
              </div>
              <Input placeholder="Firm / Organization (optional)" />
              <Input placeholder="Case Type (e.g., PI, Med Mal, Insurance)" />
              <div className="grid md:grid-cols-2 gap-4">
                <Input placeholder="Estimated Page Count" />
                <Input placeholder="Deadline" />
              </div>
              <Textarea placeholder="Briefly describe the scope (files available, deliverables, format preferences)" className="min-h-[120px]" />
              <div className="flex items-center gap-3">
                <Button type="submit" className="rounded-2xl">Send Request</Button>
                <a href="mailto:lmsparalegal01@gmail.com" className="text-sm underline">or email directly</a>
              </div>
            </form>
          </div>
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Contact</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-700 grid gap-3">
              <a href="mailto:lmsparalegal01@gmail.com" className="flex items-center gap-2 hover:underline"><Mail className="w-5 h-5" /> lmsparalegal01@gmail.com</a>
              <a href="tel:19789954505" className="flex items-center gap-2 hover:underline"><Phone className="w-5 h-5" /> 978-995-4505</a>
              <div className="text-xs text-zinc-500">The email is set to Lauren Sorensen’s, and phone number is updated with tap-to-call support.</div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-zinc-200">
        <Section className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-600">
          <div>© {new Date().getFullYear()} Remote Legal Solutions LLC. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href="#top" className="hover:underline">Back to top</a>
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms</a>
          </div>
        </Section>
      </footer>
    </div>
  );
}
