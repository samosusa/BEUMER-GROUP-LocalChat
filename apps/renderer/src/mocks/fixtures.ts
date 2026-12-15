import type {
  ApprovedTool,
  ModelBenchmarkRun,
  Chat,
  Document,
  EmbeddingBenchmarkRun,
  EmbeddingModel,
  Message,
  Model,
  Project,
  RagEvalDatasetInfo,
  RagEvalRun,
  Settings,
  VectorCapacityRun,
} from '@localchat/contracts';

/**
 * Sample corpus for the mock service.
 *
 * The content is representative BEUMER intralogistics documentation — tilt-tray sorters,
 * palletisers, chute allocation — because a UI reviewed against "Lorem ipsum 1" hides every
 * problem that matters: long document titles, three-line answers, revision letters, and
 * page references that have to line up.
 *
 * Nothing here is real BEUMER material.
 */

const now = new Date();

function hoursAgo(hours: number): string {
  return new Date(now.getTime() - hours * 3_600_000).toISOString();
}

function daysAgo(days: number): string {
  return new Date(now.getTime() - days * 86_400_000).toISOString();
}

export const PROJECTS: Project[] = [
  {
    id: 'prj-cph-t3',
    name: 'CPH T3 — LS-4000E',
    description:
      'Baggage handling commissioning at Copenhagen Terminal 3. Tilt-tray sorter, induction lines 1–4, chute allocation.',
    folderPath: 'D:\\Projects\\CPH-T3\\documentation',
    watched: true,
    instructions:
      'Answer as a commissioning engineer on site. Always give the rev letter of the drawing you cite. If a value differs between the manual and the site acceptance notes, say so and prefer the notes.',
    documentCount: 18,
    chatCount: 41,
    indexState: 'ready',
    indexProgress: null,
    indexEtaSeconds: null,
    lastOpenedAt: hoursAgo(2),
    createdAt: daysAgo(96),
  },
  {
    id: 'prj-paletpac',
    name: 'paletpac Retrofit — Aalborg',
    description:
      'Layer palletiser retrofit. Mechanical drawings, PLC change log, and the customer’s acceptance criteria.',
    folderPath: 'D:\\Projects\\Aalborg-paletpac\\docs',
    watched: true,
    instructions: '',
    documentCount: 9,
    chatCount: 12,
    indexState: 'ready',
    indexProgress: null,
    indexEtaSeconds: null,
    lastOpenedAt: daysAgo(3),
    createdAt: daysAgo(58),
  },
  {
    id: 'prj-handover',
    name: 'Service Handover 2026',
    description:
      'Handover packs being prepared for the service organisation. Mixed PDFs and scanned as-built drawings.',
    folderPath: 'D:\\Handover\\2026',
    watched: false,
    instructions: '',
    documentCount: 4,
    chatCount: 3,
    indexState: 'indexing',
    indexProgress: 0.48,
    indexEtaSeconds: 168,
    lastOpenedAt: daysAgo(1),
    createdAt: daysAgo(12),
  },
];

