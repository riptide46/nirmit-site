import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { CodeLabel } from "@/components/ui/CodeLabel";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { TypingCursor } from "@/components/ui/TypingCursor";
import { ArrowRight } from "lucide-react";

const featuredProjects = [
  {
    name: "Banking Customer APIs",
    slug: "banking-customer-apis",
    description: "Real-time APIs for customer data at IDFC First Bank using Java, Micronaut, and Aerospike, efficiently managing large data volumes.",
    stack: ["Java", "Micronaut", "Aerospike", "AWS EKS"],
    impact: "High-volume data handling with improved response times",
  },
  {
    name: "CLM AI Tool",
    slug: "clm-ai-tool",
    description: "Proof of concept for an enterprise Contract Lifecycle Management tool with AI features including writing assistant and semantic search using RAG.",
    stack: ["Java", "RAG", "Semantic Search", "AI"],
    impact: "AI-powered contract management with semantic search",
  },
  {
    name: "Sign Language Translator",
    slug: "sign-language-translator",
    description: "Completely real-time system that leverages camera input to identify and translate ASL to English, utilizing Python, OpenCV, and TensorFlow.",
    stack: ["Python", "OpenCV", "TensorFlow"],
    impact: "90% success rate in recognizing ASL",
  },
  {
    name: "SecureDocs",
    slug: "securedocs",
    description: "Web application to store and retrieve text files securely using multi-algorithm encryption with chunked storage across AWS S3 buckets.",
    stack: ["Django", "AWS S3", "AES", "3DES"],
    impact: "Secure encrypted file storage with triple-algorithm protection",
  },
];

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-grid">
        <div className="container">
          <div className="max-w-3xl opacity-0 animate-fade-in-up">
            {/* Code-style label */}
            <CodeLabel className="mb-6">Java Developer</CodeLabel>

            {/* Headline with typing cursor */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Hi, I'm Nirmit Surve.
              <br />
              <span className="text-muted-foreground">I build reliable digital systems</span>
              <TypingCursor />
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed opacity-0 animate-fade-in-up stagger-1">
              A Mumbai-based Java Developer with 3+ years of experience designing, building,
              and migrating enterprise-level applications. Focused on delivering high-quality
              software solutions that scale and perform.
            </p>

            {/* CTA */}
            <div className="opacity-0 animate-fade-in-up stagger-2">
              <Button asChild size="lg" className="font-mono transition-transform hover:scale-105">
                <Link to="/work">
                  View Work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="container">
          <div className="opacity-0 animate-fade-in-up">
            <CodeDivider label="Featured Work" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <div
                key={project.name}
                className={`opacity-0 animate-fade-in-up stagger-${index + 1}`}
              >
                <ProjectCard {...project} className="hover-lift" />
              </div>
            ))}
          </div>

          {/* View All Link */}
          <div className="mt-12 text-center opacity-0 animate-fade-in-up stagger-4">
            <Link
              to="/work"
              className="inline-flex items-center font-mono text-sm text-muted-foreground hover:text-primary transition-colors link-underline"
            >
              <span className="text-primary mr-2">{"//"}</span>
              View all projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
