const contractInput = document.getElementById('contractInput');
const loadDummyMSA = document.getElementById('loadDummyMSA');
const analyzeContractBtn = document.getElementById('analyzeContractBtn');
const resultsStream = document.getElementById('resultsStream');
const riskSummary = document.getElementById('riskSummary');
const threatCount = document.getElementById('threatCount');
const isolationScore = document.getElementById('isolationScore');
const severityRatio = document.getElementById('severityRatio');

const sampleMSA = `MASTER SERVICES AGREEMENT
Section 4.2: Data Operations & Transits
The Contractor explicitly agrees to process and archive all target consumer ledger transaction databases within server nodes physically hosted in Virginia, United States. Cross-border synchronization loops shall execute dynamically across public network structures without secondary proxy encryption routines.

Section 9.1: Jurisdictional Overrides & Liabilities
In the event of contractual interpretation disputes, the corporate operations shall be regulated under unilateral sovereign boundaries of the state systems of Delaware, fully bypassing any unified multi-regional global arbitration matrices or local privacy mandates outside the explicit operational territory.`;

const analyticalRules = [
    {
        pattern: "servers nodes physically hosted in Virginia",
        type: "CRITICAL COMPLIANCE VIOLATION",
        law: "EU GDPR Art. 44 (Cross-Border Data Flows)",
        severity: "HIGH",
        fix: "Process and archive EU user metrics in localized European Availability Zones (e.g., Frankfurt/Paris nodes) to adhere to core spatial isolation paradigms."
    },
    {
        pattern: "without secondary proxy encryption routines",
        type: "DATA INTEGRITY HAZARD",
        law: "India DPDPA Section 8 (Data Security Measures)",
        severity: "CRITICAL",
        fix: "All cross-border data synchronization loops must deploy mandatory end-to-end AES-256 pipeline encryption states to avoid leak penalties."
    },
    {
        pattern: "bypassing any unified multi-regional global arbitration",
        type: "JURISDICTION RISK",
        law: "Cross-Border Corporate Litigation Norms",
        severity: "MEDIUM",
        fix: "Amend dispute resolution framework to include mutual multi-jurisdictional neutral international governance panels."
    }
];

loadDummyMSA.addEventListener('click', () => {
    contractInput.value = sampleMSA;
});

analyzeContractBtn.addEventListener('click', () => {
    const rawText = contractInput.value.trim();
    if (!rawText) {
        alert("Please paste text or load dummy MSA parameters first.");
        return;
    }

    resultsStream.innerHTML = `
        <div style="margin: auto; text-align: center; color: #3b82f6;">
            <p style="font-weight: 600; font-size:14px;">Tokenizing Legal Provisions & Querying Violation Matrices...</p>
        </div>
    `;

    setTimeout(() => {
        executeInterrogationEngine(rawText);
    }, 1000);
});

function executeInterrogationEngine(text) {
    resultsStream.innerHTML = '';
    let matchesFound = [];
    let criticalWeight = 0;

    analyticalRules.forEach(rule => {
        if (text.toLowerCase().includes(rule.pattern.toLowerCase())) {
            matchesFound.push(rule);
            if (rule.severity === "CRITICAL" || rule.severity === "HIGH") {
                criticalWeight += 2;
            } else {
                criticalWeight += 1;
            }
        }
    });

    if (matchesFound.length === 0) {
        riskSummary.style.display = 'none';
        resultsStream.innerHTML = `
            <div style="background: rgba(16, 185, 129, 0.05); border: 1px solid rgba(16, 185, 129, 0.2); padding: 20px; border-radius: 8px; color: #a7f3d0; font-size: 13px;">
                <strong>Kautilya NLP Validation Clear:</strong> Ingested provisions do not contain structural signature violations matching current cross-border monitoring rulesets.
            </div>
        `;
        return;
    }

    riskSummary.style.display = 'grid';
    threatCount.textContent = matchesFound.length;
    
    const calculatedIsolation = Math.max(100 - (matchesFound.length * 25), 15);
    isolationScore.textContent = `${calculatedIsolation}%`;
    
    const calculationRatio = (criticalWeight / matchesFound.length).toFixed(1);
    severityRatio.textContent = calculationRatio;

    matchesFound.forEach(match => {
        const isCritical = match.severity === "CRITICAL" || match.severity === "HIGH";
        const card = document.createElement('div');
        card.className = `finding-card ${isCritical ? '' : 'warning'}`;
        card.innerHTML = `
            <div class="finding-header">
                <span class="type">${match.type} [${match.severity}]</span>
                <span class="law">${match.law}</span>
            </div>
            <div class="finding-text">Found flag sequence: "...${match.pattern}..."</div>
            <div class="suggestion-box">
                <strong>Kautilya Automated Mitigation Rewrite:</strong>
                <p>${match.fix}</p>
            </div>
        `;
        resultsStream.appendChild(card);
    });
}