export const DOCUMENTS: Document[] = [
  {
    id: 'doc-commissioning',
    projectId: 'prj-cph-t3',
    alsoGeneral: false,
    filename: 'LS-4000E Commissioning Manual.pdf',
    title: 'LS-4000E Commissioning Manual',
    format: 'pdf',
    revision: 'rev D',
    supersedes: null,
    chunkCount: 418,
    pageCount: 214,
    sizeBytes: 13_002_342,
    status: 'indexed',
    progress: null,
    resumeFromPage: null,
    documentDate: '2026-03-11T00:00:00.000Z',
    indexedAt: hoursAgo(9),
    stale: false,
    complexityTier: 'complex',
    complexityScore: 14.2,
  },
  {
    id: 'doc-sortation',
    projectId: 'prj-cph-t3',
    alsoGeneral: false,
    filename: 'Induction & Sortation Control Logic.pdf',
    title: 'Induction & Sortation Control Logic',
    format: 'pdf',
    revision: 'rev B',
    supersedes: null,
    chunkCount: 302,
    pageCount: 168,
    sizeBytes: 9_114_880,
    status: 'indexed',
    progress: null,
    resumeFromPage: null,
    documentDate: '2025-11-02T00:00:00.000Z',
    indexedAt: hoursAgo(9),
    stale: false,
    complexityTier: 'complex',
    complexityScore: 13.1,
  },
  {
    id: 'doc-chute-table',
    projectId: 'prj-cph-t3',
    alsoGeneral: false,
    filename: 'Chute Allocation Table.docx',
    title: 'Chute Allocation Table',
    format: 'docx',
    revision: 'rev F',
    supersedes: 'rev E',
    chunkCount: 54,
    pageCount: 11,
    sizeBytes: 942_080,
    status: 'superseded',
    progress: null,
    resumeFromPage: null,
    documentDate: '2026-08-14T00:00:00.000Z',
    indexedAt: hoursAgo(9),
    stale: false,
    complexityTier: 'simple',
    complexityScore: 6.4,
  },
  {
    id: 'doc-chute-layout',
    projectId: 'prj-cph-t3',
    alsoGeneral: false,
    filename: 'Chute layout rev C.png',
    title: 'Chute layout rev C',
    format: 'image',
    revision: 'rev C',
    supersedes: null,
    chunkCount: 1,
    pageCount: 1,
    sizeBytes: 2_411_008,
    status: 'indexing',
    progress: 0.45,
    resumeFromPage: null,
    documentDate: null,
    indexedAt: null,
    stale: false,
    complexityTier: null,
    complexityScore: null,
  },
  {
    id: 'doc-sat-notes',
    projectId: 'prj-cph-t3',
    alsoGeneral: false,
    filename: 'Site Acceptance Notes.md',
    title: 'Site Acceptance Notes',
    format: 'markdown',
    revision: null,
    supersedes: null,
    chunkCount: 31,
    pageCount: null,
    sizeBytes: 45_056,
    status: 'indexed',
    progress: null,
    resumeFromPage: null,
    documentDate: '2026-08-22T00:00:00.000Z',
    indexedAt: hoursAgo(9),
    stale: true,
    complexityTier: 'moderate',
    complexityScore: 10.8,
  },
  {
    id: 'doc-sat-protocol',
    projectId: 'prj-cph-t3',
    alsoGeneral: false,
    filename: 'Safety Acceptance Test Protocol.pdf',
    title: 'Safety Acceptance Test Protocol',
    format: 'pdf',
    revision: 'rev A',
    supersedes: null,
    chunkCount: 96,
    pageCount: 44,
    sizeBytes: 3_215_360,
    status: 'indexed',
    progress: null,
    resumeFromPage: null,
    documentDate: '2026-01-27T00:00:00.000Z',
    indexedAt: hoursAgo(9),
    stale: false,
    complexityTier: 'moderate',
    complexityScore: 11.5,
  },
  {
    id: 'doc-asbuilt',
    projectId: 'prj-cph-t3',
    alsoGeneral: false,
    filename: 'As-built E-plan (scanned).pdf',
    title: 'As-built E-plan (scanned)',
    format: 'pdf',
    revision: null,
    supersedes: null,
    chunkCount: 0,
    pageCount: 126,
    sizeBytes: 41_943_040,
    status: 'no_text_layer',
    progress: null,
    resumeFromPage: null,
    documentDate: null,
    indexedAt: null,
    stale: false,
    complexityTier: null,
    complexityScore: null,
  },
  {
    id: 'doc-mech-install',
    projectId: 'prj-cph-t3',
    alsoGeneral: false,
    filename: 'Mechanical Installation Guide.pdf',
    title: 'Mechanical Installation Guide',
    format: 'pdf',
    revision: 'rev C',
    supersedes: null,
    chunkCount: 187,
    pageCount: 92,
    sizeBytes: 6_291_456,
    status: 'indexed',
    progress: null,
    resumeFromPage: null,
    documentDate: '2025-09-30T00:00:00.000Z',
    indexedAt: hoursAgo(9),
    stale: false,
    complexityTier: 'moderate',
    complexityScore: 10.2,
  },
  {
    id: 'doc-conveyor-maint',
    projectId: 'prj-handover',
    alsoGeneral: false,
    filename: 'Conveyor CB-200 Maintenance Manual.pdf',
    title: 'Conveyor CB-200 Maintenance Manual',
    format: 'pdf',
    revision: 'rev B',
    supersedes: null,
    chunkCount: 214,
    pageCount: 126,
    sizeBytes: 8_388_608,
    status: 'indexing',
    progress: 0.62,
    resumeFromPage: 78,
    documentDate: '2026-02-18T00:00:00.000Z',
    indexedAt: null,
    stale: false,
    complexityTier: null,
    complexityScore: null,
  },
  {
    id: 'doc-estop-standard',
    projectId: null,
    alsoGeneral: false,
    filename: 'Emergency Stop Circuits — Group Standard.pdf',
    title: 'Emergency Stop Circuits — Group Standard',
    format: 'pdf',
    revision: 'rev G',
    supersedes: null,
    chunkCount: 142,
    pageCount: 64,
    sizeBytes: 4_194_304,
    status: 'indexed',
    progress: null,
    resumeFromPage: null,
    documentDate: '2025-06-04T00:00:00.000Z',
    indexedAt: daysAgo(40),
    stale: false,
    complexityTier: 'complex',
    complexityScore: 15.6,
  },
  {
    id: 'doc-lubrication',
    projectId: null,
    alsoGeneral: false,
    filename: 'Lubrication Schedules — Palletising.pdf',
    title: 'Lubrication Schedules — Palletising',
    format: 'pdf',
    revision: 'rev D',
    supersedes: null,
    chunkCount: 88,
    pageCount: 38,
    sizeBytes: 2_097_152,
    status: 'indexed',
    progress: null,
    resumeFromPage: null,
    documentDate: '2025-12-15T00:00:00.000Z',
    indexedAt: daysAgo(40),
    stale: false,
    complexityTier: 'simple',
    complexityScore: 8.1,
  },
];

