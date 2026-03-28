import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { TechTag } from "@/components/ui/TechTag";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const projectsData: Record<string, {
  name: string;
  description: string;
  fullDescription: string;
  stack: string[];
  impact: string;
  challenges: string[];
  features: string[];
  url?: string;
}> = {
  "banking-customer-apis": {
    name: "Banking Customer APIs",
    description: "Real-time APIs for customer and employee data at IDFC First Bank using Java, Micronaut, and Aerospike.",
    fullDescription: "Developed real-time APIs for customers' data using Java, Micronaut, and Aerospike, efficiently managing large data volumes and boosting response times. Also built backend APIs for employees' data with token-based authorization, integrating with Phenom for new candidate hiring and ServiceNow for seamless data consumption. Led migration of the EDP application from on-prem standalone servers to AWS EKS, and migrated data synchronization from GlueSync to GoldenGate achieving enhanced 99.9% data accuracy.",
    stack: ["Java", "Micronaut", "Aerospike", "AWS EKS", "Kubernetes", "GoldenGate"],
    impact: "99.9% data accuracy, improved response times, seamless AWS EKS migration",
    challenges: [
      "Managing large volumes of real-time customer data with low latency",
      "Implementing token-based authorization for employee data APIs",
      "Migrating data synchronization from GlueSync to GoldenGate without downtime",
      "Migrating the EDP application from on-prem servers to AWS EKS"
    ],
    features: [
      "Real-time customer data APIs with Aerospike",
      "Token-based authorization for employee data",
      "Integration with Phenom and ServiceNow",
      "AWS EKS deployment with high availability"
    ]
  },
  "clm-ai-tool": {
    name: "CLM AI Tool",
    description: "Proof of concept for an enterprise Contract Lifecycle Management tool with AI-powered writing assistant and semantic search.",
    fullDescription: "Developed a proof of concept for an enterprise Contract Lifecycle Management (CLM) tool implementing cutting-edge AI features. The tool includes an AI writing assistant to help draft and improve contract language, semantic search powered by Retrieval-Augmented Generation (RAG) to find relevant contract clauses, and intelligent contract analysis capabilities.",
    stack: ["Java", "RAG", "Semantic Search", "AI", "NLP", "Vector Database"],
    impact: "AI-powered contract management reducing manual review time",
    challenges: [
      "Implementing accurate semantic search across large contract corpora",
      "Building a RAG pipeline that retrieves contextually relevant contract clauses",
      "Designing an AI writing assistant that understands legal contract language",
      "Ensuring data privacy and security for sensitive contract content"
    ],
    features: [
      "AI writing assistant for contract drafting",
      "Semantic search using RAG",
      "Intelligent contract clause retrieval",
      "Enterprise-grade security for sensitive documents"
    ]
  },
  "csr-scholarship-portal": {
    name: "CSR Scholarship Portal",
    description: "Scholarship application portal built from scratch for thousands of students to apply for MBA and Engineering scholarships.",
    fullDescription: "Developed a full-featured CSR Scholarship Portal from scratch with a team of 4, enabling thousands of students to apply for MBA and Engineering scholarships online. The platform streamlines the entire application lifecycle — from student registration and document submission to admin review and award tracking — replacing manual processes with a fast, accessible digital experience built on FlutterFlow and Java SpringBoot.",
    stack: ["FlutterFlow", "Java", "SpringBoot", "REST APIs"],
    impact: "Thousands of students seamlessly applying for MBA and Engineering scholarships",
    challenges: [
      "Designing a portal accessible and intuitive enough for a large, diverse student base",
      "Building a reliable document upload and verification workflow at scale",
      "Coordinating frontend (FlutterFlow) and backend (SpringBoot) development across a 4-member team",
      "Ensuring data integrity and security for sensitive student and financial information"
    ],
    features: [
      "Student registration and scholarship application flow",
      "Document upload and submission management",
      "Admin dashboard for reviewing and managing applications",
      "Real-time application status tracking for students"
    ],
    url: "https://firstimpactscholarships.idfcfirst.bank.in/"
  },
  "sign-language-translator": {
    name: "Sign Language Translator",
    description: "Completely real-time ASL to English translation system using camera input with 90% success rate.",
    fullDescription: "Developed a completely real-time system that leverages camera input to identify and translate American Sign Language (ASL) to English with a 90% success rate. Established a proprietary dataset by collecting and labeling ASL gesture images, then trained a robust deep learning model using TensorFlow and OpenCV for real-time gesture recognition and translation.",
    stack: ["Python", "OpenCV", "TensorFlow", "Deep Learning", "Computer Vision"],
    impact: "90% success rate in real-time ASL-to-English translation",
    challenges: [
      "Building a proprietary dataset for diverse ASL gestures",
      "Achieving real-time performance with minimal latency",
      "Handling varying lighting conditions and hand positions",
      "Training a robust model that generalizes across different users"
    ],
    features: [
      "Real-time camera-based gesture recognition",
      "Proprietary ASL dataset for model training",
      "TensorFlow-powered deep learning model",
      "Live translation overlay with OpenCV"
    ]
  },
  "securedocs": {
    name: "SecureDocs",
    description: "Web application for secure encrypted file storage using multi-algorithm encryption and AWS S3.",
    fullDescription: "Developed a web application to store and retrieve text files in a secure and encrypted manner using the Django framework. Established a chunking process that divides files into three parts and encrypts each part using different secure algorithms (AES, 3DES, IDEA), then stores them inside AWS S3 buckets. This multi-algorithm approach ensures that even if one encryption method is compromised, the full file remains protected.",
    stack: ["Django", "AWS S3", "AES", "3DES", "IDEA", "Python"],
    impact: "Triple-algorithm encrypted file storage with zero single point of compromise",
    challenges: [
      "Implementing three distinct encryption algorithms seamlessly",
      "Designing a chunking process that splits files without data loss",
      "Managing encryption keys securely",
      "Ensuring performant file retrieval despite multi-step decryption"
    ],
    features: [
      "Multi-algorithm encryption (AES, 3DES, IDEA)",
      "File chunking into three separately encrypted parts",
      "Secure storage across AWS S3 buckets",
      "Transparent encryption/decryption on upload and download"
    ]
  }
};

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? projectsData[slug] : null;

  if (!project) {
    return (
      <Layout>
        <section className="py-20">
          <div className="container">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-foreground mb-4">Project Not Found</h1>
              <p className="text-muted-foreground mb-8">The project you're looking for doesn't exist.</p>
              <Button asChild>
                <Link to="/work">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Work
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-20">
        <div className="container max-w-4xl">
          {/* Back Link */}
          <Link
            to="/work"
            className="inline-flex items-center font-mono text-sm text-muted-foreground hover:text-primary transition-colors mb-8 opacity-0 animate-fade-in-up"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Work
          </Link>

          {/* Project Header */}
          <div className="mb-12 opacity-0 animate-fade-in-up stagger-1">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {project.name}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {project.fullDescription}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.stack.map((tech) => (
                <TechTag key={tech}>{tech}</TechTag>
              ))}
            </div>

            {/* Impact */}
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <span className="font-mono text-sm text-primary">
                <span className="text-muted-foreground">{"//"}</span> Impact: {project.impact}
              </span>
            </div>
          </div>

          <div className="opacity-0 animate-fade-in-up stagger-2">
            <CodeDivider label="Challenges" />
          </div>

          {/* Challenges */}
          <div className="mb-12 opacity-0 animate-fade-in-up stagger-3">
            <ul className="space-y-3">
              {project.challenges.map((challenge, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="font-mono text-primary mt-1">→</span>
                  <span className="text-muted-foreground">{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="opacity-0 animate-fade-in-up stagger-3">
            <CodeDivider label="Features" />
          </div>

          {/* Features */}
          <div className="mb-12 opacity-0 animate-fade-in-up stagger-4">
            <ul className="space-y-3">
              {project.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="font-mono text-primary mt-1">✓</span>
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* View Site Button */}
          {project.url && (
            <div className="pt-8 border-t border-border opacity-0 animate-fade-in-up stagger-4">
              <Button asChild variant="outline" className="font-mono">
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Site
                </a>
              </Button>
            </div>
          )}

        </div>
      </section>
    </Layout>
  );
}
