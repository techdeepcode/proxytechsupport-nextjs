import Link from 'next/link';
import SocialIcons from '@/components/SocialIcons';
import BusinessDisclaimer from '@/components/BusinessDisclaimer';
import { jobSupportLinks } from '@/data/navigation';

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms of Service', href: '/terms-of-service/' },
  { label: 'Refund & Cancellation Policy', href: '/refund-cancellation-policy/' },
  { label: 'Disclaimer', href: '/disclaimer/' },
  { label: 'Service Delivery Policy', href: '/service-delivery-policy/' },
  { label: 'About', href: '/about/' },
];

const locationLinks = [
  { label: 'Job Support USA', href: '/job-support-usa/' },
  { label: 'Job Support Canada', href: '/job-support-canada/' },
  { label: 'Job Support UK', href: '/job-support-uk/' },
  { label: 'Job Support Europe', href: '/job-support-europe/' },
  { label: 'Job Support Australia', href: '/job-support-australia/' },
  { label: 'Job Support Germany', href: '/job-support-germany/' },
  { label: 'Job Support Ireland', href: '/job-support-ireland/' },
  { label: 'Job Support Singapore', href: '/job-support-singapore/' },
  { label: 'Job Support New Zealand', href: '/job-support-newzealand/' },
  { label: 'Job Support Netherlands', href: '/job-support-netherlands/' },
  { label: 'Job Support Sweden', href: '/job-support-sweden/' },
  { label: 'Job Support Switzerland', href: '/job-support-switzerland/' },
  { label: 'Job Support Spain', href: '/job-support-spain/' },
  { label: 'Job Support Hong Kong', href: '/job-support-hong-kong/' },
  { label: 'All Locations', href: '/locations/' },
];

const serviceLinks = [
  { label: 'USA Legacy Since 2008', href: '/usa-it-job-support-legacy/' },
  { label: 'USA Career Crisis Support', href: '/usa-it-career-crisis-support/' },
  { label: 'USA AI Era Job Support', href: '/usa-ai-era-job-support/' },
  { label: 'USA Remote Work Support', href: '/usa-remote-work-it-support/' },
  { label: 'Production Issue Support', href: '/production-issue-support/' },
  { label: 'Struggling in Your IT Job?', href: '/struggling-in-job-developer-help/' },
  { label: 'Interview Support Global', href: '/interview-support-global/' },
  { label: 'Failed Interview Help', href: '/failed-interview-help/' },
  { label: 'Proxy Interview Support', href: '/proxy-interview-support/' },
  { label: 'Proxy Job Support', href: '/proxy-job-support/' },
];

const proxyInterviewLinks = [
  { label: 'AI/ML Proxy Interview', href: '/ai-ml-proxy-interview-support/' },
  { label: 'MLOps Proxy Interview', href: '/mlops-proxy-interview-support/' },
  { label: 'Java Proxy Interview', href: '/java-proxy-interview-support/' },
  { label: 'DevOps Proxy Interview', href: '/devops-proxy-interview-support/' },
  { label: 'SRE Proxy Interview', href: '/sre-proxy-interview-support/' },
  { label: 'Proxy Interview Support', href: '/proxy-interview-support/' },
  { label: 'Proxy Interview USA', href: '/proxy-interview-usa/' },
  { label: 'Proxy Interview Canada', href: '/proxy-interview-canada/' },
  { label: 'Proxy Interview UK', href: '/proxy-interview-uk/' },
  { label: 'Proxy Interview Europe', href: '/proxy-interview-europe/' },
  { label: 'Proxy Interview Germany', href: '/proxy-interview-germany/' },
  { label: 'Proxy Interview Ireland', href: '/interview-proxy-support-ireland/' },
  { label: 'Proxy Interview Australia', href: '/proxy-interview-australia/' },
  { label: 'Proxy Interview Singapore', href: '/proxy-interview-singapore/' },
  { label: 'Proxy Interview Netherlands', href: '/proxy-interview-netherlands/' },
  { label: 'Proxy Interview Sweden', href: '/proxy-interview-sweden/' },
  { label: 'Proxy Interview Switzerland', href: '/proxy-interview-switzerland/' },
  { label: 'Proxy Interview Spain', href: '/proxy-interview-spain/' },
  { label: 'Proxy Interview Hong Kong', href: '/proxy-interview-hong-kong/' },
  { label: 'Proxy Interview New Zealand', href: '/proxy-interview-new-zealand/' },
  { label: 'Workday Proxy Interview', href: '/workday-proxy-interview-support/' },
  { label: 'Workday HRIS Proxy Interview', href: '/workday-hris-proxy-interview-support/' },
  { label: 'Workday Proxy Interview USA', href: '/workday-proxy-interview-usa/' },
  { label: 'Workday Proxy Interview Canada', href: '/workday-proxy-interview-canada/' },
  { label: 'Workday Proxy Interview UK', href: '/workday-proxy-interview-uk/' },
  { label: 'UiPath Proxy Interview', href: '/uipath-proxy-interview-support/' },
  { label: 'UiPath Proxy Interview USA', href: '/uipath-proxy-interview-usa/' },
  { label: 'UiPath Proxy Interview Canada', href: '/uipath-proxy-interview-canada/' },
  { label: 'UiPath Proxy Interview UK', href: '/uipath-proxy-interview-uk/' },
  { label: 'UiPath Proxy Interview Europe', href: '/uipath-proxy-interview-europe/' },
  { label: 'RPA Proxy Interview', href: '/rpa-proxy-interview-support/' },
];