export const CHATS: Chat[] = [
  {
    id: 'chat-throughput',
    title: 'LS-4000E sorter throughput',
    projectId: 'prj-cph-t3',
    scope: 'both',
    attachmentIds: ['doc-commissioning', 'doc-chute-layout', 'doc-sortation', 'doc-sat-protocol'],
    messageCount: 2,
    preview:
      'Rated throughput is 13,200 items/hour at a 600 mm tray pitch. Three conditions reduce it in practice: oversized items, chute back-pressure…',
    sourceCount: 3,
    hadNoEvidence: false,
    createdAt: hoursAgo(3),
    updatedAt: hoursAgo(2),
  },
  {
    id: 'chat-anchor-bolt',
    title: 'Anchor bolt torque — frame',
    projectId: 'prj-cph-t3',
    scope: 'project',
    attachmentIds: ['doc-mech-install'],
    messageCount: 2,
    preview:
      'Not found in the indexed documentation. Nothing in the 1 document currently in context specifies a torque value for M20…',
    sourceCount: 0,
    hadNoEvidence: true,
    createdAt: hoursAgo(6),
    updatedAt: hoursAgo(6),
  },
  {
    id: 'chat-chute-timing',
    title: 'Chute full-signal timing',
    projectId: 'prj-cph-t3',
    scope: 'project',
    attachmentIds: ['doc-sortation'],
    messageCount: 4,
    preview:
      'The CHUTE_FULL signal is debounced for 400 ms before the allocator stops routing to that destination, which prevents…',
    sourceCount: 2,
    hadNoEvidence: false,
    createdAt: hoursAgo(20),
    updatedAt: hoursAgo(19),
  },
  {
    id: 'chat-estop',
    title: 'Emergency stop loop wiring',
    projectId: null,
    scope: 'general',
    attachmentIds: [],
    messageCount: 6,
    preview:
      'The e-stop loop is wired as a dual-channel circuit through the safety relay in cabinet A2, with each pull cord monitored separately…',
    sourceCount: 5,
    hadNoEvidence: false,
    createdAt: daysAgo(3),
    updatedAt: daysAgo(3),
  },
  {
    id: 'chat-lubrication',
    title: 'Lubrication interval — paletpac',
    projectId: 'prj-paletpac',
    scope: 'both',
    attachmentIds: [],
    messageCount: 2,
    preview:
      'Chain lubrication is specified every 500 operating hours, reduced to 250 hours in ambient temperatures above 35 °C…',
    sourceCount: 2,
    hadNoEvidence: false,
    createdAt: daysAgo(5),
    updatedAt: daysAgo(5),
  },
  {
    id: 'chat-spares',
    title: 'Spare parts for tilt-tray drive',
    projectId: 'prj-cph-t3',
    scope: 'both',
    attachmentIds: [],
    messageCount: 8,
    preview:
      'The drive unit spares list covers the coupling, the tacho and the brake resistor. Lead time on the coupling is quoted as…',
    sourceCount: 4,
    hadNoEvidence: false,
    createdAt: daysAgo(6),
    updatedAt: daysAgo(6),
  },
];

