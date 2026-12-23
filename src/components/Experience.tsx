import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, GraduationCap, FlaskConical, Microscope } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import logoOptum from "@/assets/logo-optum.png";
import logoUCDavis from "@/assets/logo-ucdavis-new.png";
import logoUCDavisHealth from "@/assets/logo-uc-davis-health.png.asset.json";
import logoVIT from "@/assets/logo-vit.png";
import logoAmbher from "@/assets/ambher-logo.png";
import logoSkykrafts from "@/assets/skykrafts-logo.png";
import logo50Hands from "@/assets/50hands-logo.png";
import logoSparks from "@/assets/sparks-foundation-logo.png";
import logoBariflo from "@/assets/bariflo-logo.png";
import logoAseec from "@/assets/logo-aseec.png";
import logoHpe from "@/assets/logo-hpe.png";

const experiences = [
  {
    type: "work",
    company: "Hewlett Packard Enterprise",
    location: "Sunnyvale, California",
    role: "Data Science Intern",
    period: "June 2026 - September 2026",
    logo: logoHpe,
    achievements: [
      "Built STRIDE, an autonomous agent on Junos MCP to discover L2/L3 topology, generate randomized, functionally aware scenarios, and execute conflict-aware parallel triggers with deterministic replay, ensuring reproducible issue detection, cutting test runtime by 90% (hours to minutes), and generating instant blast-radius impact reports.",
      "Executed conflict-aware parallel triggers across distributed network nodes with deterministic replay for trigger validation, ensuring reproducible issue detection and cutting test cycle time from hours to minutes.",
      "Engineered adaptive campaign orchestration with PostgreSQL-backed episodic memory, automated cross-run comparison, and LLM post-run analysis to enable self-improving long-duration testing, driving customer focused development.",
    ],
  },
  {
    type: "work",
    company: "Optum, UnitedHealth Group",
    location: "Hyderabad, India",
    role: "Full Stack Engineer",
    period: "September 2024 - September 2025",
    logo: logoOptum,
    achievements: [
      "Built and deployed a clinical question-answering assistant using a RAG architecture (OpenAI GPT-4o mini, ChromaDB, OpenAI textembedding-3-small), implementing backend retrieval workflows integrated with LLM prompts to deliver accurate, context-aware medical query responses",
      "Developed and maintained modern, scalable web interfaces (React, Next.js) for member portals serving 50M+ users across four business lines. Optimized member coverage and benefits journeys to enhance user engagement, informed decision-making, and accessibility",
      "Redesigned legacy SOAP API architecture at the protocol and data modeling level by implementing modern GraphQL endpoints. Refactored request/response handling, optimized payload serialization, and reduced network overhead, resulting in a 30% improvement in API performance. Enhanced data access efficiency by enabling precise, client-driven queries and improved scalability through modular resolver design and effective resource management for core applications",
      "Developed GraphQL APIs for the UHC Store e-commerce platform and architected API Gateway solutions. Designed Docker images and deployed on-premises instances for Kubernetes-based application deployment",
      "Automated deployment pipelines and led seamless migration from on-premises to AWS (EKS, ASM, S3, CloudFront), ensuring robust, high-availability releases and improved scalability",
    ],
  },
  {
    type: "work",
    company: "Optum, UnitedHealth Group",
    location: "Hyderabad, India",
    role: "Software Engineer",
    period: "June 2022 - September 2024",
    logo: logoOptum,
    achievements: [
      "Delivered secure REST APIs in Java and Springboot with HIPAA compliance, boosting API performance by cutting database call latency by 20% for clinical workflows",
      "Integrated CareMemo with EMR systems via bi-directional APIs, automating onboarding, After Visit Summary and message notifications, while streamlining clinician workflows and scaling platform expansion across multiple Senior Community Care markets",
      "Architected DevOps Infrastructure for new applications, implementing automated CI/CD pipelines that reduced build cycles by 60% across 35 projects and QA process turnaround time by 70%, while improving code quality coverage to 90%. Enabled zero downtime and high availability, managed API gateway, created unified dashboards to monitor performance, achieved 100% vulnerability resolution, and saved 30% on cloud operations costs",
      "Qualified as a top 10 finalist in Home & Community Hackathon 2024",
      "8x Diamond Bravo Recognition for Performance, Innovation, Collaboration and Compassion",
      "Championed team collaboration, mentoring, and technical debt reviews to support ongoing process and product improvement",
    ],
  },
];

