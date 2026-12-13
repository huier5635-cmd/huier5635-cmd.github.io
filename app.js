// ==========================================================================
// Bilingual Structured Profile Data & Interactive Renderer
// All facts, metrics, PRs, repositories, and awards verified from local records.
// ==========================================================================

const PROFILE_DATA = {
  zh: {
    pageTitle: "李奥科 (Aoke Li) — AI Infra · 异构算子优化 · 多智能体强化学习",
    brandName: "李奥科 · Aoke Li",
    nav: {
      about: "教育与方向",
      projects: "核心项目",
      oss: "开源贡献",
      awards: "荣誉与战绩",
      skills: "技术栈",
      print: "导出 PDF",
      langLabel: "EN"
    },
    hero: {
      eyebrow: "浙江大学 2023级本科 · 2027级人工智能硕士拟录取",
      name: "李奥科",
      enName: "Aoke Li",
      subtitle: "AI Systems & 推理/算子优化工程师 · 异步多智能体强化学习（MARL）与可信 Agent 研究者",
      bio: "浙江大学海洋学院海洋工程与技术专业本科生（专业排名 <strong>3/71</strong>，学年 GPA <strong>4.15</strong>，辅修 <strong>AI+X</strong>），已推免拟录取为浙江大学 2027 级人工智能硕士研究生。长期深耕<strong>昇腾 Ascend NPU / 国产 GPU 大模型推理与底层算子极限优化</strong>、<strong>异步多智能体强化学习信用分配理论</strong>以及<strong>安全边界 AI Agent 与高性能组合优化</strong>，具备从底层硬件微架构（Cube/Vector 流水、HCCS 双芯通信、Triton-Ascend/Ascend C）到顶会算法建模与端到端工程交付的全栈实战能力。",
      btnGithub: "GitHub @huier5635-cmd",
      btnGitcode: "GitCode @huier325",
      btnEmail: "3230105635@zju.edu.cn",
      copiedToast: "已复制邮箱：3230105635@zju.edu.cn",
      meta: [
        "浙江大学 · 杭州 / 舟山",
        "海工本科 (2023–2027) → AI 硕士 (2027 级)",
        "主力方向：AI Infra / MARL / AI Agent",
        "常用 ID：huier325 · huier5635-cmd · 和光"
      ],
      kpis: [
        { value: "3 / 71", accent: "", label: "浙江大学本科专业 & 综合排名（Top 4.2%，GPA 4.15）" },
        { value: "2.98×", accent: "/ 48.46×", label: "昇腾 A3 大模型单并发加速 / 稀疏算子相对 torch_npu 加速" },
        { value: "#18", accent: "/ 1,007", label: "2026 Universal Cup 全球 Top 1.8% · 华为双赛正式获奖" },
        { value: "15+", accent: "PRs / Repos", label: "Ascend/model-agent · cann/ops-sparse · ANOLISA 等开源贡献" }
      ]
    },
    sections: {
      edu: { title: "教育背景与研究方向", note: "物理系统直觉 × 底层算力系统 × 强化学习与智能体" },
      projects: { title: "核心项目与工程实绩", note: "所有数据均为真机实测、官方评测或公开提交可核验记录" },
      oss: { title: "可核验开源贡献与代码仓", note: "点击链接可直接审查 PR 与源码质量" },
      awards: { title: "奖项荣誉与代表性榜单战绩", note: "严格区分已获官方奖项与公开评测榜单里程碑" },
      skills: { title: "技术栈与工程能力矩阵", note: "覆盖底层芯片核开发、推理引擎、理论建模与验证交付" }
    },
    education: [
      {
        upcoming: true,
        school: "浙江大学（Zhejiang University）· 海洋学院",
        period: "2027.09 – 预计",
        degree: "人工智能 · 工学硕士研究生（推免拟录取）",
        desc: "推免复试总分 90，拟选导师马东方教授。研究聚焦具身智能与无人系统智能决策、多智能体协同强化学习以及高效 AI 推理系统。"
      },
      {
        upcoming: false,
        school: "浙江大学（Zhejiang University）· 海洋学院",
        period: "2023.09 – 2027.06",
        degree: "海洋工程与技术（海洋装备与无人系统方向）· 工学学士 ｜ 辅修 AI+X",
        desc: "专业成绩排名 3/71、综合考评排名 3/71（前 4.2%），学年 GPA 4.15，43 门必修课全部通过；CET-6 530。获国家励志奖学金、东方电缆海洋创新奖学金；完成光纤 SPR 盐度传感器 SRTP 科研并推进异步 MARL 信用分配毕设与顶会手稿。"
      }
    ],
    eduStats: [
      { k: "学业排名 / GPA", v: "3/71 (Top 4.2%) · 4.15" },
      { k: "跨学科培养", v: "海工无人系统 + AI+X 辅修" },
      { k: "科研主线", v: "PE-Span-HAPPO · SRTP 已结项" },
      { k: "英语与写作", v: "CET-6 530 · LaTeX 顶会手稿" }
    ],
    interests: [
      {
        title: "AI Infra 与异构芯片推理/算子优化",
        desc: "专注华为昇腾 Atlas A3 (910C) / 910B / 950 及国产 GPU（摩尔线程 MTT S5000、沐曦 C500），精通 vLLM-Ascend、NPUGraph、Ascend C 与 Triton-Ascend 全栈无损加速。"
      },
      {
        title: "异步多智能体强化学习（MARL）",
        desc: "研究离散事件异构系统（如自动化集装箱码头、多单元机器人）中的异步信用分配、轮询不变性理论与低方差策略梯度估计。"
      },
      {
        title: "安全边界 AI Agent 与长程证据记忆",
        desc: "构建具备形式化门禁、因果可追溯审计链与可验证证据检索能力的专业领域智能体，落地于应急分诊、化工控制回路与代码仓理解。"
      },
      {
        title: "组合优化、科学计算与高性能算法",
        desc: "擅长 C++17 / Rust (SSE2 SIMD) 极致算法工程，覆盖量子退火启发译码（QAIA）、大规模内核图在线调度、因果运筹拼车与嵌入式寻峰控制。"
      }
    ],
    filters: [
      { id: "all", label: "全部项目" },
      { id: "infra", label: "AI Infra & 推理优化" },
      { id: "kernel", label: "底层算子与国产算力" },
      { id: "research", label: "学术科研" },
      { id: "agent", label: "AI Agent 与开源" },
      { id: "algo", label: "算法与运筹竞赛" }
    ],
    projects: [
      {
        id: "jev-decision-opt",
        featured: true,
        category: "infra",
        badge: "AI Infra · 开源 PR",
        badgeClass: "badge-infra",
        title: "昇腾 Jev 开源决策模型双架构极限调优（Clef-Omni 30B-A3B & Sieve-31B-v3）",
        date: "2026.11",
        context: "Atlas A3 单卡双芯 (TP=2) · vLLM-Ascend · 原生 BF16 无损 · EvalScope 全量评测",
        metrics: [
          { k: "Clef-Omni S1 P95", v: "123.8 → 43.9 ms (2.82×)" },
          { k: "Clef-Omni 持续吞吐", v: "40,411 tok/s · 95.30 dec/s" },
          { k: "Sieve-31B S1 P95", v: "282.9 → 95.0 ms (2.98×)" },
          { k: "Sieve-31B 持续吞吐", v: "7,001.8 tok/s (94.6% ≥95% AICore)" }
        ],
        bullets: [
          "<strong>引擎与显存架构重构：</strong>以 <code>InprocClient</code> 重构进程内推理路径，根治 <code>SpinCondition</code> 忙等待导致的 Python GIL 饥饿；利用决策任务纯 Prefill 特性设计 Zero-KV 显存预算，单卡净释放 <strong>18+ GiB HBM</strong>，支撑 68K/72K token 宏批调度与孤儿感知波次续充。",
          "<strong>计算图与自研 Triton-Ascend 算子：</strong>将 48/60 层 <code>FA_v3</code> 与决策头纳入单片 <code>NPUGraph</code>（原创 <code>8 mod 16</code> 反对齐 Cube 分块桶）；采用 <code>FRACTAL_NZ</code> 双向 P2P 重叠通信与计算，自研单头持久 2D-DMA 融合核分别节省 <strong>19.5 / 36.2 ms/step</strong>，并在 Sieve-31B 末层实施 K-only 99.7% 比特等价剪枝。",
          "<strong>严格原生 BF16 零精度损认证：</strong><code>Clef-Omni</code> 在 OpenDecisions（2,352 题）达 <strong>74.66% (+0.30pp)</strong>、ERQA（400 多模态题）达 <strong>46.75% (+1.00pp)</strong> 全面反超基线；<code>Sieve-31B-v3</code> OpenDecisions 达 <strong>89.33%</strong>，Host PSS 稳定在 10.4–13.0 GiB 沙箱预算内。"
        ],
        tags: ["vLLM-Ascend", "Ascend 910C", "Triton-Ascend", "NPUGraph", "FRACTAL_NZ", "MoE"],
        links: [
          { label: "Ascend/model-agent PR #5353 (Clef-Omni)", url: "https://gitcode.com/Ascend/model-agent/pull/5353" },
          { label: "Ascend/model-agent PR #5354 (Sieve-31B)", url: "https://gitcode.com/Ascend/model-agent/pull/5354" }
        ]
      },
      {
        id: "lingbot-qwen-a3",
        featured: true,
        category: "infra",
        badge: "AI Infra · 多模态/长上下文",
        badgeClass: "badge-infra",
        title: "LingBot-Video-30B-A3B 视频生成与 Qwen3.6-35B-A3B 长上下文昇腾 A3 优化",
        date: "2026.11 – 2026.12",
        context: "Atlas A3 (TP=2) · vLLM-Omni / vLLM-Ascend · 纯无损原生权重 · AgentX 多轮压测",
        metrics: [
          { k: "LingBot-Video E2E", v: "~135s → 47.27s (~2.86×)" },
          { k: "VBench-1.0-mini 精度差", v: "-0.041% (29/29 零报错)" },
          { k: "Qwen3.6 GSM8K-1319", v: "90.37% · 187.6s 完成" },
          { k: "AgentX 前缀缓存命中", v: "71.53% (256K 上下文)" }
        ],
        bullets: [
          "<strong>视频生成双芯无损加速（LingBot-Video-MoE-DMD-30B-A3B）：</strong>在严格零量化、零跳步、零近似稀疏约束下，构建 2 进程原生 <code>HCCL TP=2</code> + 5 个 P=40 持久化 Triton-Ascend 融合核 + <code>S%256</code> 零掩码精确代数去填充 FlashAttention + 双进程空间切分 FP32 VAE，将标准 <code>832×480×121f</code> 端到端耗时压至 <strong>47.27s</strong>，同用例 5 轮 <code>mp4_sha256</code> 100% 一致。",
          "<strong>长上下文多轮会话推理（Qwen3.6-35B-A3B-w8a8）：</strong>在昇腾 A3 上攻克 CANN 算子库与 HCCL 并发故障，实现 256K 上下文部署与自定义 GDN/Mamba/MoE/Sampler 融合优化；官方全量 GSM8K-1319 实测 <strong>90.37%</strong>（远超 88% 门禁）、0 报错、187.6s 完赛，并建立 AgentX 多轮延迟分解基准。"
        ],
        tags: ["vLLM-Omni", "HCCL TP=2", "Triton-Ascend", "FlashAttention", "Diffusion", "256K Context"],
        links: [
          { label: "GitCode @huier325", url: "https://gitcode.com/huier325" }
        ]
      },
      {
        id: "ascendc-kernels",
        featured: true,
        category: "kernel",
        badge: "底层算子 · 决赛获奖 & PR",
        badgeClass: "badge-kernel",
        title: "昇腾 Ascend C 高性能算子全栈研发（aclsparseAxpyi / CANN 决赛 / 石化杯 14 题）",
        date: "2026.10 – 2026.12",
        context: "Ascend 910B / 910C (Atlas A3) / Ascend 950 模拟器 · CANN 9.x · Ascend C",
        metrics: [
          { k: "aclsparseAxpyi 相对 torch_npu", v: "最高 48.46× (MTE3 95.2%)" },
          { k: "910C + 950 全量验证", v: "150 / 150 用例全通过" },
          { k: "CANN 杭厦决赛", v: "三等奖 · 点 4 降耗 32.9%" },
          { k: "石化 AI 算子赛", v: "14 / 14 AC · 曾登总榜 #1" }
        ],
        bullets: [
          "<strong>稀疏算子主仓 PR（<code>aclsparseAxpyi</code>）：</strong>面向 Atlas A3 (arch22) 与 Ascend 950 周期级模拟器 (arch35) 设计无撕裂跨核 32B Cache-Line 并发防冲突机制与 3 级全异步硬件流水，相对同机 <code>torch_npu</code> 最高提速 <strong>48.46×</strong>（FP32）/ <strong>12.7×</strong>（FP16/BF16），<code>msprof</code> 实测 MTE3 管线利用率达 <strong>95.2%</strong> 硬件极限、40MB L2 带宽 3.5+ TB/s。",
          "<strong>CANN 算子挑战赛杭厦赛区决赛三等奖（<code>GroupedMatmulPerTokenQuant</code>）：</strong>使用 Ascend C 实现 MoE INT8 分组矩阵乘与逐 token/逐通道反量化，攻克极偏斜专家、奇数维尾块与空专家调度，正式评测 60.72 分，公开点 4 从 36.64 μs 降至 <strong>24.59 μs (-32.9%)</strong>。",
          "<strong>第二届石化 AI 大赛算子赛道（14 题全 AC）：</strong>覆盖分子近邻搜索（<code>NeighborListPbcFixedK</code>）、图消息传递（<code>MeshEdgeMessagePassing</code>）、3D 复数 FFT（<code>FFT3DBatchComplex</code>）、球谐函数与 FP16 Cube SGEMM 等 14 道科学计算算子，队伍「和光667」总榜曾居 <strong>Rank #1 / Top 2</strong>，多题刷出全场 <code>TBest</code>。"
        ],
        tags: ["Ascend C", "CANN", "msprof", "Cube/Vector 流水", "Ascend 950", "科学计算算子"],
        links: [
          { label: "cann/ops-sparse PR #567", url: "https://gitcode.com/cann/ops-sparse/pull/567" },
          { label: "设计文档 PR #3874", url: "https://gitcode.com/cann/cann-ops-competitions/pull/3874" },
          { label: "个人算子仓", url: "https://gitcode.com/huier325/ops-sparse" }
        ]
      },
      {
        id: "pe-span-happo",
        featured: true,
        category: "research",
        badge: "学术科研 · 顶会手稿在研",
        badgeClass: "badge-research",
        title: "PE-Span-HAPPO：面向异步多智能体策略优化的轮询不变与跨度局部信用分配",
        date: "2026.10 – 至今",
        context: "本科毕业设计 & NeurIPS/ICML 方向投稿筹备 · 自动化集装箱码头异构协同（岸桥-集卡-场桥）",
        metrics: [
          { k: "核心理论定理", v: "轮询不变性 & 延迟偏置消除" },
          { k: "预注册 10-Seed 实证", v: "20 / 27 主假设证实 (Holm)" },
          { k: "对核心基线胜率", v: "6 / 6 (vs ACAC / Mac-IAICC)" }
        ],
        bullets: [
          "<strong>问题发现与理论形式化：</strong>针对离散事件多智能体仿真中“同时间戳串行轮询”与“零时长 WAIT 延迟”引入的非物理事件，严格证明现有事件计数迹（<code>ACAC</code>）存在 <em>λ</em><sup><em>m</em>−1</sup> 轮询畸变与零时长延迟偏置，而 <code>HAPPO</code> 同事件修正退化为零、全视界重加权存在指数级方差爆炸。",
          "<strong>原创算法（Epoch-Symmetric <code>PE-Span-HAPPO</code>）：</strong>将无参物理纪元迹（仅在物理时间推进时衰减）与承诺跨度 [<em>k</em><sub>start</sub>(<em>k</em>), <em>k</em><sub>span</sub>(<em>k</em>, <em>i</em>)) 内的顺序队友重加权耦合，零新增网络参数；证明了同时间戳并发条件下的全智能体顺序 Actor 更新不变性、裁剪权重方差有界性与中心化理想代理性能差界。",
          "<strong>严谨预注册实证与边界审计：</strong>跨 6 轮预注册实验（4 个异构调度基准 + 1 个公开基准，每组 10 个独立新种子），最终算法 14/17 主假设通过 Holm 校正，对 <code>ACAC</code> / <code>Epoch-ACAC</code> / <code>Mac-IAICC</code> 达 6/6 全胜，同时诚实审计了短决策截断误差与无零时长事件基准的适用边界。"
        ],
        tags: ["Async MARL", "Credit Assignment", "HAPPO", "Discrete-Event Sim", "PyTorch", "LaTeX"],
        links: []
      },
      {
        id: "ucup-qaia-ldpc",
        featured: true,
        category: "algo",
        badge: "国际算法赛 · 全球 Top 1.8%",
        badgeClass: "badge-algo",
        title: "2026 Universal Cup 华为冬季挑战赛：基于深度展开 QAIA 的 LDPC 量子启发译码器",
        date: "2026.12",
        context: "Problem A (UC26WC1) · 纯单文件无依赖 Rust (SSE2 4-lane SIMD) · 12/12 Accepted",
        metrics: [
          { k: "初赛全球排名", v: "#18 / 1,007 (Top 1.8%)" },
          { k: "正式评测总分", v: "2,389,738 (12/12 AC)" },
          { k: "约束合规", v: "T ≤ 50 层 · 6 独立轨 · 100% Hx=0" }
        ],
        bullets: [
          "<strong>4-PAM 精确成对 Ising 哈密顿量反演：</strong>直接从逐比特信道 LLR 与 SNR 逆推格雷码 4-PAM/16-QAM 精确双比特联合哈密顿量（附非 4-PAM 信道自洽回退），并在系统信息位基下保证 100% 码字满足校验约束 <code>Hx = 0</code>。",
          "<strong>分码率深度展开 QAIA 引擎：</strong>在零 BP/Min-Sum/OSD 的严格赛规下，高码率（<em>R</em> = 2/3, 3/4）构建辛动量深度展开 SB/SimCIM 动力学系统；低码率（<em>R</em> = 1/2）自研变分符号对 LQA（2-qubit 规范参数 + 图着色 Nesterov 退火 + 单轨多发 Zeeman 重启），末层衔接 11-qubit 纠缠块 LQA 与最小填充树宽精确量子电路收缩（<code>CL50</code>）。",
          "<strong>极致 Rust SIMD 工程：</strong>单文件零外部 Crate，采用 <code>std::arch::x86_64</code> SSE2 4 路码字并行，在 300+ 未见随机校验矩阵集上防过拟合验证，峰值内存仅 91.3 MiB。"
        ],
        tags: ["Rust", "SSE2 SIMD", "QAIA", "Deep Unfolding", "LDPC", "Quantum-Inspired"],
        links: []
      },
      {
        id: "huawei-hec-algo40",
        featured: false,
        category: "algo",
        badge: "华为双赛 · 总决赛获奖 & Top 4",
        badgeClass: "badge-algo",
        title: "2026 华为嵌入式软件大赛（总决赛新光奖）与华为算法挑战赛第 40 期（Top 4）",
        date: "2026.11 – 2026.12",
        context: "C++17 交互式优化与大规模计算图在线调度 · 单人/队长独立攻坚",
        metrics: [
          { k: "华为嵌入式算法组", v: "总决赛新光奖 (258,093 分)" },
          { k: "自动聚焦覆盖率", v: "102 / 102 全曲线精准停靠" },
          { k: "华为算法挑战赛 40 期", v: "实时榜 Top 4 (146,851,316)" }
        ],
        bullets: [
          "<strong>2026 华为嵌入式软件大赛（智能摄像机自动聚焦）：</strong>针对低信噪比、高直流背景、多峰伪影与电机换向高罚分约束，设计多阶段自适应粗扫折返、三阶差分去曲率噪声估计与抛物线/洛伦兹/高斯三族亚像素峰形拟合，在 102 条曲线上达成 <strong>102/102 全得分</strong>，官方最高分由 21.6 万稳步提升至 <strong>258,093</strong>，斩获算法组赛道总决赛<strong>新光奖</strong>。",
          "<strong>华为算法挑战赛第 40 期（大规模推理请求内核图在线调度）：</strong>团队 <code>GT-huier325</code>，使用 C++17 构建跨设备内核图在线调度器与多阶段启发式搜索，配套 Linux <code>-Werror</code> 与 25 组极限压力悬崖回归门禁，迭代至 <code>v210</code> 达成官方 PB <strong>146,851,316 分</strong>（榜单 Top 4）。"
        ],
        tags: ["C++17", "交互式寻峰", "在线图调度", "信号处理", "Zig 交叉编译"],
        links: []
      },
      {
        id: "github-agent-oss",
        featured: false,
        category: "agent",
        badge: "AI Agent · 4 项 GitHub 开源",
        badgeClass: "badge-agent",
        title: "安全边界 AI Agent、代码库学习智能体与长程证据记忆开源生态",
        date: "2026.05 – 2026.11",
        context: "GitHub 公开原生仓库 · Python · LangGraph / Gemma-4 / SQLite WAL / Evidence-Bounded Workflow",
        metrics: [
          { k: "原生开源项目", v: "4 个独立 Python 仓库" },
          { k: "Agent Memory Full 评测", v: "9,602 / 9,602 完测 (50.23)" },
          { k: "记忆存储压缩", v: "397 → 263 MB (3,348 检索零差)" }
        ],
        bullets: [
          "<strong><code>resilience-copilot-gemma4</code>：</strong>面向灾害应急分诊的安全边界 AI 智能体，内置可复用 Python 核心、Gemma-4 演示、记忆/技能闭环、人工介入验证门禁与完整审计轨迹。",
          "<strong><code>academic-paper-workflow-skill</code> & <code>RepoMentor</code>：</strong>分别面向学术论文修订（证据约束可追溯核查、图表 QA、投稿就绪度门禁）与 GitHub 开源项目结构感知深度学习的 Agent 工作流。",
          "<strong><code>heguang-evidence-memory</code>：</strong>面向 Agent Memory Leaderboard 学术榜的保源证据记忆系统，融合词项/字符三元组/BM25/RRF 与上下文邻域检索，完成 9,602/9,602 全量长程评测（记忆治理 D 维 65.11），并优化 SQLite+WAL 峰值占用下降 33.8%。"
        ],
        tags: ["AI Agents", "LangGraph", "Gemma 4", "Agent Memory", "BM25/RRF", "AI Safety"],
        links: [
          { label: "resilience-copilot-gemma4", url: "https://github.com/huier5635-cmd/resilience-copilot-gemma4" },
          { label: "academic-paper-workflow-skill", url: "https://github.com/huier5635-cmd/academic-paper-workflow-skill" },
          { label: "RepoMentor", url: "https://github.com/huier5635-cmd/RepoMentor" },
          { label: "heguang-evidence-memory", url: "https://github.com/huier5635-cmd/heguang-evidence-memory" }
        ]
      },
      {
        id: "petrochem-pid-agent",
        featured: false,
        category: "agent",
        badge: "工业多智能体 · 队长 & 答辩",
        badgeClass: "badge-agent",
        title: "《回路诊室》：面向复杂化工过程的多智能体协作自适应 PID 诊断与整定系统",
        date: "2026.11 – 2026.12",
        context: "第二届石油和化工行业人工智能创新大赛 · 智能体赛道（和光队队长）· 入围初赛线上评审",
        metrics: [
          { k: "安全架构", v: "零停机旁路只读辅助决策" },
          { k: "覆盖装置", v: "换热网络 / 分离罐 / 精馏塔" },
          { k: "工程交付", v: "可运行工作台 + 一键冷验包" }
        ],
        bullets: [
          "<strong>“先诊断后整定”多智能体协同：</strong>针对炼化连续生产装置中调节阀卡涩/管路堵塞等隐蔽物理故障易被误判为 PID 参数失配的现场痛点，设计故障隔离诊断智能体与多工况鲁棒整定智能体协同闭环，输出带切换次序与回滚预案的工程方案。",
          "<strong>工业安全红线与资产复用：</strong>严守“绝不向 DCS 自动下发参数”的只读辅助边界，并将资深仪控专家排查经验沉淀为可跨装置复用的模块化工作台（<code>PID-Workbench</code>），完成 25 分钟初赛线上汇报与实机冷验演示。"
        ],
        tags: ["Multi-Agent", "Industrial AI", "Adaptive PID", "Fault Diagnosis", "Control Systems"],
        links: []
      },
      {
        id: "shein-f2-or",
        featured: false,
        category: "algo",
        badge: "运筹优化 · 因果 ML",
        badgeClass: "badge-algo",
        title: "SHEIN AI 创新挑战赛 F2：严格因果模容周期 GBDT 与多站动态拼车调度系统",
        date: "2026.11 – 2026.12",
        context: "「尾车账本」单人独立参赛（v1 → v35 完整交付）· 4,866 万箱全月回放零违约",
        metrics: [
          { k: "60 分钟档节省运费", v: "157.86 万元 (5.145%)" },
          { k: "单档少发车次", v: "-9,153 趟 (零箱超期)" },
          { k: "回归周九档均省", v: "4.042% (冷启动 3.778%)" },
          { k: "零误差分支定界提速", v: "2.36× (逐元 0 差异)" }
        ],
        bullets: [
          "<strong>反事实车次定价与模容周期特征：</strong>建立 48h 成熟反事实车次标注框架，将发车决策转化为期望净省费并引入等待期权安全边际；利用 <code>O(1)</code> 前缀和构造严格因果 7 日模容周期特征与零依赖纯 Python Depth-5 GBDT（266 KB JSON），配首日冷启动安全回退机制。",
          "<strong>事件驱动调度与超图精确匹配：</strong>将固定节拍升级为到货事件驱动双层早发（覆盖 2/3/4 站），结合位掩码超图 DP 求解同分钟最大权不相交发车集与 <code>O(1)</code> 数学上界零误差剪枝；通过 9/9 档官方校验、3 处 37.9 万车次因果截断零差异检验与 48/48 单元测试。"
        ],
        tags: ["Operations Research", "Causal GBDT", "Hypergraph DP", "Branch & Bound", "Python"],
        links: []
      },
      {
        id: "oss-and-domestic-gpu",
        featured: false,
        category: "kernel",
        badge: "开源社区 · 国产多芯片",
        badgeClass: "badge-kernel",
        title: "ANOLISA 开源贡献、MindStudio-Profiler C++ 化与多国产芯片算力探索",
        date: "2026.10 – 2026.12",
        context: "GitHub / GitCode / AtomGit · Ascend / 摩尔线程 MTT S5000 / 沐曦 C500",
        metrics: [
          { k: "ANOLISA 上游合并", v: "10+ PRs (含 DCO 核验)" },
          { k: "沐曦 C500 卷积→GDN", v: "预填充段加速 3.04–4.81×" },
          { k: "Ascend 社区任务", v: "msprof C++ RFC + BLAS 算子" }
        ],
        bullets: [
          "<strong>系统工具链开源贡献：</strong>向 <code>agentic-os-org/ANOLISA</code> 持续贡献并合并 10+ 上游缺陷修复与性能增强 PR（涵盖 eBPF/AgentSight 内存趋势统计、滚动窗口优化、SVG 点数预算与 CI 资源检查）；在 <code>Ascend/msprof</code> 撰写 Host CPU/Mem/Disk 解析端到端 C++ 化 RFC（<code>#269</code>）并完成 <code>aclblasGemmGroupedBatchedEx</code> A2/A3 设计与交付。",
          "<strong>国产异构算力跨平台实践：</strong>参与启元 2026 秋季赛（沐曦 C500 九齿算子优化、Gemma-4 Unified 推理引擎及 InfiniTrain 视觉训练赛道）与 DPA × 摩尔线程 MTT S5000 材料科研加速专项赛，积累跨昇腾/沐曦/摩尔线程的算子移植与性能调优经验。"
        ],
        tags: ["Open Source", "C++", "MindStudio Profiler", "MetaX C500", "MTT S5000", "FlagOS"],
        links: [
          { label: "ANOLISA PR #10104", url: "https://github.com/agentic-os-org/ANOLISA/pull/10104" },
          { label: "ANOLISA PR #10451", url: "https://github.com/agentic-os-org/ANOLISA/pull/10451" },
          { label: "Ascend/msprof #269", url: "https://gitcode.com/Ascend/msprof/issues/269" }
        ]
      },
      {
        id: "ocean-srtp-product",
        featured: false,
        category: "research",
        badge: "交叉科研 · AI 产品",
        badgeClass: "badge-research",
        title: "海洋工程交叉科研（光纤 SPR 传感 / 湿地生态 CA 模拟）与《带电出发》AI 产品",
        date: "2024 – 2026.12",
        context: "浙江大学 SRTP 结项 · 湿地遥感生态建模 · 知乎黑客松 S3 独立全栈产品",
        metrics: [
          { k: "本科 SRTP 项目", v: "顺利结项 (光纤 SPR 传感)" },
          { k: "海洋航行器大赛", v: "长三角赛区三等奖" },
          { k: "知乎黑客松 S3", v: "端侧识别 + 规则引擎上线" }
        ],
        bullets: [
          "<strong>海洋装备与生态建模研究：</strong>顺利完成本科 SRTP 项目《基于光纤表面等离子共振的高灵敏盐度传感器设计》；结合 DEM 与多期 Landsat 影像构建盐城保护区互花米草连续生物量元胞自动机（CA）模型，开展参数率定与严格验证边界审计。",
          "<strong>《带电出发》端侧 AI 合规核对产品（知乎黑客松 S3）：</strong>面向“香港西九龙高铁→深圳宝安国内航班”跨模式换乘中充电宝标准差异痛点，独立打造浏览器本机铭牌识别 + 官方航司/铁路规则校验引擎 + 带出处知乎问答草稿生成工具，并完成实物照片实测与私有在线部署。"
        ],
        tags: ["Optical SPR Sensor", "Cellular Automata", "Remote Sensing", "Web AI", "Product Engineering"],
        links: []
      }
    ],
    ossRows: [
      {
        repo: "Ascend/model-agent",
        type: "PR #5353 & #5354",
        typeClass: "",
        desc: "Atlas A3 双芯原生 BF16 推理优化（Clef-Omni 30B-A3B & Sieve-31B-v3）：Zero-KV、单片 NPUGraph、FRACTAL_NZ P2P 重叠与 Triton-Ascend 融合核",
        links: [
          { label: "PR #5353", url: "https://gitcode.com/Ascend/model-agent/pull/5353" },
          { label: "PR #5354", url: "https://gitcode.com/Ascend/model-agent/pull/5354" }
        ]
      },
      {
        repo: "cann/ops-sparse",
        type: "PR #567 / #3874",
        typeClass: "",
        desc: "aclsparseAxpyi 稀疏向量算子全栈实现（Ascend 910C + 950 模拟器 150/150 通过，最高 48.46× 加速，MTE3 95.2%）",
        links: [
          { label: "主仓 PR #567", url: "https://gitcode.com/cann/ops-sparse/pull/567" },
          { label: "设计 PR #3874", url: "https://gitcode.com/cann/cann-ops-competitions/pull/3874" }
        ]
      },
      {
        repo: "agentic-os-org/ANOLISA",
        type: "10+ Merged PRs",
        typeClass: "",
        desc: "修复并增强 AgentSight 监控、滚动窗口内存查找、计数器重置事件统计、SVG 点数预算与 CI 资源检查（均含 DCO 签署）",
        links: [
          { label: "#10104", url: "https://github.com/agentic-os-org/ANOLISA/pull/10104" },
          { label: "#10451", url: "https://github.com/agentic-os-org/ANOLISA/pull/10451" },
          { label: "#10559", url: "https://github.com/agentic-os-org/ANOLISA/pull/10559" }
        ]
      },
      {
        repo: "huier5635-cmd/resilience-copilot-gemma4",
        type: "Original Repo",
        typeClass: "repo",
        desc: "面向灾害应急分诊的安全边界 AI Agent（Gemma 4 + 记忆/技能闭环 + 验证门禁 + 审计链）",
        links: [{ label: "GitHub 仓库", url: "https://github.com/huier5635-cmd/resilience-copilot-gemma4" }]
      },
      {
        repo: "huier5635-cmd/academic-paper-workflow-skill",
        type: "Original Repo",
        typeClass: "repo",
        desc: "证据边界约束的学术手稿修订、来源溯源、图表 QA 与投稿就绪度自动化检查 Skill",
        links: [{ label: "GitHub 仓库", url: "https://github.com/huier5635-cmd/academic-paper-workflow-skill" }]
      },
      {
        repo: "huier5635-cmd/RepoMentor",
        type: "Original Repo",
        typeClass: "repo",
        desc: "结构感知的 GitHub 代码仓库深度学习智能体",
        links: [{ label: "GitHub 仓库", url: "https://github.com/huier5635-cmd/RepoMentor" }]
      },
      {
        repo: "huier5635-cmd/heguang-evidence-memory",
        type: "Original Repo",
        typeClass: "repo",
        desc: "面向 Agent Memory Leaderboard 的保源 Add/Search 证据记忆检索研究原型",
        links: [{ label: "GitHub 仓库", url: "https://github.com/huier5635-cmd/heguang-evidence-memory" }]
      },
      {
        repo: "Ascend/msprof",
        type: "RFC #269",
        typeClass: "",
        desc: "MindStudio Profiler Host CPU / Memory / Disk 采样解析与 Summary CSV 端到端 C++ 化技术方案与校验脚本",
        links: [{ label: "Issue #269", url: "https://gitcode.com/Ascend/msprof/issues/269" }]
      }
    ],
    awards: {
      officialTitle: "已获正式奖项与奖学金",
      official: [
        {
          name: "2026 华为嵌入式软件大赛（算法组赛道总决赛）",
          sub: "独立个人队 huier · 自动聚焦交互式优化算法（官方最高分 258,093，102/102 全曲线得分）",
          tier: "总决赛新光奖",
          tierClass: "tier-gold"
        },
        {
          name: "2026 CANN 算子挑战赛（杭厦赛区决赛）",
          sub: "独立个人队 和光 · GroupedMatmulPerTokenQuant Ascend C 算子（60.72 分，公开点 4 降耗 32.9%）",
          tier: "赛区决赛三等奖",
          tierClass: "tier-gold"
        },
        {
          name: "浙江大学本科荣誉与奖学金",
          sub: "专业成绩 & 综合考评 3/71（GPA 4.15）· 国家励志奖学金、东方电缆海洋创新奖学金",
          tier: "校级 / 国家级",
          tierClass: "tier-blue"
        },
        {
          name: "浙江省大学生物理创新竞赛",
          sub: "扎实数理建模与物理问题求解能力",
          tier: "省级二等奖",
          tierClass: "tier-blue"
        },
        {
          name: "第十五届全国海洋航行器设计与制作大赛",
          sub: "海洋装备与无人系统软硬件综合设计与制作",
          tier: "长三角赛区三等奖",
          tierClass: "tier-teal"
        }
      ],
      standingsTitle: "代表性国际/行业赛事榜单与里程碑",
      standings: [
        {
          name: "2026 Universal Cup Winter Challenge (Huawei)",
          sub: "Problem A (UC26WC1) QAIA + Deep Unfolding LDPC Rust SIMD 译码器，初赛总分 2,389,738（12/12 AC）",
          tier: "全球 #18 / 1,007",
          tierClass: "tier-gold"
        },
        {
          name: "第二届石油和化工行业 AI 创新大赛（双赛道）",
          sub: "算子赛道 14/14 AC（曾登总榜 #1 / Top 2，多项算子刷新 TBest）；智能体赛道《回路诊室》队长入围初赛线上评审",
          tier: "算子 Top 2 · 智体入围",
          tierClass: "tier-blue"
        },
        {
          name: "华为算法挑战赛第 40 期",
          sub: "大规模推理请求内核图在线调度难题（GT-huier325，官方 PB 146,851,316）",
          tier: "实时榜 Top 4",
          tierClass: "tier-blue"
        },
        {
          name: "昇腾 Jev 开源决策模型调优赛",
          sub: "Clef-Omni (2.82×) & Sieve-31B-v3 (2.98×) 原生 BF16 全量无损优化，双模型社区 PR 提交",
          tier: "双模型 2.8–3.0× 加速",
          tierClass: "tier-teal"
        },
        {
          name: "太乙 Agentic OS 开源贡献赛",
          sub: "ANOLISA 仓库持续贡献 10+ 合并 PR 并获平台官方评估激励",
          tier: "开源贡献认证",
          tierClass: "tier-teal"
        }
      ]
    },
    skills: [
      {
        title: "AI Infra & 异构芯片",
        items: ["Ascend C", "Triton-Ascend", "vLLM-Ascend", "vLLM-Omni", "CANN 9.x", "NPUGraph / ACLGraph", "HCCL / P2P", "msprof 性能分析", "PyTorch-NPU", "MetaX / MTT GPU"]
      },
      {
        title: "编程语言与高性能计算",
        items: ["Python", "C++17 / C++20", "Rust (SSE2 SIMD)", "CUDA / Triton", "Bash / PowerShell", "Linux 系统调优", "CMake / Ninja", "SQLite / WAL"]
      },
      {
        title: "AI 算法与科研方向",
        items: ["Multi-Agent RL", "HAPPO / PPO / ACAC", "LLM & Diffusion 推理", "AI Agents / LangGraph", "RAG & 证据记忆", "Causal GBDT", "组合优化 / 分支定界", "QAIA / Deep Unfolding"]
      },
      {
        title: "工程规范与验证纪律",
        items: ["精确数值门禁 (Golden)", "ABBA 隔离基准测试", "截断因果零泄漏验证", "Git / PR / DCO 协作", "EvalScope / VBench", "LaTeX 顶会论文写作"]
      }
    ],
    footer: {
      left: "© 2026 李奥科 (Aoke Li) · 浙江大学",
      right: "面向 Mentor 评审构建 · 所有指标与链接均基于真实工程与公开提交 · 更新于 2026.12"
    }
  },

  en: {
    pageTitle: "Aoke Li (李奥科) — AI Systems · NPU/GPU Kernels · Asynchronous MARL",
    brandName: "Aoke Li · 李奥科",
    nav: {
      about: "Education",
      projects: "Projects",
      oss: "Open Source",
      awards: "Honors",
      skills: "Skills",
      print: "Export PDF",
      langLabel: "中文"
    },
    hero: {
      eyebrow: "Zhejiang University B.Eng. (2023–2027) · Incoming M.Eng. in AI (2027)",
      name: "Aoke Li",
      enName: "李奥科",
      subtitle: "AI Systems & Kernel/Inference Optimization Engineer · Asynchronous MARL & Safety-Bounded Agent Researcher",
      bio: "Undergraduate in Ocean Engineering & Technology (Unmanned Systems track, Minor in <strong>AI+X</strong>) at Zhejiang University, ranked <strong>3/71</strong> (Top 4.2%, GPA <strong>4.15</strong>), admitted via recommendation to ZJU's 2027 M.Eng. program in Artificial Intelligence. My work spans <strong>lossless LLM/multimodal inference & Ascend C / Triton-Ascend kernel optimization</strong>, <strong>polling-invariant credit assignment in asynchronous MARL</strong>, and <strong>safety-bounded AI agents & high-performance combinatorial optimization</strong>.",
      btnGithub: "GitHub @huier5635-cmd",
      btnGitcode: "GitCode @huier325",
      btnEmail: "3230105635@zju.edu.cn",
      copiedToast: "Email copied: 3230105635@zju.edu.cn",
      meta: [
        "Zhejiang University · Hangzhou / Zhoushan, China",
        "B.Eng. Ocean Eng. (2023–2027) → M.Eng. AI (2027)",
        "Focus: AI Infra · MARL · Safety-Bounded Agents",
        "Handles: huier325 · huier5635-cmd · Heguang"
      ],
      kpis: [
        { value: "3 / 71", accent: "", label: "Academic & Comprehensive Rank at ZJU (Top 4.2%, GPA 4.15)" },
        { value: "2.98×", accent: "/ 48.46×", label: "Atlas A3 LLM Single-Req Speedup / Sparse Kernel vs. torch_npu" },
        { value: "#18", accent: "/ 1,007", label: "Universal Cup Winter 2026 (Top 1.8%) · Dual Huawei Awards" },
        { value: "15+", accent: "PRs / Repos", label: "Contributions to Ascend/model-agent, cann/ops-sparse & ANOLISA" }
      ]
    },
    sections: {
      edu: { title: "Education & Research Interests", note: "Physical systems intuition × hardware-aware AI systems × RL theory" },
      projects: { title: "Selected Projects & Engineering Impact", note: "Every metric is backed by hardware profiling, official evaluation, or public PRs" },
      oss: { title: "Verifiable Open-Source Contributions", note: "Direct links to upstream pull requests and public repositories" },
      awards: { title: "Honors, Awards & Competitive Standings", note: "Distinguishing formal awards from verified leaderboard milestones" },
      skills: { title: "Technical Stack & Engineering Discipline", note: "Full-stack execution from NPU/SIMD microarchitecture to research manuscripts" }
    },
    education: [
      {
        upcoming: true,
        school: "Zhejiang University · Ocean College",
        period: "Sep 2027 – Expected",
        degree: "M.Eng. in Artificial Intelligence (Recommended Admission)",
        desc: "Admitted with 90/100 graduate admission score (prospective advisor: Prof. Dongfang Ma). Focusing on embodied AI, multi-agent coordination, and efficient AI inference systems."
      },
      {
        upcoming: false,
        school: "Zhejiang University · Ocean College",
        period: "Sep 2023 – Jun 2027",
        degree: "B.Eng. in Ocean Engineering & Technology (Unmanned Systems) · Minor in AI+X",
        desc: "Ranked 3/71 in both major GPA and comprehensive evaluation (Top 4.2%, Annual GPA 4.15, 43/43 required courses passed, CET-6 530). Recipient of National Encouragement Scholarship & Orient Cable Ocean Innovation Scholarship."
      }
    ],
    eduStats: [
      { k: "Academic Standing", v: "Rank 3/71 (Top 4.2%) · GPA 4.15" },
      { k: "Interdisciplinary Track", v: "Unmanned Systems + AI+X Minor" },
      { k: "Research Pipeline", v: "PE-Span-HAPPO · SRTP Done" },
      { k: "English & Writing", v: "CET-6 530 · LaTeX Manuscript" }
    ],
    interests: [
      {
        title: "AI Infra & Heterogeneous NPU/GPU Optimization",
        desc: "End-to-end lossless acceleration on Huawei Ascend Atlas A3 (910C) / 910B / 950 and domestic GPUs (Moore Threads MTT S5000, MetaX C500) using vLLM-Ascend, NPUGraph, Ascend C, and Triton-Ascend."
      },
      {
        title: "Asynchronous Multi-Agent Reinforcement Learning",
        desc: "Polling-invariant credit assignment, low-variance sequential policy optimization, and discrete-event coordination for heterogeneous physical systems (container terminals & robotic cells)."
      },
      {
        title: "Safety-Bounded AI Agents & Evidence Memory",
        desc: "Designing verifiable, audit-traced AI agents with strict validation gates and source-preserving long-term memory for disaster triage, industrial PID control, and repository comprehension."
      },
      {
        title: "Combinatorial Optimization & Scientific Computing",
        desc: "High-performance C++17 and Rust (SSE2 SIMD) algorithms spanning quantum-annealing-inspired LDPC decoding, online compute-graph scheduling, and causal operations research."
      }
    ],
    filters: [
      { id: "all", label: "All" },
      { id: "infra", label: "AI Infra & Inference" },
      { id: "kernel", label: "Kernels & Domestic Chips" },
      { id: "research", label: "Academic Research" },
      { id: "agent", label: "AI Agents & OSS" },
      { id: "algo", label: "Algorithms & OR" }
    ],
    projects: [
      {
        id: "jev-decision-opt",
        featured: true,
        category: "infra",
        badge: "AI Infra · Upstream PRs",
        badgeClass: "badge-infra",
        title: "Lossless BF16 Inference Optimization for Clef-Omni (30B-A3B MoE) & Sieve-31B-v3 on Atlas A3",
        date: "Nov 2026",
        context: "Atlas A3 Dual-Die (TP=2) · vLLM-Ascend · Native BF16 · Full EvalScope Certification",
        metrics: [
          { k: "Clef-Omni S1 P95", v: "123.8 → 43.9 ms (2.82×)" },
          { k: "Clef-Omni Throughput", v: "40,411 tok/s · 95.30 dec/s" },
          { k: "Sieve-31B S1 P95", v: "282.9 → 95.0 ms (2.98×)" },
          { k: "Sieve-31B Sustained", v: "7,001.8 tok/s (94.6% ≥95% AICore)" }
        ],
        bullets: [
          "<strong>Engine & Memory Re-architecture:</strong> Built an in-process <code>InprocClient</code> eliminating <code>SpinCondition</code> GIL starvation; leveraged pure-prefill decision semantics for Zero-KV memory budgeting, reclaiming <strong>18+ GiB HBM</strong> to unlock 68K/72K token macro-batches.",
          "<strong>Graph Capture & Custom Triton-Ascend Kernels:</strong> Captured 48/60 layers of <code>FA_v3</code> plus decision readout into monolithic <code>NPUGraph</code> buckets (with an anti-aligned <code>8 mod 16</code> DaVinci Cube tiling schedule), overlapped <code>FRACTAL_NZ</code> bidirectional P2P with compute, wrote persistent 2D-DMA Triton kernels saving <strong>19.5 / 36.2 ms/step</strong>, and pruned 99.7% redundant final-layer tokens bit-equivalently.",
          "<strong>Lossless Accuracy Verification:</strong> <code>Clef-Omni</code> surpassed baseline on both OpenDecisions (2,352 tasks: <strong>74.66%, +0.30pp</strong>) and multimodal ERQA (400 tasks: <strong>46.75%, +1.00pp</strong>); <code>Sieve-31B-v3</code> achieved <strong>89.33%</strong> on OpenDecisions within 10.4–13.0 GiB host PSS."
        ],
        tags: ["vLLM-Ascend", "Ascend 910C", "Triton-Ascend", "NPUGraph", "FRACTAL_NZ", "MoE"],
        links: [
          { label: "Ascend/model-agent PR #5353 (Clef-Omni)", url: "https://gitcode.com/Ascend/model-agent/pull/5353" },
          { label: "Ascend/model-agent PR #5354 (Sieve-31B)", url: "https://gitcode.com/Ascend/model-agent/pull/5354" }
        ]
      },
      {
        id: "lingbot-qwen-a3",
        featured: true,
        category: "infra",
        badge: "AI Infra · Video & 256K LLM",
        badgeClass: "badge-infra",
        title: "LingBot-Video-30B-A3B Diffusion & Qwen3.6-35B-A3B Long-Context Optimization on Ascend A3",
        date: "Nov – Dec 2026",
        context: "Atlas A3 (TP=2) · vLLM-Omni / vLLM-Ascend · Strict Lossless Weights · AgentX Multi-Turn",
        metrics: [
          { k: "LingBot-Video E2E", v: "~135s → 47.27s (~2.86×)" },
          { k: "VBench-1.0-mini Delta", v: "-0.041% (29/29 zero-error)" },
          { k: "Qwen3.6 GSM8K-1319", v: "90.37% in 187.6s" },
          { k: "Prefix Cache Hit Rate", v: "71.53% (256K context)" }
        ],
        bullets: [
          "<strong>Lossless Video Diffusion (LingBot-Video-MoE-DMD-30B-A3B):</strong> Built a 2-process native <code>HCCL TP=2</code> runtime with 5 persistent P=40 Triton-Ascend fused kernels, zero-mask algebraic unpadding FlashAttention, and spatially sharded FP32 VAE — accelerating <code>832×480×121f</code> generation to <strong>47.27s</strong> with 100% deterministic <code>mp4_sha256</code> across 5 repeats.",
          "<strong>Long-Context Multi-Turn LLM (Qwen3.6-35B-A3B-w8a8):</strong> Deployed 256K-context TP=2 serving on Atlas A3 with fused GDN/Mamba/MoE/Sampler optimizations, reaching <strong>90.37%</strong> on full GSM8K-1319 in 187.6s (zero errors) and 71.53% prefix cache hit rate under AgentX multi-turn replay."
        ],
        tags: ["vLLM-Omni", "HCCL TP=2", "Triton-Ascend", "FlashAttention", "Diffusion", "256K Context"],
        links: [
          { label: "GitCode @huier325", url: "https://gitcode.com/huier325" }
        ]
      },
      {
        id: "ascendc-kernels",
        featured: true,
        category: "kernel",
        badge: "NPU Kernels · Award & PR",
        badgeClass: "badge-kernel",
        title: "Ascend C High-Performance Kernels (aclsparseAxpyi / CANN Finals / PetroChem 14-Op Suite)",
        date: "Oct – Dec 2026",
        context: "Ascend 910B / 910C (Atlas A3) / Ascend 950 Camodel · CANN 9.x · Ascend C",
        metrics: [
          { k: "aclsparseAxpyi vs torch_npu", v: "Up to 48.46× (95.2% MTE3)" },
          { k: "910C + 950 Verification", v: "150 / 150 Tests Passed" },
          { k: "CANN Regional Finals", v: "3rd Prize (-32.9% on Case 4)" },
          { k: "PetroChem AI 14 Ops", v: "14 / 14 AC · Reached Rank #1" }
        ],
        bullets: [
          "<strong>Upstream Sparse Kernel (<code>aclsparseAxpyi</code>):</strong> Designed cross-core 32B cache-line tear-free concurrency and 3-stage asynchronous pipelines verified on both Atlas A3 hardware and Ascend 950 cycle-accurate simulator (150/150 pass), achieving up to <strong>48.46×</strong> speedup over <code>torch_npu</code> and <strong>95.2% MTE3</strong> pipe saturation.",
          "<strong>CANN Operator Challenge Finals (3rd Prize):</strong> Engineered <code>GroupedMatmulPerTokenQuant</code> in Ascend C for skewed MoE routing, odd-dimension tails, and zero-row experts; cut Case 4 latency from 36.64 μs to <strong>24.59 μs (-32.9%)</strong>.",
          "<strong>2nd PetroChem AI Operator Track (14/14 AC):</strong> Hand-tuned 14 scientific computing Ascend C kernels (PBC neighbor lists, mesh message passing, 3D complex FFT, spherical harmonics, FP16 Cube SGEMM), reaching <strong>Rank #1 / Top 2</strong> overall with multiple <code>TBest</code> records."
        ],
        tags: ["Ascend C", "CANN", "msprof", "Cube/Vector Pipeline", "Ascend 950", "HPC"],
        links: [
          { label: "cann/ops-sparse PR #567", url: "https://gitcode.com/cann/ops-sparse/pull/567" },
          { label: "Design Doc PR #3874", url: "https://gitcode.com/cann/cann-ops-competitions/pull/3874" },
          { label: "ops-sparse Fork", url: "https://gitcode.com/huier325/ops-sparse" }
        ]
      },
      {
        id: "pe-span-happo",
        featured: true,
        category: "research",
        badge: "Research · Manuscript in Prep",
        badgeClass: "badge-research",
        title: "PE-Span-HAPPO: Polling-Invariant, Span-Local Credit Assignment for Asynchronous MARL",
        date: "Oct 2026 – Present",
        context: "B.Eng. Thesis & NeurIPS/ICML-Target Manuscript · Heterogeneous Automated Container Terminals",
        metrics: [
          { k: "Theory", v: "Polling Invariance & Deferral-Bias Proof" },
          { k: "Pre-Registered 10-Seed", v: "20 / 27 Primary Hypotheses Confirmed" },
          { k: "vs. ACAC / Mac-IAICC", v: "6 / 6 Wins (Holm-Corrected)" }
        ],
        bullets: [
          "<strong>Failure Characterization:</strong> Formalized polling-order invariance in polled discrete-event multi-agent simulators, proving that event-count advantage traces (<code>ACAC</code>) suffer <em>λ</em><sup><em>m</em>−1</sup> credit attenuation and zero-duration deferral bias, while <code>HAPPO</code>'s same-event correction vanishes when |<em>S<sub>k</sub></em>| = 1.",
          "<strong>Method & Theoretical Guarantees:</strong> Proposed parameter-free epoch-symmetric <code>PE-Span-HAPPO</code>, coupling physical-epoch traces with sequential teammate importance reweighting over each decision's commitment span [<em>k</em><sub>start</sub>(<em>k</em>), <em>k</em><sub>span</sub>(<em>k</em>, <em>i</em>)); proved sequential actor-update invariance, bounded clipped variance, and a centered surrogate performance-difference bound.",
          "<strong>Pre-Registered Empirical Validation:</strong> Across six pre-registered 10-seed rounds on four scheduling benchmarks and one public benchmark, confirmed 20/27 Holm-corrected hypotheses (14/17 for the final method, 6/6 vs. ACAC, Epoch-ACAC, and Mac-IAICC), alongside transparent audits of failure boundaries."
        ],
        tags: ["Async MARL", "Credit Assignment", "HAPPO", "Discrete-Event Sim", "PyTorch", "LaTeX"],
        links: []
      },
      {
        id: "ucup-qaia-ldpc",
        featured: true,
        category: "algo",
        badge: "International · Top 1.8%",
        badgeClass: "badge-algo",
        title: "2026 Universal Cup Winter Challenge (Huawei): Deep-Unfolded QAIA LDPC Decoder",
        date: "Dec 2026",
        context: "Problem A (UC26WC1) · Standalone Zero-Crate Rust (SSE2 4-Lane SIMD) · 12/12 Accepted",
        metrics: [
          { k: "Global Preliminary Rank", v: "#18 / 1,007 (Top 1.8%)" },
          { k: "Live Score", v: "2,389,738 (12/12 Accepted)" },
          { k: "Strict Compliance", v: "T ≤ 50 Layers · 6 Trails · 100% Hx=0" }
        ],
        bullets: [
          "<strong>Exact 4-PAM Pairwise Ising Hamiltonian Recovery:</strong> Analytically inverted bit-wise LLRs & SNR to recover the exact joint 2-qubit Gray-4-PAM Hamiltonian (with automatic BPSK fallback), operating in the systematic information-spin basis for guaranteed <code>Hx = 0</code>.",
          "<strong>Rate-Specialized Deep-Unfolded QAIA:</strong> Built symplectic Deep-Unfolded SB/SimCIM for high-rate codes (<em>R</em> = 2/3, 3/4) and variational 2-qubit Symbol-Pair LQA with Nesterov cooling for <em>R</em> = 1/2, capped by an 11-qubit entangled block-LQA tail and exact min-fill treewidth quantum circuit contraction (<code>CL50</code>) with zero BP/Min-Sum/OSD.",
          "<strong>SIMD Rust Engineering:</strong> Single-file Rust using SSE2 4-codeword vector lanes, validated against 300+ unseen random LDPC matrices with peak memory at 91.3 MiB."
        ],
        tags: ["Rust", "SSE2 SIMD", "QAIA", "Deep Unfolding", "LDPC", "Quantum-Inspired"],
        links: []
      },
      {
        id: "huawei-hec-algo40",
        featured: false,
        category: "algo",
        badge: "Huawei Contests · Award & Top 4",
        badgeClass: "badge-algo",
        title: "2026 Huawei Embedded Software Challenge (Finals Award) & Huawei Algorithm Challenge #40",
        date: "Nov – Dec 2026",
        context: "C++17 Interactive Search & Online Compute-Graph Scheduling",
        metrics: [
          { k: "Huawei HEC Finals", v: "New Light Award (258,093 pts)" },
          { k: "Autofocus Coverage", v: "102 / 102 Curves Scored" },
          { k: "Huawei Algo #40", v: "Top 4 Live (146,851,316 pts)" }
        ],
        bullets: [
          "<strong>Huawei Embedded Software Challenge (Camera Autofocus):</strong> Engineered a C++17 interactive peak-search algorithm with third-order curvature-free noise estimation, adaptive reversal suppression, and multi-family (parabolic/Lorentzian/Gaussian) sub-pixel peak fitting — scoring <strong>102/102 curves</strong> and peaking at <strong>258,093</strong> to win the Finals New Light Award.",
          "<strong>Huawei Algorithm Challenge #40 (Online Kernel-Graph Scheduling):</strong> Built a C++17 cross-device online scheduler with strict Linux <code>-Werror</code> and 25-cliff stress verification gates, reaching <strong>146,851,316</strong> (Top 4 on live leaderboard)."
        ],
        tags: ["C++17", "Interactive Search", "Online Scheduling", "Signal Processing"],
        links: []
      },
      {
        id: "github-agent-oss",
        featured: false,
        category: "agent",
        badge: "AI Agents · 4 GitHub Repos",
        badgeClass: "badge-agent",
        title: "Open-Source Suite: Safety-Bounded Agents, Repo Learning & Evidence Memory",
        date: "May – Nov 2026",
        context: "Original Public GitHub Repositories · Python · LangGraph / Gemma 4 / SQLite WAL",
        metrics: [
          { k: "Original OSS Repos", v: "4 Public Python Projects" },
          { k: "Agent Memory Full Run", v: "9,602 / 9,602 Tasks (50.23)" },
          { k: "DB+WAL Footprint", v: "397 → 263 MB (Zero Drift)" }
        ],
        bullets: [
          "<strong><code>resilience-copilot-gemma4</code>:</strong> Safety-bounded AI agent for disaster triage featuring a reusable Python core, Gemma 4 integration, memory/skill loop, human-in-the-loop validation gates, and auditable traces.",
          "<strong><code>academic-paper-workflow-skill</code> & <code>RepoMentor</code>:</strong> Evidence-bounded academic manuscript QA/traceability workflow and structure-aware GitHub repository learning agent.",
          "<strong><code>heguang-evidence-memory</code>:</strong> Source-preserving lexical + BM25 + RRF memory system evaluated across all 9,602 tasks on the Agent Memory Leaderboard (Memory Governance 65.11), cutting SQLite+WAL peak footprint by 33.8% with bit-identical search."
        ],
        tags: ["AI Agents", "LangGraph", "Gemma 4", "Agent Memory", "BM25/RRF", "AI Safety"],
        links: [
          { label: "resilience-copilot-gemma4", url: "https://github.com/huier5635-cmd/resilience-copilot-gemma4" },
          { label: "academic-paper-workflow-skill", url: "https://github.com/huier5635-cmd/academic-paper-workflow-skill" },
          { label: "RepoMentor", url: "https://github.com/huier5635-cmd/RepoMentor" },
          { label: "heguang-evidence-memory", url: "https://github.com/huier5635-cmd/heguang-evidence-memory" }
        ]
      },
      {
        id: "petrochem-pid-agent",
        featured: false,
        category: "agent",
        badge: "Industrial Agent · Team Lead",
        badgeClass: "badge-agent",
        title: "Loop Clinic: Multi-Agent Collaborative Adaptive PID Diagnosis & Tuning Workbench",
        date: "Nov – Dec 2026",
        context: "2nd PetroChem AI Innovation Contest · Agent Track (Team Lead) · Preliminary Online Defense",
        metrics: [
          { k: "Safety Boundary", v: "Read-Only Bypass Decision Support" },
          { k: "Target Units", v: "Heat Exchangers / Separators / Columns" },
          { k: "Deliverable", v: "Runnable Workbench + 5s Cold Verify" }
        ],
        bullets: [
          "<strong>Diagnose-Before-Tune Architecture:</strong> Coordinated fault-diagnosis and multi-regime robust PID tuning agents to separate hidden physical actuator faults (valve stiction, air supply drop) from controller mistuning, emitting staged switchover and rollback plans.",
          "<strong>Industrial Safety & Reusability:</strong> Enforced strict read-only advisory boundaries (zero direct DCS writes) and packaged reusable engineering diagnostic modules into <code>PID-Workbench</code> for the 25-minute expert panel defense."
        ],
        tags: ["Multi-Agent", "Industrial AI", "Adaptive PID", "Fault Diagnosis", "Control"],
        links: []
      },
      {
        id: "shein-f2-or",
        featured: false,
        category: "algo",
        badge: "Operations Research · Causal ML",
        badgeClass: "badge-algo",
        title: "SHEIN AI Innovation Challenge F2: Strictly Causal Modulo-Capacity Multi-Stop Dispatch",
        date: "Nov – Dec 2026",
        context: "Solo Entry (v1 → v35) · 48.66M Boxes Full-Month Replay with Zero Late Shipments",
        metrics: [
          { k: "60-Min Tier Savings", v: "¥1.5786M (5.145%)" },
          { k: "Trips Eliminated", v: "-9,153 Trips (0 Late Boxes)" },
          { k: "Holdout Week Mean", v: "4.042% (Cold-Start 3.778%)" },
          { k: "Bit-Exact Pruning", v: "2.36× Faster (0.00 Delta)" }
        ],
        bullets: [
          "<strong>Counterfactual Dispatch Pricing & Modulo-Capacity GBDT:</strong> Formulated 48h counterfactual trip labeling and option-value waiting margins; built <code>O(1)</code> prefix-sum modulo-capacity causal features with a zero-dependency pure-Python Depth-5 GBDT (266 KB JSON) and Day-1 cold-start fallback.",
          "<strong>Event-Driven Early Dispatch & Hypergraph DP:</strong> Combined arrival-triggered 2/3/4-stop early dispatch, bitmask hypergraph exact matching, and <code>O(1)</code> bit-exact branch-and-bound pruning (2.36× speedup), passing 9/9 official audits, 3 causal truncation checks (379K trips, 0 diffs), and 48/48 unit tests."
        ],
        tags: ["Operations Research", "Causal GBDT", "Hypergraph DP", "Branch & Bound", "Python"],
        links: []
      },
      {
        id: "oss-and-domestic-gpu",
        featured: false,
        category: "kernel",
        badge: "Open Source · Domestic Chips",
        badgeClass: "badge-kernel",
        title: "ANOLISA Upstream Contributions, MindStudio-Profiler C++ RFC & Domestic GPU Exploration",
        date: "Oct – Dec 2026",
        context: "GitHub / GitCode / AtomGit · Ascend · Moore Threads MTT S5000 · MetaX C500",
        metrics: [
          { k: "ANOLISA Upstream", v: "10+ Merged PRs (DCO Verified)" },
          { k: "MetaX C500 Conv→GDN", v: "3.04–4.81× Prefill Speedup" },
          { k: "Ascend Community", v: "msprof C++ RFC #269 + BLAS Ops" }
        ],
        bullets: [
          "<strong>Systems Tooling Contributions:</strong> Merged 10+ bug fixes and performance enhancements into <code>agentic-os-org/ANOLISA</code> (AgentSight rolling memory stats, counter-reset accounting, SVG point budgets, CI checks); authored the <code>Ascend/msprof</code> Host CPU/Mem/Disk C++ parser RFC (<code>#269</code>) and <code>aclblasGemmGroupedBatchedEx</code> A2/A3 design.",
          "<strong>Multi-Vendor Domestic Hardware:</strong> Active competitor in InfiniTensor Autumn 2026 (MetaX C500 kernels, Gemma-4 Unified inference, InfiniTrain vision training) and DPA × Moore Threads MTT S5000 scientific computing acceleration."
        ],
        tags: ["Open Source", "C++", "MindStudio Profiler", "MetaX C500", "MTT S5000", "FlagOS"],
        links: [
          { label: "ANOLISA PR #10104", url: "https://github.com/agentic-os-org/ANOLISA/pull/10104" },
          { label: "ANOLISA PR #10451", url: "https://github.com/agentic-os-org/ANOLISA/pull/10451" },
          { label: "Ascend/msprof #269", url: "https://gitcode.com/Ascend/msprof/issues/269" }
        ]
      },
      {
        id: "ocean-srtp-product",
        featured: false,
        category: "research",
        badge: "Interdisciplinary · Product",
        badgeClass: "badge-research",
        title: "Ocean Engineering Research (Optical SPR Sensor / Wetland CA) & Edge AI Travel App",
        date: "2024 – Dec 2026",
        context: "ZJU SRTP Completed · Remote-Sensing Ecological Modeling · Zhihu Hackathon S3",
        metrics: [
          { k: "ZJU SRTP", v: "Completed (Optical SPR Sensor)" },
          { k: "Marine Vehicle Contest", v: "Yangtze Delta 3rd Prize" },
          { k: "Zhihu Hackathon S3", v: "On-Device OCR + Rule Engine" }
        ],
        bullets: [
          "<strong>Ocean Sensing & Ecological Modeling:</strong> Completed undergraduate SRTP on high-sensitivity optical fiber surface plasmon resonance (SPR) salinity sensing; developed a continuous-biomass cellular automata (CA) model combining DEM and multi-temporal Landsat imagery for Yancheng coastal wetland dynamics.",
          "<strong>Charge-on-the-Go (Zhihu Hackathon S3):</strong> Built a browser-native power-bank nameplate recognition and multi-leg rail-to-flight regulatory compliance checker with cited official airline/rail rules and editable answer generation."
        ],
        tags: ["Optical SPR Sensor", "Cellular Automata", "Remote Sensing", "Web AI", "Product"],
        links: []
      }
    ],
    ossRows: [
      {
        repo: "Ascend/model-agent",
        type: "PR #5353 & #5354",
        typeClass: "",
        desc: "Native BF16 Atlas A3 dual-die optimization for Clef-Omni (30B-A3B) & Sieve-31B-v3 (Zero-KV, monolithic NPUGraph, FRACTAL_NZ P2P, Triton-Ascend kernels)",
        links: [
          { label: "PR #5353", url: "https://gitcode.com/Ascend/model-agent/pull/5353" },
          { label: "PR #5354", url: "https://gitcode.com/Ascend/model-agent/pull/5354" }
        ]
      },
      {
        repo: "cann/ops-sparse",
        type: "PR #567 / #3874",
        typeClass: "",
        desc: "aclsparseAxpyi Ascend C sparse kernel (150/150 pass across Atlas A3 & Ascend 950 simulator; up to 48.46× over torch_npu, 95.2% MTE3)",
        links: [
          { label: "Kernel PR #567", url: "https://gitcode.com/cann/ops-sparse/pull/567" },
          { label: "Design PR #3874", url: "https://gitcode.com/cann/cann-ops-competitions/pull/3874" }
        ]
      },
      {
        repo: "agentic-os-org/ANOLISA",
        type: "10+ Merged PRs",
        typeClass: "",
        desc: "Merged fixes and enhancements for AgentSight memory statistics, counter-reset accounting, SVG budgets, and CI resource checks (DCO signed)",
        links: [
          { label: "#10104", url: "https://github.com/agentic-os-org/ANOLISA/pull/10104" },
          { label: "#10451", url: "https://github.com/agentic-os-org/ANOLISA/pull/10451" },
          { label: "#10559", url: "https://github.com/agentic-os-org/ANOLISA/pull/10559" }
        ]
      },
      {
        repo: "huier5635-cmd/resilience-copilot-gemma4",
        type: "Original Repo",
        typeClass: "repo",
        desc: "Safety-bounded AI agent for disaster triage with Gemma 4, memory/skill loop, validation gates, and audit trace",
        links: [{ label: "Repository", url: "https://github.com/huier5635-cmd/resilience-copilot-gemma4" }]
      },
      {
        repo: "huier5635-cmd/academic-paper-workflow-skill",
        type: "Original Repo",
        typeClass: "repo",
        desc: "Evidence-bounded skill for academic manuscript revision, traceability, figure/table QA, and submission readiness",
        links: [{ label: "Repository", url: "https://github.com/huier5635-cmd/academic-paper-workflow-skill" }]
      },
      {
        repo: "huier5635-cmd/RepoMentor",
        type: "Original Repo",
        typeClass: "repo",
        desc: "Structure-aware GitHub repository learning agent",
        links: [{ label: "Repository", url: "https://github.com/huier5635-cmd/RepoMentor" }]
      },
      {
        repo: "huier5635-cmd/heguang-evidence-memory",
        type: "Original Repo",
        typeClass: "repo",
        desc: "Source-preserving Add/Search research prototype for Agent Memory Leaderboard",
        links: [{ label: "Repository", url: "https://github.com/huier5635-cmd/heguang-evidence-memory" }]
      },
      {
        repo: "Ascend/msprof",
        type: "RFC #269",
        typeClass: "",
        desc: "End-to-end C++ parser & Summary CSV design RFC for MindStudio Profiler Host CPU / Memory / Disk sampling",
        links: [{ label: "Issue #269", url: "https://gitcode.com/Ascend/msprof/issues/269" }]
      }
    ],
    awards: {
      officialTitle: "Official Awards & Scholarships",
      official: [
        {
          name: "2026 Huawei Embedded Software Challenge (Algorithm Finals)",
          sub: "Solo entry (huier) · Interactive camera autofocus solver (258,093 pts, 102/102 curves scored)",
          tier: "Finals New Light Award",
          tierClass: "tier-gold"
        },
        {
          name: "2026 CANN Operator Challenge (Hangzhou-Xiamen Finals)",
          sub: "Solo entry (Heguang) · GroupedMatmulPerTokenQuant Ascend C kernel (60.72 pts, -32.9% Case 4)",
          tier: "Finals 3rd Prize",
          tierClass: "tier-gold"
        },
        {
          name: "Zhejiang University Academic Honors & Scholarships",
          sub: "Ranked 3/71 (GPA 4.15) · National Encouragement Scholarship & Orient Cable Ocean Innovation Scholarship",
          tier: "National / Univ.",
          tierClass: "tier-blue"
        },
        {
          name: "Zhejiang Provincial Physics Innovation Competition",
          sub: "Analytical physics modeling & experimental problem solving",
          tier: "Provincial 2nd Prize",
          tierClass: "tier-blue"
        },
        {
          name: "15th National Marine Vehicle Design & Production Contest",
          sub: "Hardware-software integrated unmanned marine vehicle engineering",
          tier: "Regional 3rd Prize",
          tierClass: "tier-teal"
        }
      ],
      standingsTitle: "Verified Competitive Standings & Milestones",
      standings: [
        {
          name: "2026 Universal Cup Winter Online Challenge (Huawei)",
          sub: "Problem A (UC26WC1) Deep-Unfolded QAIA Rust SIMD LDPC decoder — 2,389,738 pts (12/12 AC)",
          tier: "Global #18 / 1,007",
          tierClass: "tier-gold"
        },
        {
          name: "2nd PetroChem AI Innovation Contest (Dual Track)",
          sub: "14/14 AC on Ascend C Operator Track (reached Rank #1 / Top 2); Agent Track Team Lead (online panel defense)",
          tier: "Ops Top 2 · Agent Finalist",
          tierClass: "tier-blue"
        },
        {
          name: "Huawei Algorithm Challenge #40",
          sub: "Online kernel-graph scheduling for large-scale inference requests (GT-huier325, 146,851,316 pts)",
          tier: "Live Top 4",
          tierClass: "tier-blue"
        },
        {
          name: "Ascend Jev Open-Source Decision Model Tuning",
          sub: "Lossless BF16 acceleration of Clef-Omni (2.82×) & Sieve-31B-v3 (2.98×) with upstream community PRs",
          tier: "2.8–3.0× Lossless",
          tierClass: "tier-teal"
        },
        {
          name: "Taiyi Agentic OS Open-Source Contribution",
          sub: "10+ verified upstream PRs merged into ANOLISA with DCO sign-off",
          tier: "Verified Contributor",
          tierClass: "tier-teal"
        }
      ]
    },
    skills: [
      {
        title: "AI Infra & Accelerators",
        items: ["Ascend C", "Triton-Ascend", "vLLM-Ascend", "vLLM-Omni", "CANN 9.x", "NPUGraph / ACLGraph", "HCCL / P2P", "msprof Profiling", "PyTorch-NPU", "MetaX / MTT GPUs"]
      },
      {
        title: "Languages & HPC",
        items: ["Python", "C++17 / C++20", "Rust (SSE2 SIMD)", "CUDA / Triton", "Bash / PowerShell", "Linux Systems", "CMake / Ninja", "SQLite / WAL"]
      },
      {
        title: "AI Algorithms & Research",
        items: ["Multi-Agent RL", "HAPPO / PPO / ACAC", "LLM & Diffusion Serving", "AI Agents / LangGraph", "RAG & Evidence Memory", "Causal GBDT", "Combinatorial OR", "QAIA / Deep Unfolding"]
      },
      {
        title: "Verification Discipline",
        items: ["Bit-Exact Golden Gates", "ABBA Isolated Benchmarks", "Zero-Leakage Causal Audits", "Git / PR / DCO Workflow", "EvalScope / VBench", "LaTeX Academic Writing"]
      }
    ],
    footer: {
      left: "© 2026 Aoke Li (李奥科) · Zhejiang University",
      right: "Built for Mentor Review · All metrics & links verified from real projects & public PRs · Updated Dec 2026"
    }
  }
};