export const MESSAGES: Record<string, Message[]> = {
  'chat-throughput': [
    {
      id: 'msg-throughput-q',
      chatId: 'chat-throughput',
      role: 'user',
      content:
        'What is the rated throughput of the LS-4000E tilt-tray sorter, and what actually reduces it on site?',
      createdAt: hoursAgo(2.02),
      citations: [],
      figures: [],
      toolCalls: [],
      noEvidence: null,
      suggestions: [],
      timings: null,
      scope: null,
      modelId: null,
      complexityTier: null,
      complexityScore: null,
      searchQuery: null,
      searchRewritten: null,
    },
    {
      id: 'msg-throughput-a',
      chatId: 'chat-throughput',
      role: 'assistant',
      content: [
        'Rated throughput is **13,200 items/hour** at a 600 mm tray pitch and a nominal carrier speed of 2.2 m/s.[1]',
        '',
        'Three conditions reduce that figure in practice:',
        '',
        '- **Oversized items.** Anything longer than 800 mm occupies two trays; the induction controller blanks the following tray, so each oversized item costs one slot.[2]',
        '- **Chute back-pressure.** A destination reporting `CHUTE_FULL` forces recirculation; effective throughput drops by the recirculated share.[2]',
        '- **Commissioning speed limit.** Carrier speed is capped at 1.2 m/s until the safety acceptance test is signed off — roughly half throughput during that phase.[3]',
      ].join('\n'),
      createdAt: hoursAgo(2),
      citations: [
        {
          marker: 1,
          documentId: 'doc-commissioning',
          documentTitle: 'LS-4000E Commissioning Manual',
          section: '§ 3.2 Performance data',
          page: 41,
          revision: 'rev D',
          documentDate: '2026-03-11T00:00:00.000Z',
          excerpt:
            'Nominal sorter capacity is 13,200 items per hour at a tray pitch of 600 mm and a carrier speed of 2.2 m/s.',
          score: 0.91,
        },
        {
          marker: 2,
          documentId: 'doc-sortation',
          documentTitle: 'Induction & Sortation Control Logic',
          section: '§ 7.4 Recirculation',
          page: 112,
          revision: 'rev B',
          documentDate: '2025-11-02T00:00:00.000Z',
          excerpt:
            'Items exceeding 800 mm are allocated two consecutive trays. On CHUTE_FULL the allocator recirculates the item for one further pass.',
          score: 0.87,
        },
        {
          marker: 3,
          documentId: 'doc-sat-protocol',
          documentTitle: 'Safety Acceptance Test Protocol',
          section: '§ 2.1 Reduced-speed mode',
          page: 8,
          revision: 'rev A',
          documentDate: '2026-01-27T00:00:00.000Z',
          excerpt:
            'Until the safety acceptance test is signed off, carrier speed shall not exceed 1.2 m/s.',
          score: 0.82,
        },
      ],
      figures: [
        {
          id: 'fig-discharge',
          documentId: 'doc-commissioning',
          documentTitle: 'LS-4000E Commissioning Manual',
          label: 'Fig. 3.4',
          caption: 'Discharge sequence at nominal speed',
          description:
            'Shows the two-tray blanking pattern referenced in the first bullet. Extracted from page 43 of the commissioning manual.',
          page: 43,
          thumbnailUrl: '/figures/fig-discharge.svg',
        },
      ],
      toolCalls: [],
      noEvidence: null,
      suggestions: [],
      timings: { totalMs: 7_220, retrievalMs: 820, generationMs: 6_400 },
      scope: 'both',
      modelId: 'qwen2.5-7b-instruct-q4km',
      complexityTier: 'complex',
      complexityScore: 0.5,
      searchQuery: null,
      searchRewritten: null,
    },
  ],

  'chat-anchor-bolt': [
    {
      id: 'msg-anchor-q',
      chatId: 'chat-anchor-bolt',
      role: 'user',
      content:
        'What is the tightening torque for the M20 anchor bolts on the sorter frame at CPH T3?',
      createdAt: hoursAgo(6.02),
      citations: [],
      figures: [],
      toolCalls: [],
      noEvidence: null,
      suggestions: [],
      timings: null,
      scope: null,
      modelId: null,
      complexityTier: null,
      complexityScore: null,
      searchQuery: null,
      searchRewritten: null,
    },
    {
      id: 'msg-anchor-a',
      chatId: 'chat-anchor-bolt',
      role: 'assistant',
      content:
        'Nothing in the document currently in context specifies a torque value for M20 anchor bolts. The Mechanical Installation Guide covers frame alignment and levelling but stops before the fastening table.',
      createdAt: hoursAgo(6),
      citations: [],
      figures: [],
      toolCalls: [
        {
          id: 'tool-fastener',
          server: 'beumer-parts-db',
          tool: 'lookup_fastener',
          argumentsPreview: '{ size: "M20", grade: "8.8" }',
          result: 'The local parts database returns 385 Nm for an M20 grade 8.8 bolt, dry thread.',
          caveat:
            'This is a generic fastener value, not a CPH T3 project specification — confirm against the steel structure drawings before torquing.',
          status: 'ok',
        },
      ],
      noEvidence: 'nothing_retrieved',
      suggestions: ['Add the Steel Structure Spec to context', 'Search General documentation too'],
      // Round trip only, the way the live service reports it — no retrieval/generation split.
      timings: { totalMs: 2_740, retrievalMs: null, generationMs: null },
      scope: 'project',
      modelId: 'qwen2.5-7b-instruct-q4km',
      complexityTier: 'simple',
      complexityScore: 0.1,
      searchQuery: null,
      searchRewritten: null,
    },
  ],
};

export const MODELS: Model[] = [
  {
    id: 'qwen2.5-7b-instruct-q4km',
    name: 'Qwen2.5 7B Instruct',
    quantization: 'Q4_K_M',
    sizeBytes: 5_046_586_573,
    contextTokens: 32_768,
    note: 'Balanced quality and speed.',
    medianLatencyMs: 6_400,
    installed: true,
  },
  {
    id: 'llama-3.1-8b-instruct-q4km',
    name: 'Llama 3.1 8B Instruct',
    quantization: 'Q4_K_M',
    sizeBytes: 5_368_709_120,
    contextTokens: 131_072,
    note: 'Better on long manuals.',
    medianLatencyMs: 9_100,
    installed: true,
  },
  {
    id: 'phi-3.5-mini-q4km',
    name: 'Phi-3.5 mini',
    quantization: 'Q4_K_M',
    sizeBytes: 2_576_980_378,
    contextTokens: 131_072,
    note: 'For low-spec laptops.',
    medianLatencyMs: 3_200,
    installed: true,
  },
];

export const SETTINGS: Settings = {
  activeModelId: 'qwen2.5-7b-instruct-q4km',
  embeddingModel: 'nomic-ai/nomic-embed-text-v1.5',
  compute: 'gpu',
  hardware: {
    cpuThreads: 12,
    gpuName: 'RTX A2000',
    gpuMemoryBytes: 6_442_450_944,
    gpuMemoryUsedBytes: 5_583_457_484,
    gpuLayersOffloaded: 28,
    gpuLayersTotal: 28,
  },
  retrieval: { topK: 6, historyTurns: 5, minScore: 0.35 },
  strictOffline: true,
  outboundRequestsThisSession: 0,
  theme: 'dark',
  launchOnStartup: true,
  quickAskHotkey: 'Ctrl+Shift+Space',
  indexLocation: '%APPDATA%\\LocalChat\\index',
};

/**
 * The three prompts every benchmark run measures, mirroring BENCHMARK_PROMPTS in
 * src/jobs/benchmark.py.
 *
 * This is the shape that matters: a run is models x devices x PROMPTS, so ONE model on ONE
 * device produces THREE rows. A fixture with a single row per combination let charts read
 * a model's speed off `rows.find(...)` and look correct, while the same code against real
 * data would silently report the first prompt - always the simple one - as the model's
 * headline number.
 */