const researchExperience = [
  {
    company: "University of California Davis - UC Davis Health",
    location: "Sacramento, California",
    role: "Graduate Student Researcher",
    period: "October 2026 - March 2027",
    logo: logoUCDavisHealth.url,
    achievements: [
      "Built AggieBrain, an agentic platform that segments gray/white matter and detects amyloid plaques and tau tangles on neuropathology whole-slide images from one chat request, reporting lesion counts per tissue region. A Qwen 3.5 9B agent calls tools through a deny-first policy gate, repairs plans the validator rejects, and a second-model critic can block bad plans (FastAPI, PostgreSQL, React).",
      "Cut per-slide segmentation time 8x (4,557 s to 568 s) by reading a validated lower-resolution pyramid level instead of full resolution. Served the LLM to concurrent users at 2.7x single-slot throughput and cut time to first token in long chats from 7 s to 0.2 s with KV-cache-aware prompt ordering.",
    ],
  },
  {
    company: "Accelerated, Secure, and Energy-Efficient Computing Lab (ASEEC)",
    location: "University of California, Davis, California",
    role: "Graduate Student Researcher",
    period: "",
    logo: logoAseec,
    url: "https://www.ece.ucdavis.edu/~hhomayou/goal/",
    achievements: [
      "Built AEGIS, an agentic GraphRAG framework for hardware vulnerability detection across 9 OpenTitan IPs, achieving 0.88 single-run detection probability via a dual-layer knowledge graph and Synopsys VCS pipeline; demonstrated RAG outperforms frontier long-context models at 135x lower cost across 13 confirmed vulnerabilities",
    ],
  },
  {
    company: "Vellore Institute of Technology",
    location: "Vellore, India",
    role: "Undergraduate Research Assistant",
    period: "",
    logo: logoVIT,
    achievements: [
      "Collaborated under the guidance of Professor R. Sujatha in the areas of Blockchain, Internet of Things, Deep Learning, Image Processing, and Healthcare Systems",
    ],
  },
];

const internships = [
  {
    company: "Ambher",
    location: "Bengaluru, Karnataka, India",
    role: "Project Intern",
    period: "May 2021 - May 2022",
    logo: logoAmbher,
    achievements: [
      "Engaged with fashion-industry clients to identify pain points, documented key industry gaps, and translated insights into product requirements for the e-commerce website and logistics platform",
      "Collaborated with design and development teams to refine UI/UX and workflows, contributed hands-on development work, and helped onboard the new development team for the online platform",
    ],
  },
  {
    company: "50Hands Organization",
    location: "Canada",
    role: "Technology Intern",
    period: "May 2020 - December 2020",
    logo: logo50Hands,
    achievements: [
      "Information for Good | Innovation for Good | Humans for Good - 50 Hands intend to use open datasets for HOPE and HELP. A data-driven model to provide actionable insights addressing individual and community needs to overcome the situation",
    ],
  },
  {
    company: "The Sparks Foundation",
    location: "Singapore",
    role: "Data Science Intern",
    period: "September 2020 - November 2020",
    logo: logoSparks,
    achievements: [
      "Built and fine-tuned machine learning models using Python, working closely with teammates to boost their performance. Gathered big datasets for business needs, performed data analysis, and created visualization dashboards to showcase the results",
    ],
  },
  {
    company: "Skykrafts Aerospace",
    location: "Hubli, Karnataka, India",
    role: "Research Intern",
    period: "November 2020 - December 2020",
    logo: logoSkykrafts,
    achievements: [
      "Worked on different Interfacing Techniques with NI myRio on LabVIEW and Raspberry Pi",
    ],
  },
  {
    company: "Bariflo Labs",
    location: "Vellore, Tamil Nadu, India",
    role: "Technical Intern",
    period: "July 2019 - December 2019",
    logo: logoBariflo,
    achievements: [
      "Implemented the knowledge of microcontrollers and IoT for measurement, testing, and development of a sensor module for the Control System of Aeration Bot",
    ],
  },
];