const dotnetClusterLinks = [
  { label: 'Modern .NET Azure AI Hub', href: '/modern-dotnet-azure-ai-job-support/' },
  { label: 'C# Job Support', href: '/csharp-job-support/' },
  { label: 'ASP.NET Core Job Support', href: '/aspnet-core-job-support/' },
  { label: '.NET Azure Job Support', href: '/dotnet-azure-job-support/' },
  { label: 'Semantic Kernel Job Support', href: '/semantic-kernel-job-support/' },
  { label: 'RAG .NET Job Support', href: '/rag-dotnet-job-support/' },
  { label: '.NET Aspire Job Support', href: '/dotnet-aspire-job-support/' },
  { label: 'CQRS MediatR .NET', href: '/dotnet-cqrs-mediatr-job-support/' },
  { label: 'EF Core Migrations', href: '/ef-core-migrations-job-support/' },
  { label: '.NET Framework Migration', href: '/dotnet-framework-migration-job-support/' },
  { label: '.NET Job Support UK', href: '/uk-dotnet-job-support/' },
  { label: '.NET Job Support Canada', href: '/canada-dotnet-job-support/' },
  { label: '.NET Job Support Australia', href: '/australia-dotnet-job-support/' },
  { label: '.NET Cloud-Native Interview', href: '/dotnet-cloud-native-interview-proxy-support/' },
  { label: '.NET Azure Proxy Interview', href: '/dotnet-azure-interview-proxy-support/' },
  { label: '.NET AI Proxy Interview', href: '/dotnet-ai-interview-proxy-support/' },
  { label: '.NET Architecture Interview', href: '/dotnet-architecture-interview-proxy-support/' },
];

const aiMlClusterLinks = [
  { label: 'Global AI/ML Job Support', href: '/global-ai-ml-job-support/' },
  { label: 'AI/ML Production Support', href: '/ai-ml-production-support/' },
  { label: 'AI/ML Onboarding Support', href: '/ai-ml-project-onboarding-support/' },
  { label: 'AI/ML Profile Positioning', href: '/ai-ml-profile-positioning-support/' },
  { label: 'AI/ML Job Support USA', href: '/usa-ai-ml-job-support/' },
  { label: 'AI/ML Job Support UK', href: '/uk-ai-ml-job-support/' },
  { label: 'AI/ML Job Support Canada', href: '/canada-ai-ml-job-support/' },
  { label: 'AI/ML Job Support Europe', href: '/europe-ai-ml-job-support/' },
  { label: 'AI/ML Job Support Australia', href: '/australia-ai-ml-job-support/' },
  { label: 'AI/ML Job Support Singapore', href: '/singapore-ai-ml-job-support/' },
  { label: 'LLM Job Support', href: '/llm-job-support/' },
  { label: 'Generative AI Job Support', href: '/generative-ai-job-support/' },
  { label: 'RAG Job Support', href: '/rag-job-support/' },
  { label: 'Agentic AI Job Support', href: '/agentic-ai-job-support/' },
  { label: 'MLOps Job Support', href: '/mlops-job-support/' },
  { label: 'Python AI/ML Job Support', href: '/python-ai-ml-job-support/' },
  { label: 'AI Engineer Job Support', href: '/ai-engineer-job-support/' },
  { label: 'ML Engineer Job Support', href: '/machine-learning-engineer-job-support/' },
  { label: 'GenAI Engineer Job Support', href: '/genai-engineer-job-support/' },
  { label: 'MLOps Engineer Job Support', href: '/mlops-engineer-job-support/' },
  { label: 'Data Scientist Job Support', href: '/data-scientist-job-support/' },
  { label: 'AI/ML Interview Proxy USA', href: '/ai-ml-interview-proxy-support-usa/' },
  { label: 'GenAI Interview Proxy', href: '/genai-interview-proxy-support/' },
  { label: 'AI/ML Candidate Marketing', href: '/ai-ml-candidate-marketing/' },
  { label: 'Get AI/ML Interview Scheduled', href: '/get-ai-ml-interview-scheduled/' },
  { label: 'Enterprise AI/ML Job Support', href: '/enterprise-ai-ml-job-support/' },
  { label: 'What Is AI/ML Job Support', href: '/what-is-ai-ml-job-support/' },
  { label: 'AI/ML Interview Preparation Guide', href: '/ai-ml-interview-preparation-guide/' },
];