const BENCHMARK_PROMPTS = [
  {
    label: 'simple',
    tier: 'simple' as const,
    score: 4.2,
    question: 'How often should pull-cords be inspected?',
    /** Multiplier on the model's baseline cost. A harder question means a longer prompt. */
    cost: 1,
  },
  {
    label: 'moderate',
    tier: 'moderate' as const,
    score: 8.6,
    question: 'How do I test an emergency stop pull-cord?',
    cost: 1.45,
  },
  {
    label: 'complex',
    tier: 'complex' as const,
    score: 13.1,
    question:
      'Why must pull-cords be tested every shift, and what happens if the drive motor does ' +
      'not cut power in time?',
    cost: 2.1,
  },
];

/**
 * Each model twice: what it does on the CPU, and what the same model does on this machine's
 * GPU.
 *
 * `gpu: null` means the run could not happen, and `gpuDetail` says why in the words the
 * service would use. Exactly one model is in that state, and for a reason the rest of the
 * screen already claims: the Compute card advertises a 6.0 GB card, and llama-3.1-8b's
 * weights plus its context do not fit in one. A skipped row whose reason contradicts the
 * hardware panel above it is worse than no skipped row at all - it was 'no CUDA build
 * installed' while the same page showed 28 of 28 layers offloaded, so the page argued with
 * itself and neither half could be trusted.
 *
 * The GPU figures are what a 6 GB workstation card does to a llama.cpp workload: generation
 * gains roughly 3-4x because it is memory-bandwidth bound and VRAM has more of it, while
 * time to first token gains far more, because prompt processing is compute bound and that
 * is where a GPU is genuinely in a different class. A fixture that scaled both by one
 * constant would have hidden the most interesting thing the benchmark measures.
 */
const BENCHMARK_MODELS = [
  {
    id: 'qwen2.5-7b-instruct-q4km.gguf',
    name: 'qwen2.5-7b-instruct',
    loadMs: 4_180,
    ttftMs: 1_920,
    tokPerSecond: 7.4,
    totalMs: 21_500,
    memoryBytes: 5_100_273_664,
    gpu: {
      loadMs: 4_620,
      ttftMs: 380,
      tokPerSecond: 31.1,
      totalMs: 5_900,
      // Matches SETTINGS.hardware.gpuMemoryUsedBytes: this is the model the card is holding.
      vramBytes: 5_583_457_484,
      memoryBytes: 1_042_284_544,
    },
    gpuDetail: null,
  },
  {
    id: 'llama-3.1-8b-instruct-q4km.gguf',
    name: 'llama-3.1-8b-instruct',
    loadMs: 5_640,
    ttftMs: 2_480,
    tokPerSecond: 5.9,
    totalMs: 27_300,
    memoryBytes: 5_798_205_030,
    gpu: null,
    gpuDetail:
      'Needs about 6.4 GB of VRAM (5.0 GB of weights plus its context) and this card has ' +
      '6.0 GB. Measured on the CPU instead.',
  },
  {
    id: 'phi-3.5-mini-q4km.gguf',
    name: 'phi-3.5-mini',
    loadMs: 1_240,
    ttftMs: 640,
    tokPerSecond: 19.2,
    totalMs: 8_100,
    memoryBytes: 2_469_606_195,
    gpu: {
      loadMs: 1_480,
      ttftMs: 150,
      tokPerSecond: 61.8,
      totalMs: 2_700,
      vramBytes: 3_113_851_289,
      memoryBytes: 712_179_712,
    },
    gpuDetail: null,
  },
];

const CPU_NAME = 'Intel Core Ultra 7 165H';
const GPU_NAME = 'RTX A2000';

/**
 * A finished model benchmark: every installed model on every device this machine has,
 * across all three prompts.
 *
 * One model's GPU rows are `skipped` on purpose. A table that only shows the happy path
 * hides how the screen reads when a run cannot happen - and a fixture where EVERY GPU row
 * is skipped hides more than that, because then the speedup chart has nothing to draw and
 * nobody finds out whether it works until the day it is demonstrated.
 */