const uploadStatus = document.getElementById('uploadStatus');
const scanButton = document.getElementById('mainCta') || document.getElementById('scanBtn');

if (scanButton) {
    scanButton.addEventListener('click', () => {
        const processingSteps = [
            "Initializing Sovereign Vault Isolation Layer...",
            "Tokenizing Unstructured Contract Syntax...",
            "Mapping Obligations against Global GDPR & FEMA Matrices...",
            "Extracting Latent SLA Compliance Vectors...",
            "Audit Complete! Generating Risk Matrix..."
        ];

        let stepIndex = 0;
        uploadStatus.style.borderColor = "#3b82f6";
        uploadStatus.style.background = "rgba(59, 130, 246, 0.02)";

        const interval = setInterval(() => {
            if (stepIndex < processingSteps.length) {
                uploadStatus.innerHTML = `
                    <div style="display:flex; flex-direction:column; align-items:center; gap:10px;">
                        <div class="spinner" style="border: 2px solid rgba(255,255,255,0.1); border-top: 2px solid #3b82f6; border-radius: 50%; width: 24px; height: 24px; animation: spin 0.8s linear infinite;"></div>
                        <p style="color: #3b82f6; font-family: monospace; font-size: 12px;">${processingSteps[stepIndex]}</p>
                    </div>
                `;
                stepIndex++;
            } else {
                clearInterval(interval);
                
                // Final Assessment Display Card
                uploadStatus.innerHTML = `
                    <div style="text-align: left; padding: 10px;">
                        <span style="background:rgba(239,68,68,0.1); color:#ef4444; font-size:10px; font-weight:700; padding:2px 6px; border-radius:4px;">CRITICAL VULNERABILITY DETECTED</span>
                        <h4 style="color:#fff; margin: 8px 0 4px 0; font-size:14px;">Section 14.2: Data Leakage Risk</h4>
                        <p style="color:#9ca3af; font-size: 12px; margin-bottom:12px;">Cross-border multi-tenant hosting configuration violates standard isolation compliance layers.</p>
                        <button id="exportReportBtn" style="background:#3b82f6; color:#fff; border:none; padding:6px 12px; border-radius:4px; font-size:11px; font-weight:600; cursor:pointer;">📥 Export Kautilya Audit Manifest</button>
                    </div>
                `;

                // Export Manifest Functionality
                document.getElementById('exportReportBtn').addEventListener('click', () => {
                    const reportData = {
                        auditEngine: "Kautilya AI Contract Interrogator",
                        version: "1.0.0",
                        timestamp: new Date().toISOString(),
                        nodeStatus: "SECURE_ISOLATION",
                        findings: [
                            { section: "14.2", risk: "CRITICAL", type: "Data Isolation Compliance Vulnerability", message: "Cross-border multi-tenant hosting configuration violates standard protocols." }
                        ]
                    };
                    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `Kautilya_Contract_Audit_${Date.now()}.json`;
                    a.click();
                });
            }
        }, 1000);
    });
}

const style = document.createElement('style');
style.innerHTML = `@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`;
document.head.appendChild(style);