const huggingFaceClusterLinks = [
  { label: 'Hugging Face Job Support Hub', href: '/hugging-face-proxy-job-support/' },
  { label: 'Hugging Face Proxy Interview', href: '/hugging-face-proxy-interview-support/' },
  { label: 'Hugging Face Engineer Job Support', href: '/hugging-face-engineer-job-support/' },
  { label: 'Hugging Face Production Support', href: '/hugging-face-production-support/' },
  { label: 'Hugging Face Hub & hf CLI', href: '/huggingface-hub-job-support/' },
  { label: 'Transformers Training', href: '/huggingface-transformers-training-job-support/' },
  { label: 'Transformers Inference', href: '/huggingface-transformers-inference-job-support/' },
  { label: 'PEFT / LoRA Fine-Tuning', href: '/peft-fine-tuning-job-support/' },
  { label: 'QLoRA Fine-Tuning', href: '/qlora-fine-tuning-job-support/' },
  { label: 'TRL Post-Training', href: '/trl-job-support/' },
  { label: 'SFT Fine-Tuning', href: '/huggingface-sft-job-support/' },
  { label: 'DPO Alignment', href: '/huggingface-dpo-job-support/' },
  { label: 'GRPO Training', href: '/huggingface-grpo-job-support/' },
  { label: 'Accelerate Distributed Training', href: '/accelerate-distributed-training-job-support/' },
  { label: 'Inference Endpoints', href: '/huggingface-inference-endpoints-job-support/' },
  { label: 'Inference Providers', href: '/huggingface-inference-providers-job-support/' },
  { label: 'LLM Serving (vLLM / TGI)', href: '/huggingface-llm-serving-job-support/' },
  { label: 'vLLM Inference', href: '/vllm-inference-job-support/' },
  { label: 'TGI Serving', href: '/tgi-job-support/' },
  { label: 'smolagents', href: '/smolagents-job-support/' },
  { label: 'Code Agents', href: '/huggingface-code-agents-job-support/' },
  { label: 'MCP Agents', href: '/huggingface-mcp-agents-job-support/' },
  { label: 'Agentic RAG', href: '/huggingface-agentic-rag-job-support/' },
  { label: 'Sentence Transformers & Semantic Search', href: '/huggingface-semantic-search-job-support/' },
  { label: 'Reranking', href: '/huggingface-reranking-job-support/' },
  { label: 'Embeddings', href: '/huggingface-embeddings-job-support/' },
  { label: 'Diffusers', href: '/diffusers-job-support/' },
  { label: 'Text-to-Image', href: '/huggingface-text-to-image-job-support/' },
  { label: 'Gradio', href: '/gradio-job-support/' },
  { label: 'Spaces', href: '/huggingface-spaces-job-support/' },
  { label: 'Quantization', href: '/huggingface-quantization-job-support/' },
  { label: 'GPU Optimization', href: '/huggingface-gpu-optimization-job-support/' },
  { label: 'Hugging Face Job Support USA', href: '/hugging-face-proxy-job-support-usa/' },
  { label: 'Hugging Face Job Support UK', href: '/hugging-face-proxy-job-support-uk/' },
  { label: 'Hugging Face Job Support Canada', href: '/hugging-face-proxy-job-support-canada/' },
];