export const BENCHMARK: ModelBenchmarkRun = {
  id: '4',
  status: 'completed',
  progress: '18 of 18',
  current: null,
  startedAt: daysAgo(2),
  finishedAt: daysAgo(2),
  rows: [
    ...BENCHMARK_MODELS.flatMap((model) =>
      BENCHMARK_PROMPTS.map((prompt) => ({
        modelId: model.id,
        modelName: model.name,
        compute: 'cpu' as const,
        deviceName: CPU_NAME,
        status: 'ok' as const,
        detail: null,
        // Load time is a property of the model file, not of the question asked.
        loadMs: model.loadMs,
        timeToFirstTokenMs: Math.round(model.ttftMs * prompt.cost),
        generatedTokens: 128,
        tokensPerSecond: Math.round((model.tokPerSecond / prompt.cost) * 10) / 10,
        totalMs: Math.round(model.totalMs * prompt.cost),
        peakMemoryBytes: model.memoryBytes,
        peakVramBytes: null,
        promptLabel: prompt.label,
        question: prompt.question,
        complexityTier: prompt.tier,
        complexityScore: prompt.score,
        ranAt: daysAgo(2),
      })),
    ),
    ...BENCHMARK_MODELS.flatMap((model) =>
      BENCHMARK_PROMPTS.map((prompt) =>
        model.gpu === null
          ? {
              modelId: model.id,
              modelName: model.name,
              compute: 'gpu' as const,
              // The card is known even though the run did not happen: nvidia-smi answered,
              // the model simply did not fit. Only a missing CUDA build leaves this null.
              deviceName: GPU_NAME,
              status: 'skipped' as const,
              detail: model.gpuDetail,
              loadMs: null,
              timeToFirstTokenMs: null,
              generatedTokens: null,
              tokensPerSecond: null,
              totalMs: null,
              peakMemoryBytes: null,
              peakVramBytes: null,
              promptLabel: prompt.label,
              question: prompt.question,
              complexityTier: prompt.tier,
              complexityScore: prompt.score,
              ranAt: daysAgo(2),
            }
          : {
              modelId: model.id,
              modelName: model.name,
              compute: 'gpu' as const,
              deviceName: GPU_NAME,
              status: 'ok' as const,
              detail: null,
              loadMs: model.gpu.loadMs,
              timeToFirstTokenMs: Math.round(model.gpu.ttftMs * prompt.cost),
              generatedTokens: 128,
              tokensPerSecond: Math.round((model.gpu.tokPerSecond / prompt.cost) * 10) / 10,
              totalMs: Math.round(model.gpu.totalMs * prompt.cost),
              peakMemoryBytes: model.gpu.memoryBytes,
              peakVramBytes: model.gpu.vramBytes,
              promptLabel: prompt.label,
              question: prompt.question,
              complexityTier: prompt.tier,
              complexityScore: prompt.score,
              ranAt: daysAgo(2),
            },
      ),
    ),
  ],
};

/**
 * The embedding models the service can switch to, matching what `src/ingest/embedder.py`
 * actually registers — kept in sync by hand rather than by codegen, the same tradeoff as
 * `MODELS` above for GGUF files.
 */
export const EMBEDDING_MODELS: EmbeddingModel[] = [
  {
    id: 'nomic-ai/nomic-embed-text-v1.5',
    name: 'nomic-ai/nomic-embed-text-v1.5',
    dimension: 768,
    description: 'Balanced quality/speed general-purpose model; the long-standing default.',
  },
  {
    id: 'BAAI/bge-small-en-v1.5',
    name: 'BAAI/bge-small-en-v1.5',
    dimension: 384,
    description: 'Small and fast, with strong English retrieval quality for its size.',
  },
  {
    id: 'intfloat/e5-base-v2',
    name: 'intfloat/e5-base-v2',
    dimension: 768,
    description: 'General-purpose model competitive with larger models on retrieval benchmarks.',
  },
  {
    id: 'sentence-transformers/all-MiniLM-L6-v2',
    name: 'sentence-transformers/all-MiniLM-L6-v2',
    dimension: 384,
    description: 'Very fast and lightweight; lower retrieval quality ceiling than the others.',
  },
];

/**
 * Per-model tier profiles, rather than one model scaled by a constant.
 *
 * An earlier version multiplied a shared 125/24/10 baseline per model, which meant every
 * model retained the same ~6% of its short-text speed on long text and the chart had no
 * story in it. Real embedding models differ in exactly that: a small one with a short
 * context degrades far less than a large one whose attention cost grows with length.
 *
 * So MiniLM is deliberately NOT the fastest on short text and IS the one that holds up -
 * which is the finding this benchmark exists to surface, and the case where picking by the
 * headline number gets you the wrong model for a 200-page manual.
 */
const EMBEDDING_PROFILES: Record<string, { short: number; medium: number; long: number }> = {
  'nomic-ai/nomic-embed-text-v1.5': { short: 66, medium: 10, long: 3.4 },
  'BAAI/bge-small-en-v1.5': { short: 100, medium: 18.3, long: 7.3 },
  'intfloat/e5-base-v2': { short: 147, medium: 29, long: 12.4 },
  'sentence-transformers/all-MiniLM-L6-v2': { short: 90, medium: 62, long: 40 },
};

const TEXT_TIERS = ['short', 'medium', 'long'] as const;

/** A finished embedding benchmark: every registered model across the three text tiers. */
export const EMBEDDING_BENCHMARK: EmbeddingBenchmarkRun = {
  id: '1',
  status: 'completed',
  progress: '12 of 12',
  current: null,
  startedAt: daysAgo(2),
  finishedAt: daysAgo(2),
  rows: EMBEDDING_MODELS.flatMap((model) =>
    TEXT_TIERS.map((tier) => {
      const profile = EMBEDDING_PROFILES[model.name] ?? { short: 80, medium: 20, long: 8 };
      const throughput = profile[tier];
      return {
        model: model.name,
        dimension: model.dimension,
        status: 'ok' as const,
        detail: null,
        loadMs: 900 + model.dimension,
        textLabel: tier,
        textCount: 5,
        embedMs: Math.round((5 / throughput) * 1000),
        textsPerSecond: throughput,
        peakMemoryBytes: 350_000_000 + model.dimension * 500_000,
        ranAt: daysAgo(2),
      };
    }),
  ),
};

const MB = 1024 * 1024;

/**
 * A finished vector-DB capacity sweep: real numbers from an actual local run of
 * scripts/vector_capacity_sweep.py (fake embeddings, real FAISS + SQLite + retriever),
 * not invented figures. They are worth keeping exactly as measured because the shape IS
 * the finding: retrieval latency grew ~197x while document count grew only 50x - worse
 * than linear - which is what a reader of this card is meant to notice.
 */
