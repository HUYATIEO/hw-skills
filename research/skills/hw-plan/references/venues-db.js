/*
 * hw-skills venue database shared by the offline questionnaire and hw-plan.
 * official.* paraphrases the linked venue sources; the checked date is inherited
 * from the source dataset. Always verify the current CFP before submission.
 * tier, topics, contrib, evidence and tips are hw-skills heuristics.
 */
(function (root) {
  var DB = {
  "checked": "2026-12-20",
  "venues": [
    {
      "id": "isscc",
      "short": "ISSCC",
      "name": "IEEE International Solid-State Circuits Conference",
      "kind": "conference",
      "family": "sscs",
      "tier": 1,
      "url": "https://www.isscc.org/",
      "topics": {
        "digital_ic": 3,
        "analog_rf": 3,
        "memory_cim": 3,
        "ai_hw": 3,
        "fpga": 0,
        "eda": 0,
        "comp_arch": 1,
        "dsp_comm": 2,
        "security": 2,
        "low_power": 3,
        "test_verif": 0,
        "emerging": 1,
        "biomed": 2
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 1,
        "eda": 0,
        "system": 1,
        "survey": 0
      },
      "lengths": [
        "short"
      ],
      "evidence": {
        "need": [
          "silicon"
        ],
        "prefer": [
          "silicon"
        ],
        "penalty": 0.3
      },
      "official": {
        "scope": "Leading forum for integrated circuits and SoCs, seeking outstanding innovation or significant impact, including major product deployment and advances over the state of the art.",
        "format": "Submit two PDFs: up to five double-spaced, single-column text pages (under 11,000 characters) and two figure pages in the six-panel format. Abstract: 500 characters maximum. Up to 30 references, entered separately online.",
        "criteria": [
          "The abstract must be factual and quantitative, include measured numbers, and avoid promotional words such as “novel” or “advanced”.",
          "Reference the first seven figures, including the die photo, in the text; place tables on figure pages.",
          "Run the Figure Density Check; figure legibility affects evaluation.",
          "Assess novelty against all prior disclosures and cite relevant work, including your own.",
          "Follow double-blind review rules. Violations incur penalties; disclosing a submission to an outside committee member can cause immediate rejection.",
          "Previously public main ideas or results are ineligible; arXiv is not treated as prior publication, but disclose related public material."
        ],
        "process": [
          "Starting in 2027, optional Open Design/Open Data badges recognize shared measurement data or design files after acceptance."
        ],
        "sources": [
          {
            "label": "ISSCC – Paper Submission",
            "url": "https://isscc.org/paper-submission"
          },
          {
            "label": "ISSCC 2027 – Topics of Interest",
            "url": "https://www.isscc.org/topics-of-interest-26"
          },
          {
            "label": "ISSCC 2027 – CFP overview",
            "url": "https://www.isscc.org/call-for-papers-overview-26"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "Digital/AI accelerator papers commonly fit the Digital Architectures & Systems subcommittee; choose the subcommittee carefully.",
        "Compare against other measured chips and state process node, supply voltage, and arithmetic precision."
      ]
    },
    {
      "id": "vlsi",
      "short": "VLSI Symp.",
      "name": "Symposium on VLSI Technology and Circuits (Circuits)",
      "kind": "conference",
      "family": "sscs",
      "tier": 1,
      "url": "https://www.vlsisymposium.org/",
      "topics": {
        "digital_ic": 3,
        "analog_rf": 3,
        "memory_cim": 3,
        "ai_hw": 3,
        "fpga": 0,
        "eda": 1,
        "comp_arch": 1,
        "dsp_comm": 2,
        "security": 2,
        "low_power": 3,
        "test_verif": 0,
        "emerging": 2,
        "biomed": 2
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 1,
        "eda": 0,
        "system": 1,
        "survey": 0
      },
      "lengths": [
        "short"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "silicon"
        ],
        "penalty": 0.55
      },
      "official": {
        "scope": "International symposium spanning semiconductor technology and circuits, from fabrication to SoCs; Circuits covers digital circuits, memories, clocks, power management and AI hardware.",
        "format": "Full paper: at most three pages including figures (increased from two in 2025); 150-word abstract. Accepted papers are published as submitted.",
        "criteria": [
          "Papers are judged on originality, innovation, and advancement of the field.",
          "A working prototype and measurement results strengthen the evaluation.",
          "Obtain institutional approval before submitting; withdrawal after acceptance is considered unprofessional.",
          "Papers exceeding the page limit will not be reviewed."
        ],
        "sources": [
          {
            "label": "VLSI Symposium 2026 – Paper guidelines",
            "url": "https://www.vlsisymposium.org/?p=161"
          },
          {
            "label": "VLSI Symposium – Author's Guide",
            "url": "https://vlsisymposium.org/authorsguide"
          },
          {
            "label": "VLSI Symposium – Paper preparation",
            "url": "https://www.vlsisymposium.org/paper-preparation/"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "Measured silicon is a strong advantage; FPGA-only work may fit TCAS/TVLSI or FPGA conferences better."
      ]
    },
    {
      "id": "jssc",
      "short": "JSSC",
      "name": "IEEE Journal of Solid-State Circuits",
      "kind": "journal",
      "family": "sscs",
      "tier": 1,
      "url": "https://sscs.ieee.org/publications/ieee-journal-of-solid-state-circuits-jssc/",
      "topics": {
        "digital_ic": 3,
        "analog_rf": 3,
        "memory_cim": 3,
        "ai_hw": 3,
        "fpga": 0,
        "eda": 0,
        "comp_arch": 1,
        "dsp_comm": 2,
        "security": 2,
        "low_power": 3,
        "test_verif": 0,
        "emerging": 1,
        "biomed": 2
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 1,
        "eda": 0,
        "system": 1,
        "survey": 0
      },
      "lengths": [
        "long"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "silicon"
        ],
        "penalty": 0.45
      },
      "official": {
        "scope": "Integrated solid-state circuits, with particular emphasis on transistor-level IC design.",
        "format": "Up to ten two-column pages, excluding references and biographies; request up to four extra pages for complex systems. Mandatory overlength charges begin on page 11.",
        "criteria": [
          "Digital circuits and systems papers may include algorithmic and architectural innovation but need substantial digital IC design content.",
          "Address at least one of: microarchitecture/gate-level design; VLSI implementation decisions; voltage/clock domains and power delivery; or silicon measurements unavailable before fabrication.",
          "Define the measurement setup and what performance/power includes, what runs on chip, and how external memory is connected.",
          "For end-to-end DNN claims, distinguish measured and estimated components and explain estimation.",
          "Work lacking these IC design aspects can be desk rejected; conference publication does not guarantee JSSC suitability.",
          "Discuss design shortcomings as well as strengths.",
          "List all authors of every cited work at submission."
        ],
        "sources": [
          {
            "label": "Criteria for Good JSSC Submissions on Digital Circuits and Systems (10/2025)",
            "url": "https://sscs.ieee.org/wp-content/uploads/Criteria-for-Good-JSSC-Submissions-on-Digital-Circuits-and-Systems.pdf"
          },
          {
            "label": "JSSC Submission – Information for Authors",
            "url": "https://sscs.ieee.org/publications/ieee-journal-of-solid-state-circuits-jssc/jssc-submission/"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "Most JSSC papers include measured silicon; consider TCAS-I, TVLSI or TCASAI without it."
      ]
    },
    {
      "id": "sscl",
      "short": "SSCL",
      "name": "IEEE Solid-State Circuits Letters",
      "kind": "journal",
      "family": "sscs",
      "tier": 2,
      "url": "https://sscs.ieee.org/publications/ieee-solid-state-circuits-letters-ssc-l",
      "topics": {
        "digital_ic": 3,
        "analog_rf": 3,
        "memory_cim": 3,
        "ai_hw": 3,
        "fpga": 0,
        "eda": 0,
        "comp_arch": 1,
        "dsp_comm": 2,
        "security": 2,
        "low_power": 3,
        "test_verif": 0,
        "emerging": 1,
        "biomed": 2
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 1,
        "eda": 0,
        "system": 1,
        "survey": 0
      },
      "lengths": [
        "short"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "silicon"
        ],
        "penalty": 0.6
      },
      "official": {
        "scope": "Rapid publication of original, significant contributions to integrated solid-state circuits.",
        "format": "Short letter using the journal Word/LaTeX template; confirm the current page limit on the submission site.",
        "criteria": [
          "Experimental validation is strongly encouraged."
        ],
        "process": [
          "ISSCC authors can submit a companion letter with approximately 30% new content, citing the ISSCC paper first."
        ],
        "sources": [
          {
            "label": "SSC-L Submission Information",
            "url": "https://sscs.ieee.org/publications/ieee-solid-state-circuits-letters-ssc-l/ssc-l-submission-information/"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "Fits a compact circuit technique with measured results and a need for rapid publication."
      ]
    },
    {
      "id": "ojsscs",
      "short": "OJ-SSCS",
      "name": "IEEE Open Journal of the Solid-State Circuits Society",
      "kind": "journal",
      "family": "sscs",
      "tier": 2,
      "url": "https://sscs.ieee.org/publications/ieee-open-journal-of-the-solid-state-circuits-society/",
      "topics": {
        "digital_ic": 3,
        "analog_rf": 3,
        "memory_cim": 3,
        "ai_hw": 3,
        "fpga": 0,
        "eda": 0,
        "comp_arch": 1,
        "dsp_comm": 2,
        "security": 2,
        "low_power": 3,
        "test_verif": 0,
        "emerging": 1,
        "biomed": 2
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 1,
        "eda": 0,
        "system": 1,
        "survey": 2
      },
      "lengths": [
        "long"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "silicon"
        ],
        "penalty": 0.5
      },
      "official": {
        "scope": "Open-access solid-state circuits journal emphasizing transistor-level IC design, with a review and quality standard comparable to JSSC.",
        "format": "IEEE Transactions template; page count excludes references and biographies. An article processing charge (APC) applies.",
        "criteria": [
          "Surveys/tutorials may be considered if they identify important circuit-design directions and do not duplicate prior treatments.",
          "Discuss shortcomings as well as strengths."
        ],
        "process": [
          "Initial review is generally about 60 days, up to 90 days."
        ],
        "sources": [
          {
            "label": "OJ-SSCS – Aims and Scope",
            "url": "https://sscs.ieee.org/publications/ieee-open-journal-of-the-solid-state-circuits-society/"
          },
          {
            "label": "OJ-SSCS Submission",
            "url": "https://sscs.ieee.org/publications/ieee-open-journal-of-the-solid-state-circuits-society/oj-sscs-submission"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "Consider the APC budget and open-access needs."
      ]
    },
    {
      "id": "cicc",
      "short": "CICC",
      "name": "IEEE Custom Integrated Circuits Conference",
      "kind": "conference",
      "family": "sscs",
      "tier": 2,
      "url": "https://www.ieee-cicc.org/",
      "topics": {
        "digital_ic": 3,
        "analog_rf": 3,
        "memory_cim": 2,
        "ai_hw": 2,
        "fpga": 0,
        "eda": 1,
        "comp_arch": 0,
        "dsp_comm": 2,
        "security": 1,
        "low_power": 3,
        "test_verif": 1,
        "emerging": 2,
        "biomed": 2
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 1,
        "eda": 0,
        "system": 1,
        "survey": 0
      },
      "lengths": [
        "short"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "silicon"
        ],
        "penalty": 0.55
      },
      "official": {
        "scope": "First publication of technical IC development and creative circuit techniques solving practical problems.",
        "format": "Four-page IEEE conference format with minor modifications under the 2026 guidelines; firm submission deadline.",
        "criteria": [
          "Digital Circuits welcomes IC prototypes improving efficiency, performance, reliability or integrity of ICs and systems.",
          "Advanced and Emerging Technologies welcomes hardware-centered devices, circuits, packaging and new applications."
        ],
        "sources": [
          {
            "label": "CICC 2027 Call for Papers",
            "url": "https://www.ieee-cicc.org/?p=4491"
          },
          {
            "label": "CICC 2026 Author Submission Guidelines",
            "url": "https://www.ieee-cicc.org/?p=4831"
          },
          {
            "label": "CICC 2027 – IEEE CASS event page",
            "url": "https://ieee-cas.org/event/conference/2027-ieee-custom-integrated-circuits-conference"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "Suitable for measured chip work that does not yet target ISSCC/VLSI."
      ]
    },
    {
      "id": "asscc",
      "short": "A-SSCC",
      "name": "IEEE Asian Solid-State Circuits Conference",
      "kind": "conference",
      "family": "sscs",
      "tier": 2,
      "url": "https://www.a-sscc2026.org/",
      "topics": {
        "digital_ic": 3,
        "analog_rf": 3,
        "memory_cim": 3,
        "ai_hw": 3,
        "fpga": 0,
        "eda": 0,
        "comp_arch": 1,
        "dsp_comm": 2,
        "security": 2,
        "low_power": 3,
        "test_verif": 0,
        "emerging": 1,
        "biomed": 2
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 1,
        "eda": 0,
        "system": 1,
        "survey": 0
      },
      "lengths": [
        "short"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "silicon"
        ],
        "penalty": 0.55
      },
      "official": {
        "scope": "Asia-based international forum for state-of-the-art semiconductor chips and circuit design.",
        "format": "Two-page manuscript including figures, tables and references (2026 CFP).",
        "criteria": [
          "Present a new chip or circuit design in a CFP topic such as analog/RF, digital systems, AI processors, memory or emerging technologies."
        ],
        "sources": [
          {
            "label": "A-SSCC 2026 Call for Papers (PDF)",
            "url": "https://ieee.org.tw/wp-content/uploads/2026/05/A-SSCC_2026_CFP_260408.pdf"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "An option for academic shuttle chips in Asia; use the two pages for the strongest measurements."
      ]
    },
    {
      "id": "esserc",
      "short": "ESSERC",
      "name": "IEEE European Solid-State Electronics Research Conference",
      "kind": "conference",
      "family": "sscs",
      "tier": 2,
      "url": "https://www.esserc2025.org/",
      "topics": {
        "digital_ic": 3,
        "analog_rf": 3,
        "memory_cim": 2,
        "ai_hw": 3,
        "fpga": 0,
        "eda": 1,
        "comp_arch": 0,
        "dsp_comm": 2,
        "security": 1,
        "low_power": 3,
        "test_verif": 1,
        "emerging": 3,
        "biomed": 1
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 1,
        "eda": 0,
        "system": 1,
        "survey": 0
      },
      "lengths": [
        "short"
      ],
      "evidence": {
        "need": [
          "silicon"
        ],
        "prefer": [
          "silicon"
        ],
        "penalty": 0.3
      },
      "official": {
        "scope": "European forum for semiconductor devices and circuits, including digital systems, AI circuits and emerging computing devices.",
        "format": "Use the template and submission rules for the current year.",
        "criteria": [
          "Measurements or calibration against measured data are required to support claims.",
          "Submission commits that the work will not be made public before the conference."
        ],
        "sources": [
          {
            "label": "ESSERC 2024 Call for Papers (PDF)",
            "url": "https://engage.ieee.org/rs/756-GPH-899/images/ESSERC24_call4papers_V2.pdf?version=0"
          },
          {
            "label": "ESSERC 2025 Call for Papers (PDF)",
            "url": "https://ieee-cas.org/files/ieeecass/2025-01/ESSERC-2025_CallForPapers.pdf"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": []
    },
    {
      "id": "tcas1",
      "short": "TCAS-I",
      "name": "IEEE Transactions on Circuits and Systems I: Regular Papers",
      "kind": "journal",
      "family": "cas",
      "tier": 2,
      "url": "https://ieee-cas.org/publication/TCAS-I/tcas-i-manuscript-submission-guide",
      "topics": {
        "digital_ic": 3,
        "analog_rf": 3,
        "memory_cim": 2,
        "ai_hw": 2,
        "fpga": 2,
        "eda": 1,
        "comp_arch": 1,
        "dsp_comm": 3,
        "security": 2,
        "low_power": 2,
        "test_verif": 1,
        "emerging": 2,
        "biomed": 2
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 2,
        "eda": 1,
        "system": 1,
        "survey": 1
      },
      "lengths": [
        "long"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "layout",
          "fpga_board",
          "silicon"
        ],
        "penalty": 0.85
      },
      "official": {
        "scope": "Theory, analysis, design and practical implementation of circuits, and circuit techniques applied to systems and signal processing.",
        "format": "Usually 7–11 pages, at most 14 including references and biographies, in two-column Transactions format; 100–200-word abstract and at least five index terms. Consider TCAS-II for under six content pages.",
        "criteria": [
          "Make the circuits-and-systems contribution clear, especially for work overlapping communications, control or signal processing.",
          "Use complete and current references, including relevant recent TCAS-I and IEEE papers.",
          "Disclose substantially related publications and submissions.",
          "For previously rejected work, explain revisions and differences from the earlier submission."
        ],
        "sources": [
          {
            "label": "TCAS-I Manuscript Submission Guide",
            "url": "https://ieee-cas.org/publication/TCAS-I/tcas-i-manuscript-submission-guide"
          },
          {
            "label": "TCAS-I – Scope",
            "url": "https://ieee-cas.org/node/4918"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "FPGA or post-P&R ASIC results can fit when comparisons and analysis are rigorous."
      ]
    },
    {
      "id": "tcas2",
      "short": "TCAS-II",
      "name": "IEEE Transactions on Circuits and Systems II: Express Briefs",
      "kind": "journal",
      "family": "cas",
      "tier": 2,
      "url": "https://ieee-cas.org/publication/TCAS-II/tcas-ii-manuscript-submission-guide",
      "topics": {
        "digital_ic": 3,
        "analog_rf": 3,
        "memory_cim": 2,
        "ai_hw": 2,
        "fpga": 2,
        "eda": 1,
        "comp_arch": 1,
        "dsp_comm": 3,
        "security": 2,
        "low_power": 2,
        "test_verif": 1,
        "emerging": 2,
        "biomed": 2
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 1,
        "eda": 1,
        "system": 1,
        "survey": 0
      },
      "lengths": [
        "short"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "layout",
          "fpga_board",
          "silicon"
        ],
        "penalty": 0.85
      },
      "official": {
        "scope": "Short contributions to circuit theory, analysis, design, implementation and circuit techniques in systems and signal processing.",
        "format": "At most five two-column pages: 4.5 pages of content and the final half-page solely for references.",
        "criteria": [
          "Demonstrate a substantial improvement in results, ideas or innovation over the state of the art.",
          "Make the circuit-and-system relevance clear and cite pertinent TCAS-II/TCAS-I papers.",
          "A submission clearly better suited to another systems journal may be transferred without full review."
        ],
        "process": [
          "Target publication is about four months from the end of the submission month if authors reply promptly."
        ],
        "sources": [
          {
            "label": "TCAS-II Manuscript Submission Guide",
            "url": "https://ieee-cas.org/publication/TCAS-II/tcas-ii-manuscript-submission-guide"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "Fits one focused idea with implementation results; do not compress a full journal paper into 4.5 pages."
      ]
    },
    {
      "id": "tvlsi",
      "short": "TVLSI",
      "name": "IEEE Transactions on Very Large Scale Integration (VLSI) Systems",
      "kind": "journal",
      "family": "cas",
      "tier": 2,
      "url": "https://ieee-cas.org/publication/tvlsi",
      "topics": {
        "digital_ic": 3,
        "analog_rf": 1,
        "memory_cim": 3,
        "ai_hw": 3,
        "fpga": 3,
        "eda": 2,
        "comp_arch": 2,
        "dsp_comm": 2,
        "security": 2,
        "low_power": 3,
        "test_verif": 2,
        "emerging": 2,
        "biomed": 1
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 2,
        "eda": 1,
        "system": 1,
        "survey": 1
      },
      "lengths": [
        "long",
        "short"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "layout",
          "fpga_board",
          "silicon"
        ],
        "penalty": 0.85
      },
      "official": {
        "scope": "Design and implementation of VLSI/ULSI microelectronic systems, emphasizing integration, including VLSI neural networks, FPGA adaptive computing, mixed-signal systems and cost/performance tradeoffs.",
        "format": "The journal page does not state a page limit; consult current author instructions. Extended conference papers are considered.",
        "criteria": [
          "Contribute original knowledge.",
          "Do not submit or publish the same results elsewhere; disclose a permitted conference extension.",
          "Write clear, standard English.",
          "Address topics such as system design/partitioning, system testing, reliable VLSI, high-performance computing, VLSI neural networks, FPGA adaptive computing, mixed-signal systems, or cost/performance."
        ],
        "process": [
          "At least two independent reviewers under single-anonymous review.",
          "Plagiarism screening precedes acceptance.",
          "Standard publication generally has no fee; paid open access is optional."
        ],
        "sources": [
          {
            "label": "TVLSI – Scope (IEEE CASS)",
            "url": "https://ieee-cas.org/publication/tvlsi"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "A strong fit for FPGA/ASIC accelerators with resource, Fmax, power and normalized SOTA comparisons."
      ]
    },
    {
      "id": "tcasai",
      "short": "TCASAI",
      "name": "IEEE Transactions on Circuits and Systems for Artificial Intelligence",
      "kind": "journal",
      "family": "cas",
      "tier": 2,
      "url": "https://ieee-cas.org/publication/ieee-transactions-circuits-and-systems-artificial-intelligence",
      "topics": {
        "digital_ic": 2,
        "analog_rf": 1,
        "memory_cim": 3,
        "ai_hw": 3,
        "fpga": 2,
        "eda": 1,
        "comp_arch": 2,
        "dsp_comm": 1,
        "security": 1,
        "low_power": 2,
        "test_verif": 0,
        "emerging": 3,
        "biomed": 1
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 2,
        "eda": 1,
        "system": 2,
        "survey": 1
      },
      "lengths": [
        "long"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "layout",
          "fpga_board",
          "silicon"
        ],
        "penalty": 0.85
      },
      "official": {
        "scope": "IEEE journal focused on the design, implementation and demonstration of electronic circuits and systems for AI.",
        "format": "Standard IEEE template; up to 14 pages. Pages beyond 11, including references and biographies, incur a USD 125/page charge; an APC also applies.",
        "criteria": [
          "Contribute to circuits and systems for AI through design, implementation or demonstration; the source does not provide a separate review rubric."
        ],
        "process": [
          "At least two independent reviewers in single-anonymous review.",
          "Plagiarism is checked before review and acceptance."
        ],
        "sources": [
          {
            "label": "TCASAI Manuscript Submission Guide",
            "url": "https://ieee-cas.org/publication/ieee-transactions-circuits-and-systems-artificial-intelligence/tcasai-manuscript-submission-guide"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "Prefer implemented algorithm–hardware codesign and report accuracy at the deployed hardware precision."
      ]
    },
    {
      "id": "jetcas",
      "short": "JETCAS",
      "name": "IEEE Journal on Emerging and Selected Topics in Circuits and Systems",
      "kind": "journal",
      "family": "cas",
      "tier": 2,
      "url": "https://ieee-cas.org/publication/JETCAS/guidelines-authors",
      "topics": {
        "digital_ic": 2,
        "analog_rf": 2,
        "memory_cim": 2,
        "ai_hw": 2,
        "fpga": 1,
        "eda": 1,
        "comp_arch": 1,
        "dsp_comm": 2,
        "security": 1,
        "low_power": 2,
        "test_verif": 1,
        "emerging": 3,
        "biomed": 2
      },
      "contrib": {
        "arch": 2,
        "circuit": 1,
        "codesign": 2,
        "eda": 1,
        "system": 1,
        "survey": 1
      },
      "lengths": [
        "long",
        "conf"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "layout",
          "fpga_board",
          "silicon"
        ],
        "penalty": 0.85
      },
      "specialIssueOnly": true,
      "official": {
        "scope": "Special issues on emerging topics throughout the IEEE CAS scope.",
        "format": "Eight to 14 pages before biographies; overlength charges and APC may apply.",
        "criteria": [
          "Submit to an open special issue matching the topic.",
          "An extended IEEE conference paper needs at least 50% substantial new content."
        ],
        "sources": [
          {
            "label": "JETCAS Manuscript Submission Guide",
            "url": "https://ieee-cas.org/node/2990"
          },
          {
            "label": "JETCAS Guidelines for Authors",
            "url": "https://ieee-cas.org/publication/JETCAS/guidelines-authors"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "Check for a relevant open special issue before planning a submission."
      ]
    },
    {
      "id": "ojcas",
      "short": "OJCAS",
      "name": "IEEE Open Journal of Circuits and Systems",
      "kind": "journal",
      "family": "cas",
      "tier": 3,
      "url": "https://ieee-cas.org/publication/OJCAS",
      "topics": {
        "digital_ic": 3,
        "analog_rf": 3,
        "memory_cim": 2,
        "ai_hw": 2,
        "fpga": 2,
        "eda": 1,
        "comp_arch": 1,
        "dsp_comm": 3,
        "security": 2,
        "low_power": 2,
        "test_verif": 1,
        "emerging": 2,
        "biomed": 2
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 2,
        "eda": 1,
        "system": 2,
        "survey": 1
      },
      "lengths": [
        "conf",
        "long"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "layout",
          "fpga_board",
          "silicon",
          "simulation"
        ],
        "penalty": 0.95
      },
      "official": {
        "scope": "Open-access journal on circuit and system theory, analysis, design, tools and implementation, including signal and information processing.",
        "format": "Five to 12 pages including references and biographies; shorter or longer papers are ineligible. APC applies.",
        "criteria": [
          "Show significant advancement in results, ideas or innovation beyond the state of the art.",
          "An extended IEEE conference paper needs at least 30% substantial new content.",
          "For previously rejected work, explain revisions responding to earlier feedback."
        ],
        "process": [
          "A five-to-eight-page OJCAS submission channel also provides presentation at an ISCAS special session (2027 cycle)."
        ],
        "sources": [
          {
            "label": "OJCAS Manuscript Submission Guide",
            "url": "https://ieee-cas.org/publication/OJCAS/ojcas-manuscript-submission-guide"
          },
          {
            "label": "OJCAS Special Session @ ISCAS 2027 (PDF)",
            "url": "https://ieee-cas.org/files/ieeecass/2026-07/ojcas_special_session_cfp_2026_0.pdf"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": []
    },
    {
      "id": "tcad",
      "short": "TCAD",
      "name": "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems",
      "kind": "journal",
      "family": "eda",
      "tier": 1,
      "url": "https://ieee-ceda.org/node/24",
      "topics": {
        "digital_ic": 1,
        "analog_rf": 1,
        "memory_cim": 1,
        "ai_hw": 1,
        "fpga": 2,
        "eda": 3,
        "comp_arch": 1,
        "dsp_comm": 0,
        "security": 2,
        "low_power": 2,
        "test_verif": 3,
        "emerging": 1,
        "biomed": 0
      },
      "contrib": {
        "arch": 1,
        "circuit": 0,
        "codesign": 1,
        "eda": 2,
        "system": 0,
        "survey": 1
      },
      "lengths": [
        "long",
        "short"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "simulation",
          "synthesis",
          "layout",
          "analysis"
        ],
        "penalty": 0.9
      },
      "official": {
        "scope": "Computer-aided design for ICs and systems with analog, digital, mixed-signal, optical or microwave components.",
        "format": "Regular paper up to 14 pages; Transactions Brief up to five pages. IEEE two-column, at least 10-point font; noncompliant manuscripts are returned.",
        "criteria": [
          "Disclose peer-reviewed versions submitted to conferences or journals in the past two years, regardless of outcome.",
          "For previously rejected versions, describe how reviewer/editor comments were addressed."
        ],
        "sources": [
          {
            "label": "TCAD Paper Submission Instructions",
            "url": "https://ieee-ceda.org/node/25"
          },
          {
            "label": "TCAD – Publication page",
            "url": "https://ieee-ceda.org/node/24"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "Use standard benchmarks and compare runtime and solution quality against strong current methods."
      ]
    },
    {
      "id": "dac",
      "short": "DAC",
      "name": "ACM/IEEE Design Automation Conference",
      "kind": "conference",
      "family": "eda",
      "tier": 1,
      "url": "https://dac.com/",
      "topics": {
        "digital_ic": 2,
        "analog_rf": 1,
        "memory_cim": 2,
        "ai_hw": 3,
        "fpga": 2,
        "eda": 3,
        "comp_arch": 2,
        "dsp_comm": 0,
        "security": 3,
        "low_power": 2,
        "test_verif": 2,
        "emerging": 2,
        "biomed": 0
      },
      "contrib": {
        "arch": 2,
        "circuit": 0,
        "codesign": 2,
        "eda": 2,
        "system": 1,
        "survey": 0
      },
      "lengths": [
        "conf"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "simulation",
          "synthesis",
          "layout",
          "fpga_board",
          "silicon"
        ],
        "penalty": 0.95
      },
      "official": {
        "scope": "Leading conference for electronic design and design automation, including AI, design, systems, EDA and security.",
        "format": "Up to six content pages plus one references-only page in the ACM two-column template; content on the references page causes desk rejection. Double-blind review.",
        "criteria": [
          "Technical quality of the design, solution or method.",
          "Originality and improvement over prior approaches, with direct comparisons.",
          "Quantitative significance, such as runtime, optimization or design-time savings.",
          "Experimental evidence; industrial-scale designs and widely accepted benchmarks are especially valued.",
          "Discuss limitations and potential improvements.",
          "Clear English, organization and presentation.",
          "Submit a complete paper; preliminary work is disadvantaged.",
          "Anonymize names, affiliations, self-citations and PDF metadata as required."
        ],
        "process": [
          "Research-track acceptance was about 20–25% in 2026."
        ],
        "sources": [
          {
            "label": "DAC 2026 Research Manuscript Submissions",
            "url": "https://dac.com/2026/research-manuscript-submissions"
          },
          {
            "label": "DAC 2026 Research FAQ",
            "url": "https://dac.com/2026/research-frequently-asked-questions"
          },
          {
            "label": "IEEE CEDA – DAC 2026 Call for Contributions",
            "url": "https://ieee-ceda.org/post/announcement/dac-2026-call-contributions"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "Select the right AI/design topic for accelerator architecture; cite your work in the third person."
      ]
    },
    {
      "id": "iccad",
      "short": "ICCAD",
      "name": "IEEE/ACM International Conference on Computer-Aided Design",
      "kind": "conference",
      "family": "eda",
      "tier": 1,
      "url": "https://iccad.com/",
      "topics": {
        "digital_ic": 1,
        "analog_rf": 1,
        "memory_cim": 1,
        "ai_hw": 2,
        "fpga": 2,
        "eda": 3,
        "comp_arch": 1,
        "dsp_comm": 0,
        "security": 2,
        "low_power": 2,
        "test_verif": 3,
        "emerging": 2,
        "biomed": 0
      },
      "contrib": {
        "arch": 1,
        "circuit": 0,
        "codesign": 1,
        "eda": 2,
        "system": 0,
        "survey": 0
      },
      "lengths": [
        "conf"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "simulation",
          "synthesis",
          "layout",
          "analysis"
        ],
        "penalty": 0.9
      },
      "official": {
        "scope": "EDA from device physics to system architecture, including synthesis, verification, physical design, simulation, reliability, manufacturing, 3D ICs/chiplets, security and low power; 2026 highlights AI for CAD and CAD for AI accelerators.",
        "format": "Accepted papers: up to six content pages plus one references page, with up to two paid additional content pages; double-blind review and rebuttal.",
        "criteria": [
          "Papers are generally evaluated as complete work; preliminary work is disadvantaged (2025 guidelines)."
        ],
        "process": [
          "Camera-ready content should match the reviewed version apart from authorship, corrections and requested edits."
        ],
        "sources": [
          {
            "label": "ICCAD 2026 Call for Papers",
            "url": "https://iccad.com/2026/call-for-papers"
          },
          {
            "label": "ICCAD 2026 Final Author Instructions",
            "url": "https://iccad.com/2026/final-author-instructions"
          },
          {
            "label": "ICCAD 2025 Initial Author Information",
            "url": "https://2025.iccad.com/authors/initial-author-information"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": []
    },
    {
      "id": "date",
      "short": "DATE",
      "name": "Design, Automation and Test in Europe",
      "kind": "conference",
      "family": "eda",
      "tier": 2,
      "url": "https://www.date-conference.com/",
      "topics": {
        "digital_ic": 2,
        "analog_rf": 1,
        "memory_cim": 2,
        "ai_hw": 2,
        "fpga": 2,
        "eda": 3,
        "comp_arch": 2,
        "dsp_comm": 0,
        "security": 2,
        "low_power": 2,
        "test_verif": 3,
        "emerging": 2,
        "biomed": 1
      },
      "contrib": {
        "arch": 2,
        "circuit": 0,
        "codesign": 2,
        "eda": 2,
        "system": 2,
        "survey": 0
      },
      "lengths": [
        "conf"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "simulation",
          "synthesis",
          "layout",
          "fpga_board",
          "silicon"
        ],
        "penalty": 0.95
      },
      "official": {
        "scope": "European event for design, automation, testing and manufacturing of electronic circuits and systems, with D (design methods and hardware architecture), A (applications), T (test/reliability), and E (embedded systems) tracks.",
        "format": "Consult current Research Papers CFP for submission instructions.",
        "criteria": [
          "Track A prioritizes innovative or record-setting design/test methods and viable solutions for future silicon and embedded systems."
        ],
        "sources": [
          {
            "label": "DATE 2027 Call for Papers",
            "url": "https://www.date-conference.com/call-for-papers"
          },
          {
            "label": "DATE 2027 TPC / tracks",
            "url": "https://www.date-conference.com/tpc"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": []
    },
    {
      "id": "aspdac",
      "short": "ASP-DAC",
      "name": "Asia and South Pacific Design Automation Conference",
      "kind": "conference",
      "family": "eda",
      "tier": 2,
      "url": "https://www.aspdac.com/",
      "topics": {
        "digital_ic": 2,
        "analog_rf": 1,
        "memory_cim": 1,
        "ai_hw": 2,
        "fpga": 2,
        "eda": 3,
        "comp_arch": 1,
        "dsp_comm": 0,
        "security": 2,
        "low_power": 2,
        "test_verif": 2,
        "emerging": 2,
        "biomed": 0
      },
      "contrib": {
        "arch": 1,
        "circuit": 1,
        "codesign": 1,
        "eda": 2,
        "system": 1,
        "survey": 0
      },
      "lengths": [
        "conf"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "simulation",
          "synthesis",
          "layout",
          "analysis"
        ],
        "penalty": 0.95
      },
      "official": {
        "scope": "Asia/South Pacific forum for VLSI design automation, covering design/EDA theory and practice.",
        "format": "Full paper up to six PDF pages with anonymous review (2025 CFP).",
        "criteria": [
          "Open-source software accompanying submissions is strongly encouraged."
        ],
        "process": [
          "Selected papers may be invited to extend into a special issue of Integration, the VLSI Journal (2025 CFP)."
        ],
        "sources": [
          {
            "label": "ASP-DAC 2025 CFP (PDF)",
            "url": "https://ieee-cas.org/files/ieeecass/2024-03/ASPDAC_2025_CFP.pdf"
          },
          {
            "label": "ASP-DAC 2026 CFP",
            "url": "https://www.aspdac.com/aspdac2026/cfp"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "The University LSI Design Contest is an option for university chip designs."
      ]
    },
    {
      "id": "isca",
      "short": "ISCA",
      "name": "IEEE/ACM International Symposium on Computer Architecture",
      "kind": "conference",
      "family": "arch",
      "tier": 1,
      "url": "https://www.iscaconf.org/",
      "topics": {
        "digital_ic": 1,
        "analog_rf": 0,
        "memory_cim": 2,
        "ai_hw": 3,
        "fpga": 1,
        "eda": 0,
        "comp_arch": 3,
        "dsp_comm": 0,
        "security": 2,
        "low_power": 2,
        "test_verif": 0,
        "emerging": 2,
        "biomed": 0
      },
      "contrib": {
        "arch": 2,
        "circuit": 0,
        "codesign": 2,
        "eda": 0,
        "system": 1,
        "survey": 0
      },
      "lengths": [
        "long"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "simulation",
          "fpga_board",
          "silicon",
          "analysis"
        ],
        "penalty": 0.9
      },
      "official": {
        "scope": "Leading forum for new ideas and experimental results in computer architecture, especially forward-looking work.",
        "format": "Up to 11 pages excluding references; unlimited references, listing every author (no “et al.”).",
        "criteria": [
          "Offer forward-looking, original work supported by evaluation.",
          "Anonymize according to review rules and follow text/figure reuse policies."
        ],
        "sources": [
          {
            "label": "ISCA 2026 Call for Papers",
            "url": "https://iscaconf.org/isca2026/submit/callforpapers.php"
          },
          {
            "label": "ISCA 2026 Submission Guidelines",
            "url": "https://www.iscaconf.org/isca2026/submit/guidelines.php"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "Explain why an idea works through breakdowns and sensitivity, against a strong baseline."
      ]
    },
    {
      "id": "micro",
      "short": "MICRO",
      "name": "IEEE/ACM International Symposium on Microarchitecture",
      "kind": "conference",
      "family": "arch",
      "tier": 1,
      "url": "https://www.microarch.org/",
      "topics": {
        "digital_ic": 1,
        "analog_rf": 0,
        "memory_cim": 2,
        "ai_hw": 3,
        "fpga": 1,
        "eda": 0,
        "comp_arch": 3,
        "dsp_comm": 0,
        "security": 2,
        "low_power": 2,
        "test_verif": 0,
        "emerging": 2,
        "biomed": 0
      },
      "contrib": {
        "arch": 2,
        "circuit": 0,
        "codesign": 2,
        "eda": 0,
        "system": 1,
        "survey": 0
      },
      "lengths": [
        "long"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "simulation",
          "fpga_board",
          "silicon",
          "analysis"
        ],
        "penalty": 0.9
      },
      "official": {
        "scope": "Leading forum for microarchitecture, compilers, hardware/software interfaces and advanced computing/communication systems.",
        "format": "Up to 11 pages excluding references, with no appendix; unlimited references with full author lists; do not manipulate formatting to fit more text.",
        "criteria": [
          "Different paper types warrant appropriate evaluation: established-platform work needs stronger evidence; new directions may use lighter evaluation while remaining valuable.",
          "Strict double-blind rules; violations can cause desk rejection."
        ],
        "sources": [
          {
            "label": "MICRO 2026 Submission Guidelines",
            "url": "https://www.microarch.org/micro59/submit/guidelines.php"
          },
          {
            "label": "MICRO 2026 Call for Papers",
            "url": "https://www.microarch.org/micro59/submit/papers.php"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": []
    },
    {
      "id": "hpca",
      "short": "HPCA",
      "name": "IEEE International Symposium on High-Performance Computer Architecture",
      "kind": "conference",
      "family": "arch",
      "tier": 1,
      "url": "https://conf.researchr.org/home/hpca-2027/",
      "topics": {
        "digital_ic": 1,
        "analog_rf": 0,
        "memory_cim": 2,
        "ai_hw": 3,
        "fpga": 1,
        "eda": 0,
        "comp_arch": 3,
        "dsp_comm": 0,
        "security": 2,
        "low_power": 2,
        "test_verif": 0,
        "emerging": 2,
        "biomed": 0
      },
      "contrib": {
        "arch": 2,
        "circuit": 0,
        "codesign": 2,
        "eda": 0,
        "system": 1,
        "survey": 0
      },
      "lengths": [
        "long"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "simulation",
          "fpga_board",
          "silicon",
          "analysis"
        ],
        "penalty": 0.9
      },
      "official": {
        "scope": "Leading forum for computer-architecture research, including evaluation and measurement of real computing systems.",
        "format": "Up to 11 pages excluding references using an IEEEtran-based template; unlimited references, listing all authors.",
        "criteria": [
          "Use an appropriate evaluation method; modeling and simulation are accepted among other methods."
        ],
        "process": [
          "Designated authors may be asked to review other papers on time."
        ],
        "sources": [
          {
            "label": "HPCA 2027 Main Conference CFP",
            "url": "https://conf.researchr.org/track/hpca-2027/hpca-2027-main-conference"
          },
          {
            "label": "HPCA 2027 submission template (PDF)",
            "url": "https://conf.researchr.org/getImage/hpca-2027/orig/hpca2027_template.pdf"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": []
    },
    {
      "id": "cal",
      "short": "IEEE CAL",
      "name": "IEEE Computer Architecture Letters",
      "kind": "journal",
      "family": "arch",
      "tier": 2,
      "url": "https://computer.org/digital-library/journals/ca/cfp-ieee-computer-architecture-letters",
      "topics": {
        "digital_ic": 1,
        "analog_rf": 0,
        "memory_cim": 2,
        "ai_hw": 3,
        "fpga": 1,
        "eda": 0,
        "comp_arch": 3,
        "dsp_comm": 0,
        "security": 2,
        "low_power": 2,
        "test_verif": 0,
        "emerging": 2,
        "biomed": 0
      },
      "contrib": {
        "arch": 2,
        "circuit": 0,
        "codesign": 1,
        "eda": 0,
        "system": 1,
        "survey": 0
      },
      "lengths": [
        "short"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "simulation",
          "fpga_board",
          "silicon",
          "analysis"
        ],
        "penalty": 0.9
      },
      "official": {
        "scope": "Rapid publication of early, high-impact results in uniprocessor/multiprocessor systems, architecture, microarchitecture and workloads.",
        "format": "At most four pages including figures, tables and references; overlength papers are returned without review.",
        "criteria": [
          "Offer a new idea and/or noteworthy insight with potential for broad impact.",
          "Under IEEE Computer Society rules, a CAL paper pending a final decision must not be submitted to a conference."
        ],
        "sources": [
          {
            "label": "IEEE CAL – Call for Papers",
            "url": "https://computer.org/digital-library/journals/ca/cfp-ieee-computer-architecture-letters"
          },
          {
            "label": "SIGARCH – CAL update and FAQs",
            "url": "https://www.sigarch.org/ieee-computer-architecture-letters-cal-an-update-and-faqs/"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": []
    },
    {
      "id": "isfpga",
      "short": "FPGA (ISFPGA)",
      "name": "ACM/SIGDA International Symposium on Field-Programmable Gate Arrays",
      "kind": "conference",
      "family": "fpga",
      "tier": 1,
      "url": "https://isfpga.org/",
      "topics": {
        "digital_ic": 1,
        "analog_rf": 0,
        "memory_cim": 1,
        "ai_hw": 2,
        "fpga": 3,
        "eda": 2,
        "comp_arch": 2,
        "dsp_comm": 1,
        "security": 1,
        "low_power": 1,
        "test_verif": 1,
        "emerging": 1,
        "biomed": 0
      },
      "contrib": {
        "arch": 2,
        "circuit": 1,
        "codesign": 2,
        "eda": 2,
        "system": 2,
        "survey": 0
      },
      "lengths": [
        "long",
        "conf"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "fpga_board"
        ],
        "penalty": 0.7
      },
      "official": {
        "scope": "Main FPGA research symposium: FPGA architecture, circuit design, CAD, high-level tools, FPGA computing systems and applications that exploit FPGA capabilities or substantially improve on CPU/GPU.",
        "format": "Regular papers up to ten pages and short papers up to six, excluding references, in ACM sigconf format; evaluated in the submitted category (2024 CFP; recheck current CFP).",
        "criteria": [
          "Anonymize for double-blind review; arXiv is not disqualifying but is discouraged.",
          "Application work should exploit FPGA-specific capability or significantly outperform CPU/GPU."
        ],
        "process": [
          "Optional ACM artifact evaluation does not affect acceptance.",
          "Outstanding papers may be invited to extend for ACM TRETS."
        ],
        "sources": [
          {
            "label": "SIGARCH – FPGA 2024 Call for Papers",
            "url": "https://www.sigarch.org/call-contributions/isfpga/"
          },
          {
            "label": "SIGARCH – FPGA 2025 Call for Papers",
            "url": "https://www.sigarch.org/call-contributions/fpga-2025/"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "Report routed Fmax, LUT/FF/DSP/BRAM, measured board power and end-to-end throughput; compare with CPU/GPU for applications."
      ]
    },
    {
      "id": "fccm",
      "short": "FCCM",
      "name": "IEEE Symposium on Field-Programmable Custom Computing Machines",
      "kind": "conference",
      "family": "fpga",
      "tier": 2,
      "url": "https://www.fccm.org/",
      "topics": {
        "digital_ic": 1,
        "analog_rf": 0,
        "memory_cim": 1,
        "ai_hw": 2,
        "fpga": 3,
        "eda": 2,
        "comp_arch": 2,
        "dsp_comm": 2,
        "security": 2,
        "low_power": 1,
        "test_verif": 0,
        "emerging": 1,
        "biomed": 0
      },
      "contrib": {
        "arch": 2,
        "circuit": 0,
        "codesign": 2,
        "eda": 2,
        "system": 2,
        "survey": 0
      },
      "lengths": [
        "conf",
        "short"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "fpga_board"
        ],
        "penalty": 0.7
      },
      "official": {
        "scope": "Forum for FPGA and reconfigurable computing, including architecture, tools/programming models, runtime reconfiguration, security and applications.",
        "format": "Consult the current CFP; a journal track with ACM TRETS has existed since 2024.",
        "criteria": [
          "Application papers should explain how reconfigurability is exploited and identify reusable lessons beyond porting an application to an FPGA (2018 CFP)."
        ],
        "process": [
          "At least one author must present in person or the paper may be removed from IEEE Xplore."
        ],
        "sources": [
          {
            "label": "SIGARCH – FCCM 2026 CFP",
            "url": "https://www.sigarch.org/call-contributions/fccm-2026/"
          },
          {
            "label": "SIGARCH – FCCM 2024 CFP (Journal Track)",
            "url": "https://www.sigarch.org/call-contributions/fccm-2024"
          },
          {
            "label": "SIGARCH – FCCM 2018 CFP",
            "url": "https://www.sigarch.org/call-contributions/fccm-2018/"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": []
    },
    {
      "id": "fpl",
      "short": "FPL",
      "name": "International Conference on Field-Programmable Logic and Applications",
      "kind": "conference",
      "family": "fpga",
      "tier": 2,
      "url": "https://2026.fpl.org/",
      "topics": {
        "digital_ic": 1,
        "analog_rf": 0,
        "memory_cim": 1,
        "ai_hw": 3,
        "fpga": 3,
        "eda": 2,
        "comp_arch": 2,
        "dsp_comm": 2,
        "security": 2,
        "low_power": 1,
        "test_verif": 1,
        "emerging": 1,
        "biomed": 0
      },
      "contrib": {
        "arch": 2,
        "circuit": 0,
        "codesign": 2,
        "eda": 2,
        "system": 2,
        "survey": 0
      },
      "lengths": [
        "conf",
        "short"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "fpga_board"
        ],
        "penalty": 0.7
      },
      "official": {
        "scope": "Major conference on programmable logic and reconfigurable computing: architecture, design methods/tools, applications and AI/ML acceleration.",
        "format": "Long paper up to eight pages plus two reference pages; short paper up to five plus one reference page. IEEE two-column format; overlength is automatically rejected; no extra-page purchase (2026 CFP).",
        "criteria": [
          "Page limits are mandatory; overlength submissions are automatically rejected."
        ],
        "sources": [
          {
            "label": "FPL 2026 Call for Papers (EasyChair)",
            "url": "https://easychair.org/cfp/fpl2026"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": []
    },
    {
      "id": "fpt",
      "short": "FPT",
      "name": "International Conference on Field-Programmable Technology",
      "kind": "conference",
      "family": "fpga",
      "tier": 3,
      "url": "https://fpt2026.uark.edu/",
      "topics": {
        "digital_ic": 1,
        "analog_rf": 0,
        "memory_cim": 1,
        "ai_hw": 2,
        "fpga": 3,
        "eda": 2,
        "comp_arch": 1,
        "dsp_comm": 2,
        "security": 1,
        "low_power": 1,
        "test_verif": 1,
        "emerging": 1,
        "biomed": 0
      },
      "contrib": {
        "arch": 2,
        "circuit": 0,
        "codesign": 1,
        "eda": 2,
        "system": 2,
        "survey": 1
      },
      "lengths": [
        "conf",
        "short"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "fpga_board"
        ],
        "penalty": 0.75
      },
      "official": {
        "scope": "Asia-Pacific conference on programmable technologies, including FPGA, CPLD, CGRA, tools, architectures and applications; optional ACM TRETS journal track.",
        "format": "Consult the current CFP for full, short and journal-track paper formats.",
        "criteria": [
          "Application work should emphasize a new design technique, a new use of embedded resources, or clearly quantified system-level benefits (2021 CFP)."
        ],
        "sources": [
          {
            "label": "FPT'21 Call for Papers",
            "url": "https://parallel.auckland.ac.nz/fpt21/cfp.html"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": []
    },
    {
      "id": "trets",
      "short": "TRETS",
      "name": "ACM Transactions on Reconfigurable Technology and Systems",
      "kind": "journal",
      "family": "fpga",
      "tier": 2,
      "url": "https://dl.acm.org/journal/trets",
      "topics": {
        "digital_ic": 1,
        "analog_rf": 0,
        "memory_cim": 1,
        "ai_hw": 2,
        "fpga": 3,
        "eda": 2,
        "comp_arch": 2,
        "dsp_comm": 1,
        "security": 1,
        "low_power": 1,
        "test_verif": 1,
        "emerging": 1,
        "biomed": 0
      },
      "contrib": {
        "arch": 2,
        "circuit": 0,
        "codesign": 2,
        "eda": 2,
        "system": 2,
        "survey": 1
      },
      "lengths": [
        "long"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "fpga_board"
        ],
        "penalty": 0.75
      },
      "official": {
        "scope": "ACM journal for reconfigurable systems and enabling technology, including architecture, programming environments, languages/compilers and demonstrably successful applications.",
        "format": "Consult current ACM TRETS author instructions; journal tracks are coordinated with FCCM and FPT.",
        "criteria": [],
        "process": [
          "A venue-specific official review rubric has not been extracted here; consult TRETS author pages."
        ],
        "sources": [
          {
            "label": "SIGARCH – FCCM 2024 CFP (TRETS Journal Track)",
            "url": "https://www.sigarch.org/call-contributions/fccm-2024"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": []
    },
    {
      "id": "iscas",
      "short": "ISCAS",
      "name": "IEEE International Symposium on Circuits and Systems",
      "kind": "conference",
      "family": "cas",
      "tier": 3,
      "url": "https://2027.ieee-iscas.org/",
      "topics": {
        "digital_ic": 3,
        "analog_rf": 3,
        "memory_cim": 2,
        "ai_hw": 2,
        "fpga": 2,
        "eda": 1,
        "comp_arch": 1,
        "dsp_comm": 3,
        "security": 2,
        "low_power": 2,
        "test_verif": 1,
        "emerging": 3,
        "biomed": 3
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 2,
        "eda": 1,
        "system": 2,
        "survey": 1
      },
      "lengths": [
        "short"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "simulation",
          "synthesis",
          "layout",
          "fpga_board",
          "silicon"
        ],
        "penalty": 0.95
      },
      "official": {
        "scope": "IEEE CAS flagship conference on circuit and system theory, design and implementation, including digital ICs, neuromorphic computing, AI, DSP, biomedical circuits and beyond-CMOS.",
        "format": "Consult current ISCAS author instructions; the 2027 CFP does not state a page limit.",
        "criteria": [
          "Work should generally contribute new circuits-and-systems research beyond the state of the art."
        ],
        "process": [
          "Selected papers may be invited to extend for IEEE CAS journals."
        ],
        "sources": [
          {
            "label": "ISCAS 2027 Call for Technical Contributions (PDF)",
            "url": "https://ieee-cas.org/files/ieeecass/2026-07/iscas2027-cfp.pdf"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "A possible venue for initial results, with subsequent journal extension when there is substantial new content."
      ]
    },
    {
      "id": "aicas",
      "short": "AICAS",
      "name": "IEEE International Conference on Artificial Intelligence Circuits and Systems",
      "kind": "conference",
      "family": "cas",
      "tier": 3,
      "url": "https://2027.ieee-aicas.org/",
      "topics": {
        "digital_ic": 2,
        "analog_rf": 1,
        "memory_cim": 3,
        "ai_hw": 3,
        "fpga": 2,
        "eda": 1,
        "comp_arch": 2,
        "dsp_comm": 1,
        "security": 1,
        "low_power": 2,
        "test_verif": 0,
        "emerging": 3,
        "biomed": 1
      },
      "contrib": {
        "arch": 2,
        "circuit": 1,
        "codesign": 2,
        "eda": 1,
        "system": 2,
        "survey": 0
      },
      "lengths": [
        "short"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "simulation",
          "synthesis",
          "layout",
          "fpga_board",
          "silicon"
        ],
        "penalty": 0.95
      },
      "official": {
        "scope": "IEEE CAS conference for AI circuits and systems: compute-in-memory, AI architectures/devices, LLM circuits, hardware/software codesign, AI design automation, neuromorphic and applications.",
        "format": "Four content pages plus optional fifth page solely for references (2026 CFP); present in person.",
        "criteria": [
          "Work must not be submitted to another journal or conference.",
          "An author must present in person."
        ],
        "process": [
          "Best papers may be invited to TCASAI or TVLSI special issues (2026 CFP)."
        ],
        "sources": [
          {
            "label": "AICAS 2026 CFP (PDF)",
            "url": "https://ieee-cas.org/files/ieeecass/2025-06/AICAS-2026_CFP_Updated.pdf"
          },
          {
            "label": "AICAS 2027 (EasyChair CFP)",
            "url": "https://easychair.org/cfp/AICAS2027"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": []
    },
    {
      "id": "access",
      "short": "IEEE Access",
      "name": "IEEE Access",
      "kind": "journal",
      "family": "broad",
      "tier": 3,
      "url": "https://ieeeaccess.ieee.org/",
      "topics": {
        "digital_ic": 2,
        "analog_rf": 2,
        "memory_cim": 2,
        "ai_hw": 2,
        "fpga": 2,
        "eda": 2,
        "comp_arch": 2,
        "dsp_comm": 2,
        "security": 2,
        "low_power": 2,
        "test_verif": 2,
        "emerging": 2,
        "biomed": 2
      },
      "contrib": {
        "arch": 1,
        "circuit": 1,
        "codesign": 1,
        "eda": 1,
        "system": 1,
        "survey": 2
      },
      "lengths": [
        "short",
        "conf",
        "long"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "simulation",
          "synthesis",
          "layout",
          "fpga_board",
          "silicon",
          "analysis"
        ],
        "penalty": 1
      },
      "official": {
        "scope": "Multidisciplinary open-access IEEE journal; work must be original, technically sound and clearly presented.",
        "format": "No page limit; two-column IEEE Access template; matching Word/LaTeX source and PDF and all-author biographies required. APC applies.",
        "criteria": [
          "Does the paper contribute to the body of knowledge and is it technically sound?",
          "Very high novelty is not required, but the work must differ from prior publications and be correct.",
          "Show clear progress beyond the state of the art or the submission may be rejected without detailed feedback."
        ],
        "process": [
          "Binary accept/reject, single-anonymous review, at least two reviewers per round.",
          "Typical submission-to-publication time is four to six weeks; reported average acceptance about 27%."
        ],
        "sources": [
          {
            "label": "IEEE Access – Reviewer Guidelines",
            "url": "https://ieeeaccess.ieee.org/reviewers/reviewer-guidelines/"
          },
          {
            "label": "IEEE Access – Stages of Peer Review",
            "url": "https://ieeeaccess.ieee.org/authors/stages-of-peer-review/"
          },
          {
            "label": "IEEE Access – Reviewer Information (PDF)",
            "url": "https://ieeeaccess.ieee.org/wp-content/uploads/2025/09/Reviewer-Information.pdf"
          },
          {
            "label": "IEEE Access – Submission Guidelines",
            "url": "https://ieeeaccess.ieee.org/authors/submission-guidelines/"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "A substantially complete initial submission matters under binary review."
      ]
    },
    {
      "id": "icdv",
      "short": "ICDV",
      "name": "International Conference on Integrated Circuits, Design, and Verification (Vietnam)",
      "kind": "conference",
      "family": "cas",
      "tier": 3,
      "url": "http://icdv-conf.org",
      "topics": {
        "digital_ic": 3,
        "analog_rf": 2,
        "memory_cim": 2,
        "ai_hw": 2,
        "fpga": 2,
        "eda": 2,
        "comp_arch": 1,
        "dsp_comm": 1,
        "security": 2,
        "low_power": 2,
        "test_verif": 3,
        "emerging": 1,
        "biomed": 1
      },
      "contrib": {
        "arch": 2,
        "circuit": 2,
        "codesign": 1,
        "eda": 1,
        "system": 2,
        "survey": 0
      },
      "lengths": [
        "short",
        "conf"
      ],
      "evidence": {
        "need": [],
        "prefer": [
          "simulation",
          "synthesis",
          "layout",
          "fpga_board",
          "silicon"
        ],
        "penalty": 0.95
      },
      "official": {
        "scope": "Forum for exchanging semiconductor ideas and research results, including chips, circuit design and applications, organized by IEEE CAS Vietnam Chapter with technical support from IEEE SSCS Vietnam and IEICE Vietnam Section.",
        "format": "Consult current conference author instructions and template.",
        "criteria": [],
        "process": [
          "Prior ICDV proceedings were indexed by Scopus according to the 2024 CFP."
        ],
        "sources": [
          {
            "label": "ICDV 2024 CFP (VNU-ITI)",
            "url": "https://iti.vnu.edu.vn/su-kien/call-for-papers-the-9th-international-conference-on-integrated-circuits-design-and-verification-icdv-2024/"
          },
          {
            "label": "ICDV 2024 CFP (PDF, IEEE CASS)",
            "url": "https://ieee-cas.org/files/ieeecass/2024-01/ICDV-C4P.pdf"
          }
        ],
        "checked": "2026-12-20"
      },
      "tips": [
        "Fits early results, student papers and regional networking; later journal extension requires substantial added material."
      ]
    }
  ],
  "topics": [
    [
      "ai_hw",
      "AI hardware / accelerators"
    ],
    [
      "fpga",
      "FPGA / reconfigurable computing"
    ],
    [
      "digital_ic",
      "Digital IC / VLSI / SoC"
    ],
    [
      "analog_rf",
      "Analog / mixed-signal / RF"
    ],
    [
      "memory_cim",
      "Memory / compute-in-memory (CIM)"
    ],
    [
      "comp_arch",
      "Computer architecture / microarchitecture"
    ],
    [
      "eda",
      "EDA / CAD / design automation"
    ],
    [
      "dsp_comm",
      "Signal processing / communications / radar"
    ],
    [
      "security",
      "Hardware security / cryptography"
    ],
    [
      "low_power",
      "Low-power design / IoT / power management"
    ],
    [
      "test_verif",
      "Verification / testing / reliability"
    ],
    [
      "emerging",
      "Neuromorphic / emerging devices / asynchronous circuits"
    ],
    [
      "biomed",
      "Biomedical circuits / sensors"
    ]
  ],
  "evidence": [
    [
      "analysis",
      "Analysis / theoretical model"
    ],
    [
      "simulation",
      "Simulation (functional, cycle-level, architecture)"
    ],
    [
      "synthesis",
      "RTL synthesis measurements"
    ],
    [
      "layout",
      "ASIC place-and-route / layout (no fabricated chip)"
    ],
    [
      "fpga_board",
      "Measured FPGA board prototype"
    ],
    [
      "silicon",
      "Measured fabricated chip (post-tapeout)"
    ]
  ],
  "contrib": [
    [
      "arch",
      "New architecture / accelerator"
    ],
    [
      "circuit",
      "Circuit technique (gate / transistor level)"
    ],
    [
      "codesign",
      "Algorithm–hardware codesign"
    ],
    [
      "eda",
      "Design method / EDA tool"
    ],
    [
      "system",
      "System / prototype / application"
    ],
    [
      "survey",
      "Survey / tutorial"
    ]
  ],
  "keywords": {
    "ai_hw": [
      "ai",
      "dnn",
      "cnn",
      "rnn",
      "lstm",
      "transformer",
      "llm",
      "neural network",
      "deep learning",
      "machine learning",
      "accelerator",
      "npu",
      "inference",
      "quantization",
      "quantized",
      "har",
      "recognition"
    ],
    "fpga": [
      "fpga",
      "reconfigur",
      "hls",
      "high-level synthesis",
      "zynq",
      "ultrascale",
      "versal",
      "cyclone",
      "agilex",
      "de10",
      "vivado",
      "quartus",
      "bitstream"
    ],
    "digital_ic": [
      "asic",
      "rtl",
      "vlsi",
      "soc",
      "risc-v",
      "riscv",
      "processor",
      "cpu",
      "mcu",
      "pipeline",
      "tapeout",
      "tape-out",
      "digital ic",
      "sky130",
      "tiny tapeout"
    ],
    "analog_rf": [
      "analog",
      "adc",
      "dac",
      "pll",
      "lna",
      "mixer",
      "mixed-signal",
      "bandgap",
      "ldo",
      "tdc",
      "time-to-digital",
      " rf "
    ],
    "memory_cim": [
      "sram",
      "dram",
      "cim",
      "in-memory",
      "near-memory",
      "memory",
      "cache"
    ],
    "eda": [
      "eda",
      " cad",
      "placement",
      "routing",
      "logic synthesis",
      "openroad",
      "yosys",
      "librelane",
      "timing analysis",
      "floorplan",
      "design automation"
    ],
    "comp_arch": [
      "microarchitecture",
      "gpu",
      "simd",
      "multicore",
      "datacenter",
      "network-on-chip",
      " noc",
      "coherence",
      "computer architecture"
    ],
    "dsp_comm": [
      "radar",
      "fmcw",
      "signal processing",
      "fft",
      "5g",
      "ofdm",
      "communication",
      "mimo",
      "csi",
      "sdr",
      "filter",
      "micro-doppler"
    ],
    "security": [
      "security",
      "crypto",
      "cryptography",
      "aes",
      "ascon",
      "speck",
      "puf",
      "side-channel",
      "post-quantum",
      "trojan",
      "encryption"
    ],
    "low_power": [
      "low power",
      "low-power",
      "energy-efficient",
      "iot",
      "edge",
      "wearable",
      "dvfs",
      "near-threshold",
      "subthreshold",
      "power management"
    ],
    "test_verif": [
      "verification",
      "testing",
      "dft",
      "atpg",
      "uvm",
      "formal",
      "reliability",
      "fault"
    ],
    "emerging": [
      "neuromorphic",
      "spiking",
      "snn",
      "memristor",
      "rram",
      "quantum computing",
      "photonic",
      "stochastic",
      "asynchronous",
      "clockless"
    ],
    "biomed": [
      "biomedical",
      "ecg",
      "eeg",
      "implant",
      "health",
      "dental",
      "x-ray",
      "medical"
    ]
  }
};
  if (typeof module !== "undefined" && module.exports) module.exports = DB;
  else root.HW_VENUE_DB = DB;
})(typeof window !== "undefined" ? window : this);