const primaveraClusterLinks = [
  { label: 'Primavera P6 & Project Controls Hub', href: '/project-controls-proxy-support/' },
  { label: 'Primavera P6 Proxy Support', href: '/primavera-p6-proxy-support/' },
  { label: 'Primavera P6 Proxy Job Support', href: '/primavera-p6-proxy-job-support/' },
  { label: 'Planning Engineer Proxy Support', href: '/planning-engineer-proxy-support/' },
  { label: 'Project Scheduler Proxy Support', href: '/project-scheduler-proxy-support/' },
  { label: 'Construction Scheduling', href: '/construction-scheduling-proxy-support/' },
  { label: 'Planning & Controls Software', href: '/project-controls-software-job-support/' },
  { label: 'Planning & Controls Roles', href: '/project-controls-roles-job-support/' },
  { label: 'Primavera P6 Professional', href: '/primavera-p6-professional-job-support/' },
  { label: 'Oracle Primavera Cloud', href: '/oracle-primavera-cloud-proxy-job-support/' },
  { label: 'Deltek Acumen Fuse', href: '/deltek-acumen-fuse-job-support/' },
  { label: 'Power BI Project Controls', href: '/power-bi-project-controls-job-support/' },
  { label: 'Technical Knowledge Base', href: '/primavera-p6-technical-knowledge-base/' },
  { label: 'EVM Explained', href: '/earned-value-management-evm-guide/' },
  { label: 'DCMA 14-Point Assessment', href: '/dcma-14-point-assessment-guide/' },
  { label: 'Critical Path Method (CPM)', href: '/critical-path-method-primavera-p6-guide/' },
  { label: 'Schedule Recovery Support', href: '/primavera-p6-schedule-recovery-support/' },
  { label: 'Schedule Risk Analysis', href: '/schedule-risk-analysis-proxy-support/' },
  { label: 'Forensic Delay Analysis', href: '/forensic-delay-analysis-support/' },
  { label: 'AI-Powered Project Controls', href: '/ai-project-controls-job-support/' },
  { label: 'Primavera P6 Interview Support', href: '/primavera-p6-interview-proxy-support/' },
  { label: 'Planning Engineer Interview', href: '/planning-engineer-interview-proxy-support/' },
  { label: 'Interview Support USA', href: '/primavera-p6-interview-proxy-support-usa/' },
  { label: 'Interview Support UK', href: '/primavera-p6-interview-proxy-support-uk/' },
  { label: 'Interview Support Canada', href: '/primavera-p6-interview-proxy-support-canada/' },
  { label: 'Data Centre Scheduling Interview', href: '/data-center-scheduling-interview-proxy-support/' },
  { label: 'EPC Project Controls Interview', href: '/epc-project-controls-interview-proxy-support/' },
  { label: 'CPM Interview Questions', href: '/critical-path-method-interview-questions/' },
  { label: 'EVM Interview Questions', href: '/earned-value-management-interview-questions/' },
  { label: 'Primavera P6 & Controls Training', href: '/primavera-p6-training-job-support/' },
  { label: 'Profile Engineering', href: '/project-controls-profile-engineering/' },
  { label: 'Candidate Marketing', href: '/project-controls-candidate-marketing/' },
  { label: 'Get Interviews Scheduled', href: '/project-controls-get-interview-scheduled/' },
  { label: 'Data Centre Scheduling', href: '/data-center-scheduling-job-support/' },
  { label: 'EPC Project Scheduling', href: '/epc-project-scheduling-job-support/' },
  { label: 'Primavera P6 Support USA', href: '/usa-primavera-p6-proxy-job-support/' },
  { label: 'Primavera P6 Support UK', href: '/uk-primavera-p6-proxy-job-support/' },
  { label: 'Planning Support Saudi Arabia', href: '/saudi-arabia-primavera-p6-proxy-job-support/' },
  { label: 'Planning Support UAE', href: '/uae-primavera-p6-proxy-job-support/' },
];