const education = [
  {
    school: "University of California, Davis",
    schoolUrl: "https://www.ucdavis.edu/",
    location: "Davis, California",
    degree: "Master of Science, Electrical and Computer Engineering (ML Track)",
    period: "2025 - 2026",
    gpa: "3.93/4.0",
    logo: logoUCDavis,
    coursework: ["Practical AI", "Sensorimotor Learning", "Unsupervised Learning", "Big Data & High Performance for Advanced Statistical Computing", "Modelling & Optimization in Computer Engineering", "Neurally Inspired Algorithms & Architectures", "Introduction to Neuroengineering", "Visual Analytics", "Applied Research in ML/AI"],
    activities: [
      { name: "Club of Female Electrical Engineers" },
      { name: "IEEE" },
      { name: "Graduate Student Association" },
      { name: "RUbiNet Lab", url: "https://www.ece.ucdavis.edu/~chuah/rubinet/index.html" },
      { name: "ASEEC Lab" },
    ],
  },
  {
    school: "Vellore Institute of Technology",
    schoolUrl: "https://vit.ac.in/",
    location: "Vellore, India",
    degree: "Bachelor of Technology, Electronics & Communication Engineering",
    period: "2018 - 2022",
    gpa: "8.85/10.0",
    logo: logoVIT,
    activities: [
      { name: "Undergraduate Researcher" },
      { name: "Chairperson of Ayuda NGO", url: "https://ayudango-2021.netlify.app/" },
      { name: "Technical Team Member of IEEE-MTTS" },
      { name: "IoThinc" },
      { name: "Founding Member & Head of Public Relations, Digit Squad-VIT" },
      { name: "Documentation Head of Curtiss R/C, SAE-VIT" },
      { name: "Chairperson of KLA" },
      { name: "Stalls Coordinator - Ayuda, Riviera 2020" },
      { name: "Sales Team, Riviera 2020" },
    ],
  },
];

