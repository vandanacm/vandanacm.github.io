import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import aromeImg from "@/assets/project-arome-loreal.png";
import musicVaeImg from "@/assets/project-music-vae.jpg";
import clinicalAiImg from "@/assets/project-clinical-ai.jpg";
import sqlbotImg from "@/assets/project-sqlbot.jpg";
import medicalChainImg from "@/assets/project-medical-chain.jpg";

import drowsinessImg from "@/assets/project-drowsiness.jpg";
import arteasyImg from "@/assets/project-arteasy.jpg";
import intruderReidImg from "@/assets/project-intruder-reid.jpg";
import resumeClassifierImg from "@/assets/project-resume-classifier.jpg";
import hospitalSchedulingImg from "@/assets/project-hospital-scheduling.jpg";
import cowmunityCareImg from "@/assets/project-cowmunitycare.jpg";
import clarifiImg from "@/assets/project-clarifi.jpg";
import maizeRunnerImg from "@/assets/project-maize-runner.svg";
import aggieBrainImg from "@/assets/project-aggiebrain.png.asset.json";

type Project = {
  title: string;
  description?: string;
  bullets?: string[];
  image: string;
  tags: string[];
  year: string;
  websiteUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
};

const projects: Project[] = [
  {
    title: "AggieBrain",
    bullets: [
      "Developed AggieBrain, a centralized digital neuropathology research platform at UC Davis connecting datasets, machine learning tools, and publications across four academic institutions.",
      "Structured and curated research resources covering 10 human brain studies, 1,000+ reported whole-slide images, and approximately 80,000 expert annotations to support computational pathology research.",
      "Analyzed user engagement through Google Analytics 4, tracking 567 active users and 508 resource page views across domestic and international audiences.",
    ],
    image: aggieBrainImg.url,
    tags: [
      "Website Development",
      "Research Data Curation",
      "Information Architecture",
      "Google Analytics 4",
      "Digital Pathology",
      "Machine Learning Research Infrastructure",
      "Scientific Communication",
      "Cross-functional Collaboration",
    ],
    year: "2026",
    websiteUrl: "https://aggiebrain.sf.ucdavis.edu/",
  },
  {
    title: "Maize Runner",
    description: "Built a satellite-based classifier (Sentinel-1/2, LightGBM) that tells silage from grain cornfields at the field level, reaching balanced accuracy of about 0.88-0.90 on held-out California counties, and added a multi-agent system on NVIDIA Nemotron (nvidia/nemotron-3.5-lightning-30b-a3b) in which per-county agents use tools over current and historic data to debate and explain each decision; placed third in the NVIDIA Nemotron Track at Hack the Harvest ($150 in Brev credits).",
    image: maizeRunnerImg,
    tags: ["Sentinel-1/2", "LightGBM", "NVIDIA Nemotron", "Multi-Agent AI", "Satellite Imagery"],
    year: "2026",
  },
  {
    title: "CowmunityCare",
    description: "Voice-first intake platform for people new to Davis who need help finding care, housing, food, or everyday support. Users can speak, sign, or type in their own language, and CowmunityCare turns the conversation into a structured record with urgency flags, appointment details, and local resources they can actually reach.",
    image: cowmunityCareImg,
    tags: ["Voice AI", "Accessibility", "Healthcare", "Community"],
    year: "2026",
    demoUrl: "https://www.youtube.com/watch?v=lDt9Liq3pP4",
    githubUrl: "https://github.com/vandanacm/HackDavis-26-CowmunityCare",
  },
  {
    title: "ClariFi",
    description: "Built ClariFi, a full-stack personal finance analytics dashboard (React, TypeScript, D3, FastAPI, MongoDB) integrating BLS spending benchmarks, HMDA mortgage data, and a calibrated XGBoost + SHAP readiness model - exposing approval-risk drivers, scenario simulation, and AI-guided insights through interactive visual analytics.",
    image: clarifiImg,
    tags: ["React", "TypeScript", "D3", "FastAPI", "MongoDB", "XGBoost", "SHAP"],
    year: "2026",
    githubUrl: "https://github.com/vandanacm/ClariFi",
  },
  {
    title: "Arome - AI Fragrance Blueprint Engine",
    description: "Engineered Arome for L'Oréal Brandstorm 2026 - a full-stack AI chatbot that translates user memories into personalized luxury fragrance blueprints using a hybrid GraphRAG + LLM pipeline built on Neo4j, Weaviate, FastAPI, and Redis. Designed brand-agnostic architecture targeting the €7.5B exception fragrance market, with inline safety guardrails ensuring no medical or therapeutic claims reach consumer-facing output.",
    image: aromeImg,
    tags: ["GraphRAG", "Neo4j", "Weaviate", "FastAPI", "Redis", "LLM"],
    year: "2026",
    githubUrl: "https://github.com/vandanacm/memoire-de-parfum"
  },
  {
    title: "Unheard Patterns",
    description: "Developed an unsupervised β-VAE system for music representation learning, compressing mel spectrograms into a structured 128-dim latent space that reveals genre clusters without any label supervision (GMM NMI = 0.28). Extended the model with contrastive auxiliary loss, disentanglement scoring, and conditional genre-guided generation as part of a 9-improvement research pipeline.",
    image: musicVaeImg,
    tags: ["β-VAE", "Deep Learning", "Mel Spectrograms", "GMM", "Python"],
    year: "2026",
    githubUrl: "https://github.com/lalithadasu/What-a-machine-learns-when-it-listens"
  },
  {
    title: "Resume Classification using DistilBERT",
    description: "End-to-end resume classification model using DistilBERT transformer, comparing performance against traditional ML models including SVM, XGBoost, and Naive Bayes for automated resume categorization",
    image: resumeClassifierImg,
    tags: ["DistilBERT", "NLP", "SVM", "XGBoost", "Python"],
    year: "2025",
    githubUrl: "https://github.com/vandanacm/resume-classifier"
  },
  {
    title: "Clinical Intelligent System",
    description: "RAG-based clinical Q&A system using OpenAI GPT-4o mini with ChromaDB vector database for semantic search, delivering factually accurate medical responses",
    image: clinicalAiImg,
    tags: ["OpenAI", "RAG", "ChromaDB", "Python"],
    year: "2025",
    githubUrl: "https://github.com/vandanacm/rag-clinical-qa-system"
  },
  {
    title: "SQLbot - NLP to SQL Converter",
    description: "Rasa-Core NLP module converting plain English to SQL queries, with rasa-action-server connecting to databases for intelligent query execution",
    image: sqlbotImg,
    tags: ["Rasa", "NLP", "SQL", "Python"],
    year: "2022"
  },
  {
    title: "Medical Chain - EHR System",
    description: "Blockchain-integrated Electronic Health Record system with UNet lung segmentation (92-95% accuracy), IPFS storage, and Ethereum smart contracts for COVID-19 management",
    image: medicalChainImg,
    tags: ["Blockchain", "Deep Learning", "IPFS", "React"],
    year: "2022",
    demoUrl: "https://vimeo.com/705705822",
  },
  {
    title: "Highway Drowsiness Detection",
    description: "Real-time CNN-based drowsiness detection deployed on Raspberry Pi with 95% accuracy, using OpenCV and 7000 eye data images for highway driver safety",
    image: drowsinessImg,
    tags: ["CNN", "OpenCV", "Raspberry Pi", "TensorFlow"],
    year: "2021"
  },
  {
    title: "Intruder ReID and Tracking",
    description: "Re-identifying persons and plotting detection locations for surveillance application using Market1501 and COCO datasets. Implemented with ResNet50 and YOLOv3 algorithms",
    image: intruderReidImg,
    tags: ["ResNet50", "YOLOv3", "Computer Vision", "Python"],
    year: "2020"
  },
];
const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <h2 className="font-sans text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
          Featured Projects
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-transparent mx-auto mb-2" />
        <p className="text-center text-foreground/70 mb-12 text-lg">
          A selection of my recent work
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="group overflow-hidden hover:shadow-hover transition-all duration-500 hover:-translate-y-2 border-border bg-gradient-card backdrop-blur-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-4 gap-2">
                  {project.websiteUrl && (
                    <Button size="sm" variant="secondary" className="shadow-lg" asChild>
                      <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Website
                      </a>
                    </Button>
                  )}
                  {project.demoUrl && (
                    <Button size="sm" variant="secondary" className="shadow-lg" asChild>
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button size="sm" variant="secondary" className="shadow-lg" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  )}
                </div>
              </div>
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="font-sans text-card-foreground group-hover:text-primary transition-colors duration-300">{project.title}</CardTitle>
                  <span className="text-xs text-muted-foreground font-medium px-2 py-1 bg-secondary/50 rounded-md">{project.year}</span>
                </div>
                {project.bullets ? (
                  <ul className="text-sm leading-relaxed text-muted-foreground list-disc pl-4 space-y-1.5">
                    {project.bullets.map((bullet, bulletIndex) => (
                      <li key={bulletIndex}>{bullet}</li>
                    ))}
                  </ul>
                ) : (
                  <CardDescription className="text-sm leading-relaxed">{project.description}</CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="px-3 py-1 text-xs font-medium bg-primary/5 text-primary border border-primary/20 rounded-full hover:bg-primary/10 transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