export const VECTOR_CAPACITY: VectorCapacityRun = {
  id: '1',
  status: 'completed',
  progress: '5 of 5',
  current: null,
  startedAt: daysAgo(2),
  finishedAt: daysAgo(2),
  steps: [
    {
      docCount: 100, chunkCount: 300, stepDocs: 100, stepMs: 2137, docsPerSecond: 46.79,
      vectorDirBytes: 0.88 * MB, vectorFileCount: 100, dbSizeBytes: 1.07 * MB, rssBytes: 105.1 * MB,
      queryCount: 5, queryLatencyMsMean: 297.62, queryLatencyMsMin: 76.38, queryLatencyMsMax: 1129.43,
      queryHitsMean: 5, ranAt: daysAgo(2),
    },
    {
      docCount: 500, chunkCount: 1500, stepDocs: 400, stepMs: 7194, docsPerSecond: 55.6,
      vectorDirBytes: 4.42 * MB, vectorFileCount: 500, dbSizeBytes: 5.29 * MB, rssBytes: 107.3 * MB,
      queryCount: 5, queryLatencyMsMean: 1148.97, queryLatencyMsMin: 411.11, queryLatencyMsMax: 3988.86,
      queryHitsMean: 5, ranAt: daysAgo(2),
    },
    {
      docCount: 1000, chunkCount: 3000, stepDocs: 500, stepMs: 8815, docsPerSecond: 56.72,
      vectorDirBytes: 8.83 * MB, vectorFileCount: 1000, dbSizeBytes: 10.56 * MB, rssBytes: 110.7 * MB,
      queryCount: 5, queryLatencyMsMean: 3570.83, queryLatencyMsMin: 2542.09, queryLatencyMsMax: 7440.82,
      queryHitsMean: 5, ranAt: daysAgo(2),
    },
    {
      docCount: 2500, chunkCount: 7500, stepDocs: 1500, stepMs: 25863, docsPerSecond: 58.0,
      vectorDirBytes: 22.08 * MB, vectorFileCount: 2500, dbSizeBytes: 26.37 * MB, rssBytes: 114.9 * MB,
      queryCount: 5, queryLatencyMsMean: 16541.58, queryLatencyMsMin: 13355.43, queryLatencyMsMax: 28516.61,
      queryHitsMean: 5, ranAt: daysAgo(2),
    },
    {
      docCount: 5000, chunkCount: 15000, stepDocs: 2500, stepMs: 43661, docsPerSecond: 57.26,
      vectorDirBytes: 44.16 * MB, vectorFileCount: 5000, dbSizeBytes: 52.72 * MB, rssBytes: 126.5 * MB,
      queryCount: 5, queryLatencyMsMean: 58762.98, queryLatencyMsMin: 52466.59, queryLatencyMsMax: 81865.54,
      queryHitsMean: 5, ranAt: daysAgo(2),
    },
  ],
};

/**
 * A finished RAG evaluation run against the CPH T3 project's own documents - a small,
 * hand-picked set of rows rather than the full 45-question set the real service ships with
 * (data/eval/rag_qa_pairs.json), including one retrieval miss and one partial judge verdict
 * so the results table is exercised against failure states too, not just a clean sweep.
 */