const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const relativeScroll = window.scrollY - sectionRef.current.offsetTop + window.innerHeight;
        setParallaxY(relativeScroll * 0.06);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="py-20 bg-background relative overflow-hidden">
      {/* Parallax decorative elements */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${parallaxY}px)` }}
      >
        <div className="absolute top-20 -right-32 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -left-32 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="font-sans text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
          Experience & Education
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-transparent mx-auto mb-12" />

        <div className="space-y-12 max-w-5xl mx-auto">
          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Briefcase className="w-6 h-6 text-primary" />
              <h3 className="font-sans text-2xl font-bold text-foreground">Work Experience</h3>
            </div>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <Card 
                  key={index}
                  className="group hover:shadow-hover transition-all duration-500 hover:-translate-y-2 border-border bg-gradient-card backdrop-blur-sm hover:border-primary/20"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-28 h-28 bg-background rounded-xl p-3 flex items-center justify-center border border-border shadow-sm">
                        <img src={exp.logo} alt={exp.company} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-2">
                          <div>
                            <CardTitle className="font-sans text-card-foreground group-hover:text-primary transition-colors duration-300">{exp.role}</CardTitle>
                            <CardDescription className="text-base font-medium mt-1">{exp.company}</CardDescription>
                          </div>
                          <Badge variant="secondary" className="w-fit bg-primary/10 text-primary border-primary/20">{exp.period}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{exp.location}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex gap-2 text-muted-foreground">
                          <span className="text-primary mt-1.5">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Research Experience */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Microscope className="w-6 h-6 text-primary" />
              <h3 className="font-sans text-2xl font-bold text-foreground">Research Experience</h3>
            </div>
            <div className="space-y-6">
              {researchExperience.map((res, index) => (
                <Card 
                  key={index}
                  className="group hover:shadow-hover transition-all duration-500 hover:-translate-y-2 border-border bg-gradient-card backdrop-blur-sm hover:border-primary/20"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      {res.logo && (
                        <div className="flex-shrink-0 w-28 h-28 bg-background rounded-xl p-3 flex items-center justify-center border border-border shadow-sm">
                          <img src={res.logo} alt={res.company} className="w-full h-full object-contain" />
                        </div>
                      )}
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-2">
                          <div>
                            <CardTitle className="font-sans text-card-foreground group-hover:text-primary transition-colors duration-300">{res.role}</CardTitle>
                            <CardDescription className="text-base font-medium mt-1">
                              {res.url ? (
                                <a href={res.url} target="_blank" rel="noopener noreferrer" className="no-underline hover:text-primary transition-colors">
                                  {res.company}
                                </a>
                              ) : res.company}
                            </CardDescription>
                          </div>
                          {res.period && <Badge variant="secondary" className="w-fit bg-primary/10 text-primary border-primary/20">{res.period}</Badge>}
                        </div>
                        <p className="text-sm text-muted-foreground">{res.location}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {res.achievements.map((achievement, i) => (
                        <li key={i} className="flex gap-2 text-muted-foreground">
                          <span className="text-primary mt-1.5">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>


          <div>
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h3 className="font-sans text-2xl font-bold text-foreground">Education</h3>
            </div>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card 
                  key={index}
                  className="group hover:shadow-hover transition-all duration-500 hover:-translate-y-2 border-border bg-gradient-card backdrop-blur-sm hover:border-primary/20"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-28 h-28 bg-background rounded-xl p-3 flex items-center justify-center border border-border shadow-sm">
                        <img src={edu.logo} alt={edu.school} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-2">
                          <div>
                            <CardTitle className="font-sans text-card-foreground group-hover:text-primary transition-colors duration-300">
                              {edu.schoolUrl ? (
                                <a href={edu.schoolUrl} target="_blank" rel="noopener noreferrer" className="no-underline hover:text-primary">{edu.school}</a>
                              ) : edu.school}
                            </CardTitle>
                            <CardDescription className="text-base font-medium mt-1">
                              {edu.degree}
                              {edu.gpa && <span className="ml-2 text-primary font-semibold">| GPA: {edu.gpa}</span>}
                            </CardDescription>
                          </div>
                          <Badge variant="secondary" className="w-fit bg-primary/10 text-primary border-primary/20">{edu.period}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{edu.location}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {edu.coursework && (
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-foreground mb-2">Selected Coursework:</h4>
                        <ul className="space-y-1">
                          {edu.coursework.map((course, i) => (
                            <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                              <span className="text-primary">•</span>
                              <span>{course}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {edu.activities && (
                      <div className="flex flex-wrap gap-2">
                        {edu.activities.map((activity, i) => (
                          activity.url ? (
                            <a
                              key={i}
                              href={activity.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1 text-xs bg-primary/5 text-primary border border-primary/20 rounded-full hover:bg-primary/10 transition-colors duration-300 no-underline"
                            >
                              {activity.name}
                            </a>
                          ) : (
                            <span 
                              key={i}
                              className="px-3 py-1 text-xs bg-primary/5 text-primary border border-primary/20 rounded-full hover:bg-primary/10 transition-colors duration-300"
                            >
                              {activity.name}
                            </span>
                          )
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
