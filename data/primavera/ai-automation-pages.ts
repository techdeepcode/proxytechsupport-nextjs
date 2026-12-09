import type { LandingPageConfig, LandingRelatedLink } from '../landing-pages';
import {
  p6Page,
  relatedLinks,
  jobSupportHighlights,
  p6JobFaqs,
  PC_MASTER_HUB_LINK,
  AI_HUB_LINK,
  KNOWLEDGE_HUB_LINK,
  INTERVIEW_HUB_LINK,
  P6_JOB_HUB_LINK,
  P6_PRO_LINK,
  POWERBI_LINK,
  ACUMEN_LINK,
  SYNCHRO_LINK,
  USA_LINK,
  UK_LINK,
} from './shared';

/**
 * AI & next-generation project controls spokes. Careful, accurate positioning: we distinguish
 * deterministic CPM, rule-based automation, statistical forecasting, machine learning,
 * generative AI and optimization, never misrepresent conventional features as "AI", and keep a
 * qualified planner in the loop reviewing every output. Human-in-the-loop is explicit.
 */

function aiPage(cfg: {
  slug: string;
  topic: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  tagline: string;
  painIntro: string;
  heroVariant: string;
  focus: string;
  cases: string[];
  techLinks: LandingRelatedLink[];
  extra?: LandingRelatedLink[];
}): LandingPageConfig {
  return p6Page({
    slug: cfg.slug,
    title: cfg.title,
    description: cfg.description,
    keywords: cfg.keywords,
    h1: cfg.h1,
    tagline: cfg.tagline,
    heroEyebrow: 'AI & Automation',
    painIntro: cfg.painIntro,
    heroVariant: cfg.heroVariant,
    highlights: jobSupportHighlights,
    faqs: p6JobFaqs(cfg.topic, cfg.focus),
    useCasesSection: { title: `${cfg.topic} — Where We Help`, cases: cfg.cases },
    proxySection: {
      title: `${cfg.topic}: Augment the Planner, Don’t Replace Them`,
      intro: `We help you use ${cfg.topic.toLowerCase()} responsibly — faster, cleaner outputs with a qualified planner reviewing every result. We are explicit about what is genuine AI/ML versus statistics or rule-based automation, and never overstate it.`,
      points: [
        'Human-in-the-loop: a qualified planner reviews every output',
        'Honest about deterministic vs statistical vs ML vs generative methods',
        'Practical automation that saves time on real deliverables',
        'Interview coaching on AI-in-project-controls topics',
      ],
    },
    relatedLinks: relatedLinks({
      geoLinks: [USA_LINK, UK_LINK],
      techLinks: cfg.techLinks,
      problemLink: AI_HUB_LINK,
      proxyLink: INTERVIEW_HUB_LINK,
      additionalLinks: [PC_MASTER_HUB_LINK, P6_JOB_HUB_LINK, KNOWLEDGE_HUB_LINK, ...(cfg.extra ?? [])],
    }),
  });
}

