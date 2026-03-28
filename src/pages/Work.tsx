import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { ProjectCard } from "@/components/ui/ProjectCard";

const projects = [
  {
    name: "Banking Customer APIs",
    slug: "banking-customer-apis",
    description: "Developed real-time APIs for customers' data at IDFC First Bank using Java, Micronaut, and Aerospike, efficiently managing large data volumes and boosting response times. Also built backend APIs for employee data with token-based authorization, integrating with Phenom and ServiceNow.",
    stack: ["Java", "Micronaut", "Aerospike", "AWS EKS", "Kubernetes"],
    impact: "High-volume real-time data handling with improved response times",
  },
  {
    name: "CLM AI Tool",
    slug: "clm-ai-tool",
    description: "Developed a proof of concept for an enterprise Contract Lifecycle Management tool implementing AI features such as a writing assistant and semantic search using Retrieval-Augmented Generation (RAG).",
    stack: ["Java", "RAG", "Semantic Search", "AI", "NLP"],
    impact: "AI-powered contract management with semantic search capabilities",
  },
  {
    name: "CSR Scholarship Portal",
    slug: "csr-scholarship-portal",
    description: "Developed a scholarship application portal from scratch used by thousands of students to apply for MBA and Engineering scholarships. Built with a team of 4 using FlutterFlow for the frontend and Java SpringBoot for the backend.",
    stack: ["FlutterFlow", "Java", "SpringBoot"],
    impact: "Thousands of students applying for MBA and Engineering scholarships",
  },
  {
    name: "Sign Language Translator",
    slug: "sign-language-translator",
    description: "Developed a completely real-time system that leverages camera input to identify and translate American Sign Language (ASL) to English. Established a proprietary dataset and trained a robust model for recognizing ASL gestures.",
    stack: ["Python", "OpenCV", "TensorFlow"],
    impact: "90% success rate in real-time ASL recognition",
  },
  {
    name: "SecureDocs",
    slug: "securedocs",
    description: "Developed a web application to store and retrieve text files in a secure and encrypted manner. Established a chunking process that divides files into three parts, encrypting each part using different secure algorithms and storing them in AWS S3 buckets.",
    stack: ["Django", "AWS S3", "AES", "3DES", "IDEA"],
    impact: "Secure encrypted file storage with triple-algorithm protection",
  },
];

export default function Work() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          {/* Page Header */}
          <div className="max-w-2xl mb-12 opacity-0 animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Work
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              A selection of projects showcasing backend engineering, AI integration,
              and systems development. Each project represents real challenges solved
              with measurable impact.
            </p>
          </div>

          <div className="opacity-0 animate-fade-in-up stagger-1">
            <CodeDivider label="Projects" />
          </div>

          {/* Projects Grid */}
          <div className="grid gap-8">
            {projects.map((project, index) => (
              <div
                key={project.name}
                className={`opacity-0 animate-fade-in-up stagger-${Math.min(index + 2, 4)}`}
              >
                <ProjectCard {...project} className="hover-lift" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
