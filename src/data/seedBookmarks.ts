import type { Bookmark } from "../types";
import { slugify } from "../utils/helpers";

type Entry = [categoryId: string, title: string, url: string, tags?: string, description?: string];

const E = (
  categoryId: string,
  title: string,
  url: string,
  tags?: string,
  description?: string
): Entry => [categoryId, title, url, tags, description];

const ENTRIES: Entry[] = [
  // Job Portals
  E("cat-job-portals", "LinkedIn", "https://www.linkedin.com/", "jobs,networking,professional", "Professional networking and job search platform"),
  E("cat-job-portals", "Naukri", "https://www.naukri.com/", "jobs,india", "India's leading job portal"),
  E("cat-job-portals", "Indeed", "https://www.indeed.com/", "jobs,aggregator", "Job search engine aggregating listings"),
  E("cat-job-portals", "Foundit", "https://www.foundit.in/", "jobs,india", "Job search platform formerly Monster India"),
  E("cat-job-portals", "Instahyre", "https://www.instahyre.com/", "jobs,startup,hiring", "Curated hiring platform connecting candidates with startups"),
  E("cat-job-portals", "Cutshort", "https://cutshort.io/", "jobs,startup", "Job marketplace focused on tech roles"),
  E("cat-job-portals", "Hirist", "https://www.hirist.tech/", "jobs,india", "Job platform for tech professionals in India"),
  E("cat-job-portals", "Glassdoor", "https://www.glassdoor.com/", "jobs,reviews,salary", "Company reviews, salaries, and job listings"),
  E("cat-job-portals", "Shine", "https://www.shine.com/", "jobs,india", "Job search portal for Indian professionals"),
  E("cat-job-portals", "Wellfound", "https://wellfound.com/", "jobs,startup", "Startup jobs platform formerly AngelList Talent"),
  E("cat-job-portals", "TimesJobs", "https://www.timesjobs.com/", "jobs,india", "Job portal from The Times of India group"),
  E("cat-job-portals", "Apna", "https://apna.co/", "jobs,india,bluecollar", "India's hyperlocal jobs and skilling platform"),

  // Remote Jobs
  E("cat-remote-jobs", "We Work Remotely", "https://weworkremotely.com/", "remote,jobs", "Remote job board across many categories"),
  E("cat-remote-jobs", "Remote OK", "https://remoteok.com/", "remote,jobs,api", "Remote job listings with salary data"),
  E("cat-remote-jobs", "Remotive", "https://remotive.com/", "remote,jobs", "Remote jobs board with community features"),
  E("cat-remote-jobs", "Himalayas", "https://himalayas.app/", "remote,jobs", "Remote job board with timezone filters"),
  E("cat-remote-jobs", "Turing", "https://www.turing.com/", "remote,jobs,ai", "Remote jobs matching developers with global companies"),
  E("cat-remote-jobs", "Arc", "https://arc.dev/", "remote,jobs,developer", "Remote developer jobs with vetted talent"),
  E("cat-remote-jobs", "FlexJobs", "https://www.flexjobs.com/", "remote,jobs,flexible", "Curated flexible and remote job listings"),
  E("cat-remote-jobs", "Remote.co", "https://remote.co/", "remote,jobs", "Remote work job listings and resources"),
  E("cat-remote-jobs", "Working Nomads", "https://www.workingnomads.com/", "remote,jobs,digital-nomad", "Remote jobs curated for digital nomads"),
  E("cat-remote-jobs", "Jobspresso", "https://jobspresso.co/", "remote,jobs", "Curated remote job postings"),

  // Freelancing
  E("cat-freelancing", "Upwork", "https://www.upwork.com/", "freelance,clients", "Freelance marketplace for services and projects"),
  E("cat-freelancing", "Fiverr", "https://www.fiverr.com/", "freelance,gigs", "Marketplace for freelance gigs and services"),
  E("cat-freelancing", "Freelancer", "https://www.freelancer.com/", "freelance,projects", "Freelance and crowdsourcing marketplace"),
  E("cat-freelancing", "Toptal", "https://www.toptal.com/", "freelance,elite,talent", "Vetted freelance talent network"),
  E("cat-freelancing", "PeoplePerHour", "https://www.peopleperhour.com/", "freelance,fiverr-alternative", "Freelance marketplace based in the UK"),
  E("cat-freelancing", "Contra", "https://contra.com/", "freelance,independent", "Commission-free freelance platform"),
  E("cat-freelancing", "Guru", "https://www.guru.com/", "freelance,memberships", "Freelance work and job marketplace"),
  E("cat-freelancing", "Truelancer", "https://www.truelancer.com/", "freelance,india", "Freelance platform popular in India"),
  E("cat-freelancing", "Workana", "https://www.workana.com/", "freelance,latin-america", "Freelance marketplace for Latin America"),

  // Social Media & Personal Branding
  E("cat-social-branding", "LinkedIn", "https://www.linkedin.com/", "professional,networking", "Professional profile and personal branding"),
  E("cat-social-branding", "Instagram", "https://www.instagram.com/", "social,visual", "Photo and video sharing social network"),
  E("cat-social-branding", "YouTube", "https://www.youtube.com/", "video,content", "Video sharing and creator platform"),
  E("cat-social-branding", "X", "https://x.com/", "social,news", "Social network formerly Twitter"),
  E("cat-social-branding", "Threads", "https://www.threads.net/", "social,meta", "Text-based social network by Meta"),
  E("cat-social-branding", "Facebook", "https://www.facebook.com/", "social,community", "Social networking platform"),
  E("cat-social-branding", "Medium", "https://medium.com/", "blogging,writing", "Publishing platform for articles"),
  E("cat-social-branding", "Hashnode", "https://hashnode.com/", "blogging,tech,writers", "Developer blogging platform"),
  E("cat-social-branding", "Substack", "https://substack.com/", "newsletter,writing", "Newsletter and paid subscription platform"),

  // Developer Platforms
  E("cat-developer-platforms", "GitHub", "https://github.com/", "git,code,ci", "Code hosting and collaboration platform"),
  E("cat-developer-platforms", "GitLab", "https://gitlab.com/", "git,devops", "DevOps platform with integrated repository"),
  E("cat-developer-platforms", "Bitbucket", "https://bitbucket.org/", "git,atlassian", "Git repository management by Atlassian"),
  E("cat-developer-platforms", "CodePen", "https://codepen.io/", "frontend,sandbox", "Frontend playground and code editor"),
  E("cat-developer-platforms", "Replit", "https://replit.com/", "ide,cloud", "Browser-based IDE and deployment platform"),
  E("cat-developer-platforms", "StackBlitz", "https://stackblitz.com/", "ide,webcontainers", "Instant JavaScript dev environments"),
  E("cat-developer-platforms", "CodeSandbox", "https://codesandbox.io/", "sandbox,frontend", "Cloud development environments"),
  E("cat-developer-platforms", "Vercel", "https://vercel.com/", "hosting,frontend", "Frontend deployment and hosting platform"),
  E("cat-developer-platforms", "Netlify", "https://www.netlify.com/", "hosting,jamstack", "Web hosting and serverless platform"),

  // Developer Communities
  E("cat-developer-communities", "DEV Community", "https://dev.to/", "blogging,community", "Developer community and blogging platform"),
  E("cat-developer-communities", "Hashnode", "https://hashnode.com/", "blogging,community", "Developer blogging and community platform"),
  E("cat-developer-communities", "Stack Overflow", "https://stackoverflow.com/", "qa,help", "Q&A community for programmers"),
  E("cat-developer-communities", "Reddit", "https://www.reddit.com/", "community,forums", "Social news aggregation and forums"),
  E("cat-developer-communities", "Hacker News", "https://news.ycombinator.com/", "news,startup,tech", "Tech news and discussion forum"),
  E("cat-developer-communities", "Indie Hackers", "https://www.indiehackers.com/", "startup,community", "Community for bootstrapped founders"),
  E("cat-developer-communities", "Product Hunt", "https://www.producthunt.com/", "launch,products", "Platform for discovering new products"),
  E("cat-developer-communities", "Discord", "https://discord.com/", "chat,community", "Voice and text community platform"),

  // AI & Machine Learning
  E("cat-ai-ml", "Hugging Face", "https://huggingface.co/", "models,ml,ai", "Model hub and ML community platform"),
  E("cat-ai-ml", "Kaggle", "https://www.kaggle.com/", "data-science,competitions", "Data science competitions and datasets"),
  E("cat-ai-ml", "Papers with Code", "https://paperswithcode.com/", "research,papers", "ML papers with code implementations"),
  E("cat-ai-ml", "Weights & Biases", "https://wandb.ai/", "mlops,experiments", "ML experiment tracking and MLOps platform"),
  E("cat-ai-ml", "Google Colab", "https://colab.research.google.com/", "notebooks,python", "Free GPU-powered Jupyter notebooks"),
  E("cat-ai-ml", "Replicate", "https://replicate.com/", "models,inference", "Run ML models via API"),
  E("cat-ai-ml", "Modal", "https://modal.com/", "serverless,gpu", "Serverless GPU compute for ML workloads"),
  E("cat-ai-ml", "Lightning AI", "https://lightning.ai/", "training,framework", "PyTorch Lightning ecosystem and cloud"),
  E("cat-ai-ml", "OpenML", "https://www.openml.org/", "datasets,benchmarks", "Open platform for sharing ML data and experiments"),
  E("cat-ai-ml", "DeepLearning.AI", "https://www.deeplearning.ai/", "courses,ai", "Andrew Ng's AI education platform"),

  // Coding Practice
  E("cat-coding-practice", "LeetCode", "https://leetcode.com/", "algorithms,interview", "Coding interview practice platform"),
  E("cat-coding-practice", "HackerRank", "https://www.hackerrank.com/", "algorithms,tests", "Coding tests and skill certification"),
  E("cat-coding-practice", "Codewars", "https://www.codewars.com/", "algorithms,kata", "Code challenges in many languages"),
  E("cat-coding-practice", "CodeChef", "https://www.codechef.com/", "algorithms,india", "Competitive programming platform"),
  E("cat-coding-practice", "GeeksforGeeks", "https://www.geeksforgeeks.org/", "algorithms,tutorials", "DSA tutorials and practice"),
  E("cat-coding-practice", "Exercism", "https://exercism.org/", "exercises,mentorship", "Free coding exercises with mentoring"),
  E("cat-coding-practice", "Codeforces", "https://codeforces.com/", "competitive,algorithms", "Competitive programming contests"),
  E("cat-coding-practice", "TopCoder", "https://www.topcoder.com/", "competitive,algorithm", "Competitive programming community"),
  E("cat-coding-practice", "Project Euler", "https://projecteuler.net/", "math,problems", "Math and programming problem archive"),

  // Startup & Business
  E("cat-startup-business", "Y Combinator", "https://www.ycombinator.com/", "accelerator,startup", "Startup accelerator and jobs board"),
  E("cat-startup-business", "Wellfound", "https://wellfound.com/", "startup,jobs", "Startup jobs and company discovery"),
  E("cat-startup-business", "Product Hunt", "https://www.producthunt.com/", "launch,products", "Launch new products and tools"),
  E("cat-startup-business", "Indie Hackers", "https://www.indiehackers.com/", "bootstrap,startup", "Community for independent founders"),
  E("cat-startup-business", "BetaList", "https://betalist.com/", "launch,beta", "Discover early-stage startups"),
  E("cat-startup-business", "Microlaunch", "https://microlaunch.net/", "launch,startup", "Micro startup launch platform"),
  E("cat-startup-business", "F6S", "https://www.f6s.com/", "accelerator,startup", "Startup programs and founder network"),

  // Learning & Courses
  E("cat-learning-courses", "Coursera", "https://www.coursera.org/", "courses,certificates", "Online courses from top universities"),
  E("cat-learning-courses", "Udemy", "https://www.udemy.com/", "courses,skills", "Marketplace for online video courses"),
  E("cat-learning-courses", "edX", "https://www.edx.org/", "courses,university", "University-level online courses"),
  E("cat-learning-courses", "Pluralsight", "https://www.pluralsight.com/", "tech,courses", "Tech skills training platform"),
  E("cat-learning-courses", "Microsoft Learn", "https://learn.microsoft.com/", "azure,microsoft,docs", "Free Microsoft learning paths and docs"),
  E("cat-learning-courses", "AWS Skill Builder", "https://skillbuilder.aws/", "aws,cloud", "AWS training and certifications"),
  E("cat-learning-courses", "Google Cloud Skills Boost", "https://www.cloudskillsboost.google/", "gcp,cloud", "Google Cloud training and labs"),
  E("cat-learning-courses", "freeCodeCamp", "https://www.freecodecamp.org/", "free,coding,courses", "Free coding curriculum and certification"),
  E("cat-learning-courses", "Codecademy", "https://www.codecademy.com/", "coding,interactive", "Interactive coding courses"),

  // Design & Creative Tools
  E("cat-design-creative", "Behance", "https://www.behance.net/", "portfolio,design", "Creative portfolio showcase by Adobe"),
  E("cat-design-creative", "Dribbble", "https://dribbble.com/", "design,inspiration", "Designer community and inspiration"),
  E("cat-design-creative", "Figma", "https://www.figma.com/", "ui,design,collaboration", "Collaborative interface design tool"),
  E("cat-design-creative", "Figma Community", "https://www.figma.com/community/", "ui,kits,plugins", "Free Figma plugins and design resources"),
  E("cat-design-creative", "ArtStation", "https://www.artstation.com/", "art,portfolio", "Portfolio platform for digital artists"),
];

export function buildSeedBookmarks(): Bookmark[] {
  const ts = Date.now();
  const usedIds = new Set<string>();
  return ENTRIES.map(([categoryId, title, url, tags, description], index) => {
    const base = `bm-${slugify(title) || "bookmark"}-${index + 1}`;
    let id = base;
    let suffix = 2;
    while (usedIds.has(id)) {
      id = `${base}-${suffix++}`;
    }
    usedIds.add(id);
    const created = new Date(ts - (ENTRIES.length - index) * 60_000).toISOString();
    return {
      id,
      title,
      url,
      description,
      categoryId,
      tags: tags ? tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      isFavorite: false,
      createdAt: created,
      updatedAt: created,
    };
  });
}