const researchClusterLinks = [
  { label: 'Research Archive', href: '/research/' },
  { label: 'Autonomous AI Agent Security', href: '/autonomous-ai-agent-security/' },
  { label: 'GTG-1002 Incident Analysis', href: '/ai-orchestrated-cyber-espionage-gtg-1002/' },
  { label: 'AI Agent Prompt Injection', href: '/ai-agent-prompt-injection-security/' },
  { label: 'AI Coding Agent Security', href: '/ai-coding-agent-security/' },
  { label: 'MCP Server Security', href: '/mcp-server-security/' },
  { label: 'AI Agent Sandbox Escape', href: '/ai-agent-sandbox-escape-security/' },
  { label: 'AI Agent Containment Architecture', href: '/ai-agent-containment-architecture/' },
  { label: 'AI Agent Identity & Access', href: '/ai-agent-identity-and-access-control/' },
  { label: 'AI Agent Tool Permissions', href: '/ai-agent-tool-permissions-least-privilege/' },
  { label: 'AI Agent Network Egress Control', href: '/ai-agent-network-egress-control/' },
  { label: 'AI Agent Exploitation Benchmarks', href: '/ai-agent-autonomous-exploitation-benchmarks/' },
];

const candidateMarketingLinks = [
  { label: 'Job Application & Candidate Marketing', href: '/job-application-candidate-marketing/' },
  { label: 'Candidate Marketing USA', href: '/job-application-candidate-marketing-usa/' },
  { label: 'Candidate Marketing Canada', href: '/job-application-candidate-marketing-canada/' },
  { label: 'Candidate Marketing UK', href: '/job-application-candidate-marketing-uk/' },
  { label: 'Candidate Marketing Ireland', href: '/job-application-candidate-marketing-ireland/' },
  { label: 'Candidate Marketing Germany', href: '/job-application-candidate-marketing-germany/' },
  { label: 'Candidate Marketing Australia', href: '/job-application-candidate-marketing-australia/' },
  { label: 'Candidate Marketing Europe', href: '/job-application-candidate-marketing-europe/' },
  { label: 'Candidate Marketing Singapore', href: '/job-application-candidate-marketing-singapore/' },
  { label: 'Candidate Marketing UAE', href: '/job-application-candidate-marketing-uae/' },
  { label: 'Candidate Marketing New York', href: '/job-application-candidate-marketing-new-york/' },
  { label: 'Candidate Marketing Dallas', href: '/job-application-candidate-marketing-dallas/' },
  { label: 'Candidate Marketing London', href: '/job-application-candidate-marketing-london/' },
  { label: 'Candidate Marketing Toronto', href: '/job-application-candidate-marketing-toronto/' },
  { label: 'Candidate Marketing Dubai', href: '/job-application-candidate-marketing-dubai/' },
  { label: 'Candidate Marketing Berlin', href: '/job-application-candidate-marketing-berlin/' },
  { label: 'Candidate Marketing Sydney', href: '/job-application-candidate-marketing-sydney/' },
  { label: 'Candidate Marketing Dublin', href: '/job-application-candidate-marketing-dublin/' },
];

const resourceLinks = [
  { label: 'Blog', href: '/blog/' },
  { label: 'Knowledge Base', href: '/knowledge-base/' },
  { label: 'Research', href: '/research/' },
  { label: 'Interview Questions', href: '/interview-questions/' },
  { label: 'Technologies', href: '/#tech' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/#contact' },
  { label: 'USA IT Support Legacy', href: '/usa-it-job-support-legacy/' },
  { label: 'Our Legacy', href: '/our-legacy/' },
];

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4
      style={{
        color: 'var(--pts-footer-accent)',
        fontWeight: 700,
        marginBottom: '0.85rem',
        fontSize: '0.875rem',
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
      }}
    >
      {children}
    </h4>
  );
}