export const RAG_EVAL: RagEvalRun = {
  id: 'rag-eval-1',
  status: 'completed',
  datasetId: 'rag_qa_pairs',
  projectId: 'prj-cph-t3',
  answerModel: 'qwen2.5-7b-instruct-q4km',
  embeddingModel: 'nomic-ai/nomic-embed-text-v1.5',
  progress: '6 of 6',
  currentQuestion: null,
  startedAt: daysAgo(1),
  finishedAt: daysAgo(1),
  summary: {
    // Row 6 is not_found, so it was never handed to the judge at all - the 5 verdicts below
    // (4 correct + 1 partial) account for every judged row, not all 6.
    total: 6,
    retrievalHitRate: 5 / 6,
    judgeCounts: { correct: 4, partial: 1, incorrect: 0, error: 0 },
    byDifficulty: {
      easy: {
        total: 2,
        retrievalHitRate: 1,
        judgeCounts: { correct: 2, partial: 0, incorrect: 0, error: 0 },
      },
      medium: {
        total: 2,
        retrievalHitRate: 1,
        judgeCounts: { correct: 1, partial: 1, incorrect: 0, error: 0 },
      },
      hard: {
        total: 2,
        retrievalHitRate: 0.5,
        judgeCounts: { correct: 1, partial: 0, incorrect: 0, error: 0 },
      },
    },
  },
  rows: [
    {
      source: 'LS-4000E Commissioning Manual',
      difficulty: 'easy',
      question: 'What is the nominal carrier speed at rated throughput?',
      expectedAnswer: '2.2 m/s.',
      actualAnswer: 'The nominal carrier speed at rated throughput is 2.2 m/s.',
      notFound: false,
      retrievalHit: true,
      judgeVerdict: 'correct',
      judgeDetail: 'CORRECT',
      complexityTier: 'simple',
      complexityScore: 0.12,
      latencyMs: 1_840,
      citations: [
        {
          title: 'LS-4000E Commissioning Manual',
          section: '§ 3.2 Performance data',
          page: 41,
          score: 0.9,
        },
      ],
      ranAt: daysAgo(1),
    },
    {
      source: 'LS-4000E Commissioning Manual',
      difficulty: 'easy',
      question: 'What is the rated throughput at a 600 mm tray pitch?',
      expectedAnswer: '13,200 items per hour.',
      actualAnswer: 'Rated throughput is 13,200 items/hour at a 600 mm tray pitch.',
      notFound: false,
      retrievalHit: true,
      judgeVerdict: 'correct',
      judgeDetail: 'CORRECT',
      complexityTier: 'simple',
      complexityScore: 0.1,
      latencyMs: 1_620,
      citations: [
        {
          title: 'LS-4000E Commissioning Manual',
          section: '§ 3.2 Performance data',
          page: 41,
          score: 0.91,
        },
      ],
      ranAt: daysAgo(1),
    },
    {
      source: 'Induction & Sortation Control Logic',
      difficulty: 'medium',
      question: 'What happens to an oversized item longer than 800 mm?',
      expectedAnswer:
        'It is allocated two consecutive trays, and the induction controller blanks the following tray.',
      actualAnswer:
        'Items longer than 800 mm take up two trays, so the following tray gets skipped.',
      notFound: false,
      retrievalHit: true,
      judgeVerdict: 'partial',
      judgeDetail: 'PARTIAL',
      complexityTier: 'moderate',
      complexityScore: 0.31,
      latencyMs: 3_210,
      citations: [
        {
          title: 'Induction & Sortation Control Logic',
          section: '§ 7.4 Recirculation',
          page: 112,
          score: 0.86,
        },
      ],
      ranAt: daysAgo(1),
    },
    {
      source: 'Induction & Sortation Control Logic',
      difficulty: 'medium',
      question: 'What does the sorter do when a destination reports CHUTE_FULL?',
      expectedAnswer: 'The item is recirculated for one further pass.',
      actualAnswer: 'The allocator recirculates the item for another pass around the sorter.',
      notFound: false,
      retrievalHit: true,
      judgeVerdict: 'correct',
      judgeDetail: 'CORRECT',
      complexityTier: 'moderate',
      complexityScore: 0.28,
      latencyMs: 2_980,
      citations: [
        {
          title: 'Induction & Sortation Control Logic',
          section: '§ 7.4 Recirculation',
          page: 112,
          score: 0.84,
        },
      ],
      ranAt: daysAgo(1),
    },
    {
      source: 'Emergency Stop Circuits — Group Standard',
      difficulty: 'hard',
      question:
        'Trace the full restart sequence after an e-stop, including the relay settling time.',
      expectedAnswer:
        'Every actuated device must be physically reset, SAFETY_OK must hold true for 2 s continuously, and no active drive fault can be present on the carrier line.',
      actualAnswer:
        'Reset every actuated device, wait for the safety relay to settle, then confirm no drive fault before restarting.',
      notFound: false,
      retrievalHit: true,
      judgeVerdict: 'correct',
      judgeDetail: 'CORRECT',
      complexityTier: 'complex',
      complexityScore: 0.58,
      latencyMs: 5_940,
      citations: [
        {
          title: 'Emergency Stop Circuits — Group Standard',
          section: '§ 4.2 Dual-channel monitoring',
          page: 22,
          score: 0.89,
        },
      ],
      ranAt: daysAgo(1),
    },
    {
      source: 'Chute Allocation Table',
      difficulty: 'hard',
      question:
        'Compare the chute allocation table across rev E and rev F — what specifically changed?',
      expectedAnswer:
        'Rev F revised the allocation priority for oversized items and added two new chute groups introduced with the SBD retrofit.',
      actualAnswer: null,
      notFound: true,
      retrievalHit: false,
      judgeVerdict: null,
      judgeDetail: null,
      complexityTier: 'complex',
      complexityScore: 0.52,
      latencyMs: 640,
      citations: [],
      ranAt: daysAgo(1),
    },
  ],
};

/**
 * Every question set the mock offers. Matches the real service's data/eval/*.json files -
 * each entry there is a separate selectable dataset, not a single fixed set.
 */
export const RAG_EVAL_DATASETS: RagEvalDatasetInfo[] = [
  {
    id: 'rag_qa_pairs',
    documents: [
      { source: 'OPNL_B01_EN.pdf', titleHint: 'OPNL_B01', questionCount: 15 },
      { source: 'OPNL_B02_EN.pdf', titleHint: 'OPNL_B02', questionCount: 15 },
    ],
    totalQuestions: 30,
  },
  {
    id: 'rag_qa_pairs_da',
    documents: [
      { source: 'OPNL_B01_EN.pdf', titleHint: 'OPNL_B01', questionCount: 15 },
      { source: 'OPNL_B02_EN.pdf', titleHint: 'OPNL_B02', questionCount: 15 },
    ],
    totalQuestions: 30,
  },
];

export const APPROVED_TOOLS: ApprovedTool[] = [
  {
    id: 'tool-parts-db',
    server: 'beumer-parts-db',
    description: 'Fastener, bearing and spare-part lookups from the local parts database.',
    enabled: true,
    readOnly: true,
  },
  {
    id: 'tool-plc-taglist',
    server: 'plc-taglist',
    description: 'Reads the exported PLC tag list for the active project.',
    enabled: false,
    readOnly: true,
  },
];
