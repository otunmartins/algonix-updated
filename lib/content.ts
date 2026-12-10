/**
 * All page copy and destinations, transcribed from
 * algonix-design/reference/copy.txt + links.txt + Algonix-Homepage-v6.pdf.
 *
 * Wording is reproduced verbatim. The scientific caveats are load-bearing —
 * see CAVEATS below before editing any of them.
 */

export const SITE = {
  name: 'Algonix AI',
  legal: '© 2026 Algonix AI Ltd · Scotland, UK',
  email: 'martins@algonix.co.uk',
  illustrativeNote:
    'People, places, scientific artwork and product screens are illustrative.',
  metaTitle: 'Algonix AI — Scientific software for drug delivery',
  metaDescription:
    'Algonix AI builds scientific computing infrastructure for formulation research. Our flagship platform, Biologix, helps scientists design polymers, screen ingredients and decide what to test in the lab.',
} as const

export const LINKS = {
  preprint: 'https://arxiv.org/abs/2605.18831',
  studio: 'https://studio.biologix.app/',
  mcpReadme: 'https://github.com/otunmartins/biologix-platform#readme',
  mcpLauncher:
    'https://github.com/otunmartins/biologix-platform/blob/HEAD/scripts/run_mcp_server.sh',
  studioRepo: 'https://github.com/otunmartins/biologix-2.0',
  mcpRepo: 'https://github.com/otunmartins/biologix-platform',
  nvidiaInception: 'https://www.nvidia.com/en-us/startups/',
  mailResearchCollab:
    'mailto:martins@algonix.co.uk?subject=Research%20collaboration',
  mailFormulation:
    'mailto:martins@algonix.co.uk?subject=Formulation%20research',
  mailSoftware: 'mailto:martins@algonix.co.uk?subject=Scientific%20software',
  mailPlain: 'mailto:martins@algonix.co.uk',
} as const