function FooterLinks({ links }: { links: Array<{ label: string; href: string }> }) {
  return (
    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.42rem' }}>
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className="footer-link">
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: 'var(--pts-footer-bg)',
        color: 'var(--pts-footer-muted)',
        paddingTop: '3rem',
        paddingBottom: '1.5rem',
        borderTop: '1px solid var(--pts-footer-border)',
      }}
    >
      <style>{`
        .footer-link {
          font-size: 0.875rem;
          color: var(--pts-footer-muted);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          line-height: 1.5;
          transition: color 0.15s;
        }
        .footer-link:hover {
          color: var(--pts-footer-accent);
        }
        .footer-main-grid {
          display: grid;
          width: 100%;
          gap: 2rem;
          grid-template-columns: 1fr;
          align-items: start;
        }
        .footer-seo-grid {
          display: grid;
          width: 100%;
          gap: 2rem;
          grid-template-columns: 1fr 1fr;
          align-items: start;
        }
        @media (min-width: 768px) {
          .footer-main-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .footer-seo-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media (min-width: 1100px) {
          .footer-seo-grid {
            grid-template-columns: repeat(5, minmax(0, 1fr));
          }
        }
      `}</style>

      <div
        style={{
          width: '100%',
          maxWidth: 'var(--pts-content-max)',
          margin: '0 auto',
          padding: '0 1rem',
        }}
      >
        {/* ── Top: About + Contact ───────────────────────────────────── */}
        <div className="footer-main-grid" style={{ marginBottom: '2.5rem' }}>
          <div style={{ gridColumn: 'span 2' }} className="footer-about-col">
            <h3 style={{ color: 'var(--pts-footer-accent)', fontWeight: 800, marginBottom: '0.75rem', fontSize: '1rem' }}>
              ProxyTechSupport
            </h3>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.75, maxWidth: '480px' }}>
              Real-time IT job support, proxy interview support, technical interview assistance, and profile engineering
              for developers and IT professionals across USA, Canada, UK, Europe, Australia, Germany, Singapore, and
              New Zealand. We support professionals with proxy interviews, production issues, debugging, client
              meetings, system design, cloud, DevOps, AI/ML, full-stack development, and real-time interview
              preparation across all major time zones. Trusted by IT professionals since 2008.
            </p>
            <p style={{ fontSize: '0.78rem', lineHeight: 1.65, maxWidth: '480px', color: 'rgba(255, 255, 255, 0.5)', marginTop: '0.75rem' }}>
              ProxyTechSupport provides paid technical mentoring, interview preparation and IT support. We do not
              substitute candidates, sit interviews on anyone&apos;s behalf, or guarantee jobs, interviews, recruiter
              responses or salary outcomes.
            </p>
            <div style={{ display: 'flex', gap: '1.25rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <a href="tel:+919660614469" className="footer-link" style={{ fontWeight: 600 }}>
                <svg width={15} height={15} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                +91 96606 14469
              </a>
              <a href="mailto:support@proxytechsupport.com" className="footer-link">
                <svg width={15} height={15} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                support@proxytechsupport.com
              </a>
            </div>
            <SocialIcons style={{ color: 'var(--pts-footer-muted)', marginTop: '0.85rem' }} />
          </div>

          <div>
            <FooterHeading>Quick Links</FooterHeading>
            <FooterLinks links={resourceLinks} />
          </div>
        </div>

        <hr style={{ border: 0, borderTop: '1px solid var(--pts-footer-border)', margin: '0 0 2rem' }} />

        {/* ── SEO link grid: 4 columns ────────────────────────────────── */}
        <div className="footer-seo-grid" style={{ marginBottom: '2.5rem' }}>
          <div>
            <FooterHeading>Job Support by Location</FooterHeading>
            <FooterLinks links={locationLinks} />
          </div>

          <div>
            <FooterHeading>Job Support by Technology</FooterHeading>
            <FooterLinks links={jobSupportLinks} />
          </div>

          <div>
            <FooterHeading>Popular Services</FooterHeading>
            <FooterLinks links={serviceLinks} />
          </div>

          <div>
            <FooterHeading>Proxy Interview</FooterHeading>
            <FooterLinks links={proxyInterviewLinks} />
          </div>

          <div>
            <FooterHeading>Resources</FooterHeading>
            <FooterLinks links={resourceLinks} />
          </div>
        </div>

        <hr style={{ border: 0, borderTop: '1px solid var(--pts-footer-border)', margin: '0 0 2rem' }} />

        {/* ── .NET Azure AI Cluster section ──────────────────────────── */}
        <div style={{ marginBottom: '2.5rem' }}>
          <FooterHeading>Modern .NET Azure AI Job Support</FooterHeading>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem' }}>
            {dotnetClusterLinks.map((link) => (
              <Link key={link.href} href={link.href} className="footer-link" style={{ border: '1px solid var(--pts-footer-border)', borderRadius: 6, padding: '.2rem .55rem', fontSize: '.8rem' }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <hr style={{ border: 0, borderTop: '1px solid var(--pts-footer-border)', margin: '0 0 2rem' }} />

        {/* ── Global AI/ML Job Support Cluster section ───────────────── */}
        <div style={{ marginBottom: '2.5rem' }}>
          <FooterHeading>Global AI/ML Job Support</FooterHeading>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem' }}>
            {aiMlClusterLinks.map((link) => (
              <Link key={link.href} href={link.href} className="footer-link" style={{ border: '1px solid var(--pts-footer-border)', borderRadius: 6, padding: '.2rem .55rem', fontSize: '.8rem' }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <hr style={{ border: 0, borderTop: '1px solid var(--pts-footer-border)', margin: '0 0 2rem' }} />

        {/* ── Hugging Face & LLM Engineering Cluster section ─────────── */}
        <div style={{ marginBottom: '2.5rem' }}>
          <FooterHeading>Hugging Face &amp; LLM Engineering Job Support</FooterHeading>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem' }}>
            {huggingFaceClusterLinks.map((link) => (
              <Link key={link.href} href={link.href} className="footer-link" style={{ border: '1px solid var(--pts-footer-border)', borderRadius: 6, padding: '.2rem .55rem', fontSize: '.8rem' }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <hr style={{ border: 0, borderTop: '1px solid var(--pts-footer-border)', margin: '0 0 2rem' }} />

        {/* ── Primavera P6 & Project Controls Cluster section ────────── */}
        <div style={{ marginBottom: '2.5rem' }}>
          <FooterHeading>Primavera P6 &amp; Project Controls Job Support</FooterHeading>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem' }}>
            {primaveraClusterLinks.map((link) => (
              <Link key={link.href} href={link.href} className="footer-link" style={{ border: '1px solid var(--pts-footer-border)', borderRadius: 6, padding: '.2rem .55rem', fontSize: '.8rem' }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <hr style={{ border: 0, borderTop: '1px solid var(--pts-footer-border)', margin: '0 0 2rem' }} />

        {/* ── ProxyTech Research: Autonomous AI Agent Security cluster ── */}
        <div style={{ marginBottom: '2.5rem' }}>
          <FooterHeading>ProxyTech Research — AI Agent Security</FooterHeading>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem' }}>
            {researchClusterLinks.map((link) => (
              <Link key={link.href} href={link.href} className="footer-link" style={{ border: '1px solid var(--pts-footer-border)', borderRadius: 6, padding: '.2rem .55rem', fontSize: '.8rem' }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <hr style={{ border: 0, borderTop: '1px solid var(--pts-footer-border)', margin: '0 0 2rem' }} />

        {/* ── Job Application & Candidate Marketing section ──────────── */}
        <div style={{ marginBottom: '2.5rem' }}>
          <FooterHeading>Job Application &amp; Candidate Marketing</FooterHeading>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem' }}>
            {candidateMarketingLinks.map((link) => (
              <Link key={link.href} href={link.href} className="footer-link" style={{ border: '1px solid var(--pts-footer-border)', borderRadius: 6, padding: '.2rem .55rem', fontSize: '.8rem' }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <hr style={{ border: 0, borderTop: '1px solid var(--pts-footer-border)', margin: '0 0 1.5rem' }} />

        {/* ── Legal / policy links ────────────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.5rem 1.25rem',
            marginBottom: '1.1rem',
          }}
        >
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href} className="footer-link">
              {link.label}
            </Link>
          ))}
        </div>

        {/* ── How our service fees work (page bottom) ─────────────────── */}
        <div style={{ maxWidth: '900px', margin: '0 auto 1.25rem', textAlign: 'center' }}>
          <h4
            style={{
              color: 'var(--pts-footer-accent)',
              fontWeight: 700,
              fontSize: '0.9rem',
              marginBottom: '0.5rem',
            }}
          >
            How our service fees work
          </h4>
          <p style={{ fontSize: '0.82rem', lineHeight: 1.65, color: 'rgba(255, 255, 255, 0.55)' }}>
            Our fees cover the specific support service, engagement, session, project or support period
            agreed with the customer. Fees are not placement fees and are not payments in exchange for a
            job, vacancy, interview call, recruiter response, offer, salary or employment outcome.
          </p>
        </div>

        {/* ── Business / compliance disclaimer (full, at page bottom) ──── */}
        <BusinessDisclaimer variant="full" showPolicyLinks tone="dark" style={{ marginBottom: '1.25rem' }} />

        {/* ── Copyright ───────────────────────────────────────────────── */}
        <p
          style={{
            textAlign: 'center',
            fontSize: '0.82rem',
            color: 'rgba(255, 255, 255, 0.4)',
          }}
        >
          © {year} proxytechsupport.com — IT Job Support &amp; Proxy Interview Assistance | USA • Canada • UK • Europe •
          Australia
        </p>
      </div>
    </footer>
  );
}