// ---------------- State & SVG Icons ----------------

let currentLang = localStorage.getItem("portfolio_lang") || "zh";
let currentFilter = "all";
let currentTheme =
  localStorage.getItem("portfolio_theme") ||
  (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

const ICONS = {
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  ext: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  cap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
  tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  print: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`
};

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio_theme", theme);
  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
    btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2400);
}

function renderProjects(d) {
  const filterBar = document.getElementById("filter-bar");
  const listEl = document.getElementById("project-list");
  if (!filterBar || !listEl) return;

  filterBar.innerHTML = d.filters
    .map((f) => {
      const count =
        f.id === "all" ? d.projects.length : d.projects.filter((p) => p.category === f.id).length;
      const active = f.id === currentFilter ? "active" : "";
      return `<button type="button" class="filter-btn ${active}" data-filter="${f.id}">${f.label}<span class="filter-count">${count}</span></button>`;
    })
    .join("");

  filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter");
      renderProjects(PROFILE_DATA[currentLang]);
    });
  });

  const visible =
    currentFilter === "all"
      ? d.projects
      : d.projects.filter((p) => p.category === currentFilter);

  listEl.innerHTML = visible
    .map((p) => {
      const metricsHtml = p.metrics
        .map((m) => `<span class="metric-chip"><span>${m.k}:</span> <strong>${m.v}</strong></span>`)
        .join("");
      const bulletsHtml = p.bullets.map((b) => `<li>${b}</li>`).join("");
      const tagsHtml = p.tags.map((t) => `<span class="tech-tag">${t}</span>`).join("");
      const linksHtml = p.links.length
        ? `<div class="ext-links">${p.links
            .map(
              (l) =>
                `<a class="ext-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}${ICONS.ext}</a>`
            )
            .join("")}</div>`
        : "";

      return `
        <article class="project-card ${p.featured ? "featured" : ""}">
          <div class="project-top">
            <div class="project-title-wrap">
              <span class="badge ${p.badgeClass}">${p.badge}</span>
              <h3 class="project-title">${p.title}</h3>
            </div>
            <span class="project-date num">${p.date}</span>
          </div>
          <div class="project-context">${p.context}</div>
          <div class="metric-strip num">${metricsHtml}</div>
          <ul class="project-bullets">${bulletsHtml}</ul>
          <div class="project-footer">
            <div class="tag-row">${tagsHtml}</div>
            ${linksHtml}
          </div>
        </article>`;
    })
    .join("");
}

function renderAll() {
  const d = PROFILE_DATA[currentLang];
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.title = d.pageTitle;

  // Nav
  document.getElementById("brand-name").textContent = d.brandName;
  document.getElementById("nav-about").textContent = d.nav.about;
  document.getElementById("nav-projects").textContent = d.nav.projects;
  document.getElementById("nav-oss").textContent = d.nav.oss;
  document.getElementById("nav-awards").textContent = d.nav.awards;
  document.getElementById("nav-skills").textContent = d.nav.skills;
  document.getElementById("print-btn").innerHTML = `${ICONS.print}<span>${d.nav.print}</span>`;
  document.getElementById("lang-toggle").textContent = d.nav.langLabel;

  // Hero
  document.getElementById("hero-eyebrow").innerHTML = `<span class="status-dot"></span>${d.hero.eyebrow}`;
  document.getElementById("hero-name").innerHTML = `${d.hero.name}<span class="hero-en-name">${d.hero.enName}</span>`;
  document.getElementById("hero-subtitle").textContent = d.hero.subtitle;
  document.getElementById("hero-bio").innerHTML = d.hero.bio;
  document.getElementById("hero-links").innerHTML = `
    <a class="pill-link primary" href="https://github.com/huier5635-cmd" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>${d.hero.btnGithub}</span></a>
    <a class="pill-link" href="https://gitcode.com/huier325" target="_blank" rel="noopener noreferrer">${ICONS.code}<span>${d.hero.btnGitcode}</span></a>
    <button type="button" class="pill-link" id="copy-email-btn">${ICONS.mail}<span>${d.hero.btnEmail}</span></button>
  `;

  document.getElementById("copy-email-btn").addEventListener("click", () => {
    const email = "3230105635@zju.edu.cn";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => showToast(d.hero.copiedToast)).catch(() => {
        window.location.href = `mailto:${email}`;
      });
    } else {
      window.location.href = `mailto:${email}`;
    }
  });

  const metaIcons = [ICONS.pin, ICONS.cap, ICONS.cpu, ICONS.tag];
  document.getElementById("profile-meta").innerHTML = d.hero.meta
    .map((m, i) => `<li>${metaIcons[i]}<span>${m}</span></li>`)
    .join("");

  document.getElementById("kpi-grid").innerHTML = d.hero.kpis
    .map(
      (k) => `
      <div class="kpi-card">
        <div class="kpi-value num">${k.value} <span class="kpi-accent">${k.accent}</span></div>
        <div class="kpi-label">${k.label}</div>
      </div>`
    )
    .join("");

  // Section titles
  document.getElementById("sec-edu-title").textContent = d.sections.edu.title;
  document.getElementById("sec-edu-note").textContent = d.sections.edu.note;
  document.getElementById("sec-proj-title").textContent = d.sections.projects.title;
  document.getElementById("sec-proj-note").textContent = d.sections.projects.note;
  document.getElementById("sec-oss-title").textContent = d.sections.oss.title;
  document.getElementById("sec-oss-note").textContent = d.sections.oss.note;
  document.getElementById("sec-awards-title").textContent = d.sections.awards.title;
  document.getElementById("sec-awards-note").textContent = d.sections.awards.note;
  document.getElementById("sec-skills-title").textContent = d.sections.skills.title;
  document.getElementById("sec-skills-note").textContent = d.sections.skills.note;

  // Education & Interests
  document.getElementById("edu-list").innerHTML =
    d.education
      .map(
        (e) => `
      <div class="edu-item ${e.upcoming ? "upcoming" : ""}">
        <div class="edu-header">
          <span class="edu-school">${e.school}</span>
          <span class="edu-period num">${e.period}</span>
        </div>
        <div class="edu-degree">${e.degree}</div>
        <p class="edu-desc">${e.desc}</p>
      </div>`
      )
      .join("") +
    `<div class="edu-highlights">${d.eduStats
      .map(
        (s) => `
      <div class="edu-stat">
        <span class="edu-stat-k">${s.k}</span>
        <span class="edu-stat-v num">${s.v}</span>
      </div>`
      )
      .join("")}</div>`;

  document.getElementById("interest-list").innerHTML = d.interests
    .map(
      (it) => `
      <div class="interest-item">
        <div class="interest-title">${it.title}</div>
        <div class="interest-desc">${it.desc}</div>
      </div>`
    )
    .join("");

  // Projects
  renderProjects(d);

  // Open Source Table
  document.getElementById("oss-tbody").innerHTML = d.ossRows
    .map(
      (r) => `
      <tr>
        <td class="repo-name">${r.repo}</td>
        <td><span class="oss-type ${r.typeClass}">${r.type}</span></td>
        <td>${r.desc}</td>
        <td>
          <div class="ext-links">
            ${r.links
              .map(
                (l) =>
                  `<a class="ext-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}${ICONS.ext}</a>`
              )
              .join("")}
          </div>
        </td>
      </tr>`
    )
    .join("");

  // Awards
  document.getElementById("awards-official-title").textContent = d.awards.officialTitle;
  document.getElementById("awards-official-list").innerHTML = d.awards.official
    .map(
      (a) => `
      <li class="award-item">
        <div>
          <span class="award-name">${a.name}</span>
          <span class="award-sub">${a.sub}</span>
        </div>
        <span class="award-tier ${a.tierClass}">${a.tier}</span>
      </li>`
    )
    .join("");

  document.getElementById("awards-standings-title").textContent = d.awards.standingsTitle;
  document.getElementById("awards-standings-list").innerHTML = d.awards.standings
    .map(
      (a) => `
      <li class="award-item">
        <div>
          <span class="award-name">${a.name}</span>
          <span class="award-sub">${a.sub}</span>
        </div>
        <span class="award-tier ${a.tierClass}">${a.tier}</span>
      </li>`
    )
    .join("");

  // Skills
  document.getElementById("skills-grid").innerHTML = d.skills
    .map(
      (s) => `
      <div class="skill-box">
        <h3>${s.title}</h3>
        <div class="skill-pills">
          ${s.items.map((x) => `<span class="skill-pill">${x}</span>`).join("")}
        </div>
      </div>`
    )
    .join("");

  // Footer
  document.getElementById("footer-left").textContent = d.footer.left;
  document.getElementById("footer-right").textContent = d.footer.right;
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(currentTheme);
  renderAll();

  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  document.getElementById("lang-toggle").addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "en" : "zh";
    localStorage.setItem("portfolio_lang", currentLang);
    renderAll();
  });

  document.getElementById("print-btn").addEventListener("click", () => {
    window.print();
  });
});