export const NAV = [
  { label: 'Biologix', href: '#biologix' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Platforms', href: '#platforms' },
  { label: 'Company', href: '#company' },
  { label: 'Newsroom', href: '#newsroom' },
] as const

export const HERO = {
  eyebrow: 'Scientific engineering',
  titleLead: 'Scientific software',
  titleAccent: 'for drug delivery',
  body: 'We build scientific computing infrastructure for formulation research. Our flagship platform, Biologix, helps scientists design polymers, screen ingredients and decide what to test in the lab.',
  primary: { label: 'Explore Biologix', href: '#biologix' },
  secondary: { label: 'Our platforms', href: '#platforms' },
  imageAlt:
    'Two scientists in white coats and safety glasses examining a small glass vial of liquid in a laboratory.',
} as const

export const PRESS_BAR = {
  kicker: 'Press release',
  headline: 'Algonix AI joins NVIDIA Inception',
  link: { label: 'Read the release', href: '#newsroom' },
} as const

export const FLAGSHIP = {
  eyebrow: 'Flagship platform',
  title: 'Biologix',
  subtitle: 'Which polymers are worth testing with a particular protein?',
  paragraphs: [
    'AI agents propose polymer structures. Biologix checks their chemistry, calculates how they interact with a target protein and uses each round of results to guide the next designs.',
    'Our first studies examine insulin and adalimumab. The goal is to identify formulation materials for laboratory testing.',
  ],
  primary: { label: 'Explore Studio and MCP', href: '#access' },
  secondary: { label: 'Read the preprint', href: LINKS.preprint },
  caption: 'Illustration of a polymer chain (lime) around a protein (blue).',
  imageAlt:
    'Illustration of a dense blue protein surface wrapped by a lime-green bead-like polymer chain.',
} as const

export const RESEARCH_GOAL = {
  eyebrow: 'Long-term research goal',
  title: 'Could vaccines rely less on refrigeration?',
  /** CAVEAT — regulatory/scientific. Do not soften or remove. */
  body: 'We want to explore whether polymers could help vaccines tolerate temperature changes. This remains an open question. The current Biologix studies do not establish vaccine stability or shelf life.',
  imageAlt:
    'Two clear vaccine vials with blue caps resting on a pale blue surface in bright sunlight.',
} as const

export const ACCESS = {
  eyebrow: 'Access Biologix',
  title: 'Two ways to use Biologix',
  studio: {
    eyebrow: 'Web platform',
    title: 'Biologix Studio',
    paragraphs: [
      'Screen an excipient for structural alerts and regulatory precedent, or design polymers for a target protein.',
      'Review ranked candidates alongside the evidence and calculation history in your browser.',
    ],
    cta: { label: 'Open Studio', href: LINKS.studio },
  },
  mcp: {
    eyebrow: 'Model Context Protocol',
    title: 'Biologix MCP',
    intro: 'Paste this prompt into Claude Code or Codex to connect to the hosted guest server. No Biologix account or API key is required.',
    prompt: 'Connect this client to the hosted Biologix MCP server using Streamable HTTP and no authentication. Server URL: https://otunmartins--biologix-mcp-guest-serve-guest.us-east.modal.run/mcp',
    remoteHelp: 'If your MCP client asks for a server URL, select Streamable HTTP and paste this address.',
    remoteUrl: 'https://otunmartins--biologix-mcp-guest-serve-guest.us-east.modal.run/mcp',
    localHelp: 'With Git, Bash and Conda installed, run these commands to start the local stdio server. To connect a client, configure it to launch the script from the cloned repository.',
    commands: [
      'git clone https://github.com/otunmartins/biologix-platform.git',
      'cd biologix-platform',
      './install',
      'bash scripts/run_mcp_server.sh',
    ],
    links: [
      { label: 'Setup guide and prerequisites', href: LINKS.mcpReadme },
      { label: 'View the server launcher', href: LINKS.mcpLauncher },
    ],
  },
} as const

export const ENGINEERING = {
  eyebrow: 'Biologix engineering',
  title: 'From a polymer design to a traceable result',
  caption:
    'Biologix interface concept showing two polymer designs for the same target protein.',
  imageAlt:
    'A researcher at a desk viewing a widescreen monitor that shows two blue protein structures threaded with green polymer chains, beside a laptop displaying result curves.',
  steps: [
    {
      title: 'Plan the calculation',
      body: 'AI agents propose structures and assemble a simulation plan. The software checks the plan before dispatching a job, keeping the choice of what to investigate separate from the calculation itself.',
    },
    {
      title: 'Run the simulation',
      body: 'OpenMM runs full calculations on GPUs and lighter previews on CPUs. The platform records the software versions and inputs used for each run.',
    },
    {
      title: 'Keep the evidence',
      body: 'Each round retains candidate structures, scores and failed attempts. A packing timeout stays visible as a failed setup. It never becomes an energy score for the next comparison.',
    },
  ],
  benchmarkEyebrow: 'Insulin search · computational benchmark',
  stats: [
    { value: '122', label: 'candidate evaluations' },
    { value: '105', label: 'distinct polymer designs' },
    { value: '20', label: 'repeat runs for the lead design' },
  ],
  /** CAVEAT — scientific. Do not soften or remove. */
  caveat:
    'Interaction energy helps rank candidates. It does not measure shelf life.',
  link: { label: 'Explore the code', href: LINKS.studioRepo },
} as const

/**
 * PROVISIONAL — platform milestone claims.
 *
 * `milestone` (1–3) drives the three-segment progress indicator and `status`
 * is the label beside it. These are development-stage claims about unreleased
 * software, transcribed from the v6 mockup. They are flagged for sign-off
 * before the site goes public; see the handover notes.
 */
export const PLATFORMS = {
  eyebrow: 'Platforms in development',
  title: 'Beyond Biologix',
  intro:
    'Explore the tools we’re developing to choose experiments, design delivery materials and evaluate drug models.',
  milestoneLegendLabel: 'Development milestones',
  milestoneStages: ['Method design', 'Model development', 'Computational testing'],
  cards: [
    {
      key: 'strata' as const,
      eyebrow: 'Experimental design',
      title: 'STRATA',
      body: 'Decide whether to test a new condition or spend more on a precise measurement of a promising one.',
      status: 'Bayesian method designed',
      milestone: 1,
      imageAlt:
        'Abstract blue contour landscape of ridges and valleys with three small green markers, representing an experimental design surface.',
    },
    {
      key: 'linker' as const,
      eyebrow: 'Antibody–drug conjugates',
      title: 'LinkerMind',
      body: 'Compare chemical linkers for attaching a drug to an antibody. The first model shortlisted 12 candidates.',
      status: 'Model tested on distinct chemical scaffolds',
      milestone: 3,
      imageAlt:
        'Illustration of a Y-shaped blue antibody joined by a green chemical linker to an orange drug molecule on a lilac background.',
    },
    {
      key: 'insulin' as const,
      eyebrow: 'Insulin formulation',
      title: 'FridgeFreeNet',
      body: 'Screen materials for insulin formulations and prioritise candidates for temperature stability testing.',
      status: 'Screening model built',
      milestone: 2,
      imageAlt:
        'A clear glass vial with a blue cap lying on a sunlit turquoise surface under rippling water light.',
    },
    {
      key: 'pk' as const,
      eyebrow: 'Drug modelling',
      title: 'Pharmacometrics',
      body: 'Detect patterns a drug model may have missed by examining how unexplained variation changes over time.',
      status: 'Model tested on 92 simulated datasets',
      milestone: 3,
      imageAlt:
        'Many overlapping purple and blue concentration-time curves rising to a peak and tailing off, on a lilac background.',
    },
  ],
} as const

export const MISSION = {
  titleLead: 'Protecting medicines',
  titleAccent: 'all the way home',
  mission: {
    eyebrow: 'Our mission',
    body: 'Give scientists tools to design formulation materials, test ideas in simulation and decide which candidates to take into the lab.',
  },
  vision: {
    eyebrow: 'Our vision',
    body: 'A future in which more medicines retain their effectiveness on the journey from manufacturer to patient, even where refrigeration is unreliable.',
  },
  /** Upper row scrolls left. */
  rowTop: [
    {
      key: 'assay' as const,
      alt: 'Rows of small glass vials filled with bright blue liquid on a laboratory bench, with a pipette above them.',
    },
    {
      key: 'team' as const,
      alt: 'Two colleagues at a desk looking at a monitor showing a rainbow-coloured protein ribbon structure; one points at the screen.',
    },
    {
      key: 'ribbon' as const,
      alt: 'A green and blue protein ribbon structure rendered against a dark navy background.',
    },
    {
      key: 'scope' as const,
      alt: 'A scientist in a white coat looking into a microscope in a bright laboratory.',
    },
  ],
  /**
   * Lower band scrolls right, in a staggered layout with alternating tile
   * widths, heights and vertical offsets — deliberately different from the
   * even upper row. `size` drives which tile shape each image gets.
   */
  rowBottom: [
    {
      key: 'pharmacy' as const,
      size: 'wide' as const,
      alt: 'A pharmacist in a white coat talking with an older customer across the pharmacy counter.',
    },
    {
      key: 'mesh' as const,
      size: 'narrow' as const,
      alt: 'Close-up illustration of a translucent lilac polymer mesh holding droplets of water.',
    },
    {
      key: 'vax' as const,
      size: 'wide' as const,
      alt: 'Two clear vials with blue caps standing in bright sunlight on a pale blue surface.',
    },
    {
      key: 'insulin' as const,
      size: 'narrow' as const,
      alt: 'A sealed glass vial resting on a sunlit surface under rippling water light.',
    },
  ],
} as const

export const NEWSROOM = {
  eyebrow: 'Newsroom',
  title: 'Company news and events',
  bannerAlt:
    'Panoramic view of Edinburgh with the castle on the skyline and the Balmoral clock tower, seen between stone columns.',
  feature: {
    kicker: 'Press release / August 2026',
    title: 'Algonix AI joins NVIDIA Inception',
    body: 'Algonix AI has joined NVIDIA’s startup programme as it develops scientific computing tools for biologic formulation and drug delivery.',
    link: { label: 'About NVIDIA Inception', href: LINKS.nvidiaInception },
  },
  items: [
    {
      kicker: 'Programme / Autumn 2026',
      title: 'Algonix AI joins Techscaler Catalyst',
      body: 'Scotland’s startup programme selected Algonix AI for its autumn cohort and invited Martins Otun to present Biologix at Demo Day.',
    },
    {
      kicker: 'Conference / 24 September 2026',
      title: 'Algonix AI at ScotSoft and AI Scotland',
      body: 'Martins Otun attended the ScotlandIS conference in Edinburgh on a fully funded delegate place, joining the AI Scotland stream.',
    },
  ],
} as const

export const COLLAB = {
  eyebrow: 'Research collaborations',
  titleLead: 'Bring us your',
  titleAccent: 'formulation question',
  body: 'Which materials deserve time in the lab? We welcome collaborations with formulation teams that can put computational predictions to the test.',
  cta: { label: 'Discuss a research project', href: LINKS.mailResearchCollab },
  imageAlt:
    'Two colleagues in conversation at a meeting table with a laptop and printed result charts between them.',
  steps: [
    {
      title: 'Define the question',
      body: 'Identify the biologic, the storage or delivery problem and the properties that would make a candidate worth testing.',
    },
    {
      title: 'Compare candidates',
      body: 'Use Biologix to explore polymer structures, review chemical constraints and inspect the evidence behind a shortlist.',
    },
    {
      title: 'Test the prediction',
      body: 'Agree on what a laboratory study would need to measure, then compare the experimental findings with the computational ranking.',
    },
  ],
} as const

export const RESOURCES = {
  eyebrow: 'Research and developer resources',
  title: 'Explore the evidence and the software',
  items: [
    {
      title: 'Research preprint',
      body: 'Read how the insulin polymer search was evaluated and what the interaction scores can tell you.',
      link: { label: 'Read on arXiv', href: LINKS.preprint },
    },
    {
      title: 'Web platform',
      body: 'Explore the architecture behind Biologix Studio, from evidence retrieval to on-demand computing.',
      link: { label: 'View the Studio repository', href: LINKS.studioRepo },
    },
    {
      title: 'Local tools',
      body: 'Review installation requirements, client configuration and the tools available through Biologix MCP.',
      link: { label: 'View the MCP repository', href: LINKS.mcpRepo },
    },
  ],
  contactTitle: 'Get in touch',
  contactActions: [
    { label: 'Research enquiries', href: LINKS.mailFormulation },
    { label: 'Software enquiries', href: LINKS.mailSoftware },
  ],
} as const