export const automatedHealthCheck = aiPage({
  slug: 'automated-schedule-health-check-job-support',
  topic: 'Automated Schedule Health Checks',
  title: 'Automated Schedule Health Check Job Support | Proxy Tech Support',
  description:
    'Automated schedule health check job support — real-time help building rule-based and scripted DCMA-style checks over Primavera P6 data so schedule quality issues surface automatically, with human review.',
  keywords: [
    'automated schedule health check job support', 'automated dcma check', 'schedule quality automation',
    'p6 health check script', 'automated schedule validation', 'schedule check python',
  ],
  h1: 'Automated Schedule Health Check Job Support',
  tagline:
    'Real-time help automating schedule quality — rule-based and scripted DCMA-style checks over Primavera P6 data that surface logic, float and constraint issues every cycle, with a planner reviewing the results.',
  painIntro:
    'Manually checking schedule health every update is slow and inconsistent. We help you automate the checks — honestly rule-based, not magic — so issues surface early and you spend time fixing, not finding.',
  heroVariant:
    'These are deterministic, rule-based checks (optionally scripted in Python over XER/XML or run in Acumen Fuse), not machine learning — and we say so. We help you build repeatable health checks for logic, leads/lags, constraints, float and the DCMA metrics, with clear output a planner reviews before acting.',
  focus: 'rule-based and scripted automated schedule health checks (DCMA-style) over Primavera P6 data, with human review',
  cases: [
    'Rule-based DCMA-style checks over P6 data',
    'Scripted checks in Python over XER/XML',
    'Running and interpreting Acumen Fuse checks',
    'Repeatable per-update health reporting',
    'Prioritising genuine issues over metric noise',
    'Planner review before any schedule change',
  ],
  techLinks: [ACUMEN_LINK, POWERBI_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const scheduleRiskPrediction = aiPage({
  slug: 'ai-schedule-risk-prediction-job-support',
  topic: 'AI & Statistical Schedule Risk Prediction',
  title: 'AI Schedule Risk Prediction Job Support | Proxy Tech Support',
  description:
    'AI and statistical schedule risk prediction job support — real-time help using Monte Carlo, statistical models and ML-based tools (e.g. nPlan) to forecast schedule risk, with honest method framing.',
  keywords: [
    'ai schedule risk prediction job support', 'schedule risk prediction', 'nplan schedule risk',
    'statistical schedule forecast', 'ml schedule risk', 'predictive schedule risk',
  ],
  h1: 'AI & Statistical Schedule Risk Prediction Job Support',
  tagline:
    'Real-time help forecasting schedule risk — Monte Carlo and statistical models plus ML-based tools that learn from historical project data — with an honest account of what each method can and cannot do.',
  painIntro:
    'Schedule risk tooling now ranges from classic Monte Carlo to ML trained on historical projects. We help you use each appropriately and read the output critically, rather than trust a black box.',
  heroVariant:
    'We distinguish Monte Carlo/statistical risk (uncertainty + risk events, as in Acumen/Safran Risk) from machine-learning approaches that learn from large historical datasets (such as nPlan). We help you run and interpret both, understand their assumptions and limits, and present defensible risk forecasts — always with planner judgement over the numbers.',
  focus: 'Monte Carlo/statistical schedule risk and ML-based risk prediction, with honest method framing and planner review',
  cases: [
    'Monte Carlo schedule risk (Acumen/Safran Risk)',
    'ML-based risk prediction from historical data (e.g. nPlan)',
    'Understanding assumptions and limits of each method',
    'Interpreting probabilistic completion forecasts',
    'Presenting risk defensibly to stakeholders',
    'Keeping planner judgement over model output',
  ],
  techLinks: [ACUMEN_LINK, P6_PRO_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const aiScheduleOptimization = aiPage({
  slug: 'ai-schedule-optimization-job-support',
  topic: 'AI-Assisted Schedule Optimization',
  title: 'AI-Assisted Schedule Optimization Job Support | Proxy Tech Support',
  description:
    'AI-assisted schedule optimization job support — real-time help using generative/optimization tools (e.g. ALICE Technologies) to explore construction sequences, with planner-reviewed, buildable results.',
  keywords: [
    'ai schedule optimization job support', 'generative construction scheduling', 'alice technologies support',
    'schedule optimization construction', 'ai construction sequencing', 'optioneering schedule',
  ],
  h1: 'AI-Assisted Schedule Optimization Job Support',
  tagline:
    'Real-time help using generative and optimization scheduling tools — exploring many construction sequences and resource strategies quickly (e.g. ALICE Technologies) — then validating the output into a buildable plan.',
  painIntro:
    'Generative scheduling tools can explore thousands of sequence/resource options, but the output still has to be buildable and defensible. We help you use these tools well and validate what comes out.',
  heroVariant:
    'We frame this accurately as mathematical optimization and option-exploration (optioneering), not autonomous planning. We help you set up the model and constraints, interpret the generated options, and translate a chosen option into a sound, buildable Primavera P6 schedule — with planner judgement governing the result.',
  focus: 'generative/optimization schedule tools for option-exploration, and translating output into a buildable Primavera P6 schedule',
  cases: [
    'Setting up optimization models and constraints',
    'Interpreting generated sequence/resource options',
    'Validating options for buildability',
    'Translating a chosen option into Primavera P6',
    'Honest framing: optimization, not autonomy',
    'Planner judgement over the final plan',
  ],
  techLinks: [SYNCHRO_LINK, P6_PRO_LINK],
});

export const aiProgressMonitoring = aiPage({
  slug: 'ai-construction-progress-monitoring-job-support',
  topic: 'AI Construction Progress Monitoring',
  title: 'AI Construction Progress Monitoring Job Support | Proxy Tech Support',
  description:
    'AI construction progress monitoring job support — real-time help linking reality-capture and computer-vision progress data (e.g. Buildots, OpenSpace) back to the Primavera P6 schedule, with planner review.',
  keywords: [
    'ai construction progress monitoring job support', 'reality capture progress', 'buildots openspace support',
    'computer vision construction progress', 'automated progress tracking', 'ai progress to schedule',
  ],
  h1: 'AI Construction Progress Monitoring Job Support',
  tagline:
    'Real-time help connecting reality-capture and computer-vision progress tools (such as Buildots and OpenSpace) back to the Primavera P6 schedule — turning site imagery into schedule status a planner can trust.',
  painIntro:
    'Reality-capture and computer-vision tools can report what is actually built, but that data only helps if it ties back to the schedule correctly. We help you make that connection.',
  heroVariant:
    'We frame this accurately as computer-vision and reality-capture analytics, not autonomous progress reporting. We help you map captured progress to WBS/activities, reconcile it with reported progress, and feed validated status into the Primavera P6 update — with a planner confirming the numbers.',
  focus: 'linking reality-capture/computer-vision progress data to the Primavera P6 schedule, with planner reconciliation',
  cases: [
    'Mapping captured progress to WBS and activities',
    'Reconciling vision-based vs reported progress',
    'Feeding validated status into the P6 update',
    'Flagging discrepancies for investigation',
    'Honest framing of computer-vision capability',
    'Planner confirmation before updating the schedule',
  ],
  techLinks: [SYNCHRO_LINK, POWERBI_LINK],
});

export const digitalTwinConstruction = aiPage({
  slug: 'digital-twin-construction-scheduling-job-support',
  topic: 'Digital Twins for Construction Scheduling',
  title: 'Digital Twin Construction Scheduling Job Support | Proxy Tech Support',
  description:
    'Digital twin construction scheduling job support — real-time help connecting schedule, model and live data in a construction digital twin, with accurate framing and planner-governed workflows.',
  keywords: [
    'digital twin construction scheduling job support', 'construction digital twin', 'digital twin 4d schedule',
    'digital twin project controls', 'model schedule live data twin', 'digital twin planning',
  ],
  h1: 'Digital Twin Construction Scheduling Job Support',
  tagline:
    'Real-time help connecting schedule, 3D model and live project data into a construction digital twin — with accurate framing of what a twin is and planner-governed workflows around it.',
  painIntro:
    '“Digital twin” is used loosely. We help you build something genuinely useful — schedule, model and data connected — rather than a buzzword, and keep the planning workflow sound.',
  heroVariant:
    'We frame a construction digital twin accurately: a connected representation of the model, schedule and live data (progress, sensors), not an autonomous planner. We help you link Primavera P6 to the 4D model and data sources, keep them in sync, and use the twin for coordination and reporting — with planner judgement governing decisions.',
  focus: 'connecting schedule, 4D model and live data in a construction digital twin, with accurate framing and planner-governed workflows',
  cases: [
    'Connecting P6 schedule to the 4D/BIM model',
    'Integrating live progress and sensor data',
    'Keeping model, schedule and data in sync',
    'Using the twin for coordination and reporting',
    'Honest framing of digital-twin capability',
    'Planner judgement over twin-driven decisions',
  ],
  techLinks: [SYNCHRO_LINK, P6_PRO_LINK],
});

export const aiReporting = aiPage({
  slug: 'ai-project-controls-reporting-job-support',
  topic: 'AI-Assisted Project Controls Reporting',
  title: 'AI-Assisted Project Controls Reporting Job Support | Proxy Tech Support',
  description:
    'AI-assisted project controls reporting job support — real-time help using generative AI responsibly to draft and summarise reports over Primavera P6 and Power BI data, with strict human review.',
  keywords: [
    'ai project controls reporting job support', 'generative ai project report', 'natural language schedule report',
    'ai report summary project controls', 'power bi ai reporting', 'ai narrative schedule',
  ],
  h1: 'AI-Assisted Project Controls Reporting Job Support',
  tagline:
    'Real-time help using generative AI responsibly in project-controls reporting — drafting and summarising narratives over verified Primavera P6 and Power BI data, with strict human review of every figure and claim.',
  painIntro:
    'Generative AI can speed up report drafting, but it must never invent numbers. We help you use it safely — on verified data, with a planner checking everything.',
  heroVariant:
    'We frame this accurately: generative AI drafts and summarises language over data you have verified; it does not compute or certify the numbers. We help you build workflows where AI drafts narratives from validated Primavera P6/Power BI outputs, with a planner reviewing every figure and the final report before it goes out.',
  focus: 'using generative AI responsibly to draft/summarise reports over verified Primavera P6 and Power BI data, with strict human review',
  cases: [
    'Drafting report narratives over verified data',
    'Summarising variance and progress for stakeholders',
    'Keeping AI away from computing or certifying numbers',
    'Guardrails against fabricated figures',
    'Power BI + AI reporting workflows',
    'Planner review of every figure and the final report',
  ],
  techLinks: [POWERBI_LINK, P6_PRO_LINK],
});

export const predictiveForecasting = aiPage({
  slug: 'predictive-project-completion-forecasting-job-support',
  topic: 'Predictive Completion Forecasting',
  title: 'Predictive Project Completion Forecasting Job Support | Proxy Tech Support',
  description:
    'Predictive project completion forecasting job support — real-time help using EVM, earned schedule, statistical and ML signals to forecast completion defensibly, with clear method framing and planner review.',
  keywords: [
    'predictive project completion forecasting job support', 'completion forecast schedule', 'earned schedule forecast',
    'predictive schedule completion', 'eac forecast schedule', 'forecast finish date',
  ],
  h1: 'Predictive Project Completion Forecasting Job Support',
  tagline:
    'Real-time help forecasting completion defensibly — combining EVM and earned schedule, statistical trend and (where available) ML signals — with a clear account of each method’s assumptions and a planner over the result.',
  painIntro:
    'Everyone wants a reliable finish-date forecast. We help you produce one that is method-sound and defensible, rather than a single optimistic number.',
  heroVariant:
    'We help you forecast completion using multiple lenses — earned-schedule SPI(t) trends, EVM EAC(t), Monte Carlo P50/P80, and ML signals where a tool provides them — explain the assumptions behind each, triangulate a defensible range, and present it with appropriate confidence, with planner judgement governing the message.',
  focus: 'defensible completion forecasting from EVM, earned schedule, statistical and ML signals, with clear method framing and planner review',
  cases: [
    'Earned-schedule SPI(t) trend forecasting',
    'EVM EAC(t) completion estimates',
    'Monte Carlo P50/P80 completion ranges',
    'ML-based completion signals where available',
    'Triangulating a defensible forecast range',
    'Presenting forecasts with honest confidence',
  ],
  techLinks: [ACUMEN_LINK, POWERBI_LINK],
  extra: [KNOWLEDGE_HUB_LINK],
});

export const primaveraAiPages: LandingPageConfig[] = [
  automatedHealthCheck,
  scheduleRiskPrediction,
  aiScheduleOptimization,
  aiProgressMonitoring,
  digitalTwinConstruction,
  aiReporting,
  predictiveForecasting,
];
