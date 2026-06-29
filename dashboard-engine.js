const dropZone = document.getElementById('dropZone');
const uploadStatus = document.getElementById('uploadStatus');
const metricsDisplay = document.getElementById('metricsDisplay');
const alertContainer = document.getElementById('alertContainer');
const addManualBtn = document.getElementById('addManualBtn');

const fxRatesBaseUSD = {
    "USD": 1.0,
    "EUR": 1.12,
    "INR": 0.012
};

const complianceThresholds = {
    "United States": { limit: 100000, symbol: "$", taxRate: 0.10 },
    "European Union": { limit: 50000, symbol: "€", taxRate: 0.15 },
    "India": { limit: 2500000, symbol: "₹", taxRate: 0.18 }
};

let internalMasterLedger = [];

['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    }, false);
});

['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
    }, false);
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    const dt = e.dataTransfer;
    const files = dt.files;
    if (files.length > 0) {
        processDroppedFile(files[0]);
    }
});

dropZone.addEventListener('click', () => {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.csv';
    fileInput.onchange = (e) => {
        if (e.target.files.length > 0) {
            processDroppedFile(e.target.files[0]);
        }
    };
    fileInput.click();
});

addManualBtn.addEventListener('click', () => {
    const amt = parseFloat(document.getElementById('manualAmount').value);
    const country = document.getElementById('manualCountry').value;
    const currency = document.getElementById('manualCurrency').value;

    if (isNaN(amt) || amt <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    internalMasterLedger.push({ amount: amt, country: country, currency: currency });
    
    document.getElementById('manualAmount').value = '';
    
    dropZone.style.display = 'none';
    metricsDisplay.style.display = 'grid';
    renderRealTelemetry();
});

function processDroppedFile(file) {
    uploadStatus.innerHTML = `
        <h3 style="color: #f59e0b;">Parsing "${file.name}" in Local Sandbox...</h3>
        <p style="margin-top: 8px; color: #9ca3af;">Reading raw binary stream data metrics securely.</p>
    `;

    const reader = new FileReader();
    reader.onload = function(e) {
        const text = e.target.result;
        internalMasterLedger = parseCSVToObjects(text);
        
        setTimeout(() => {
            dropZone.style.display = 'none';
            metricsDisplay.style.display = 'grid';
            renderRealTelemetry();
        }, 1000);
    };
    reader.readAsText(file);
}

function parseCSVToObjects(csvText) {
    const lines = csvText.split('\n');
    const result = [];
    if (lines.length < 2) return result;
    
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    
    for (let i = 1; i < lines.length; i++) {
        if (!lines[i].trim()) continue;
        const currentLine = lines[i].split(',');
        const obj = {};
        
        headers.forEach((header, index) => {
            obj[header] = currentLine[index] ? currentLine[index].trim() : '';
        });
        
        result.push({
            amount: parseFloat(obj.amount) || 0,
            country: obj.country || '',
            currency: obj.currency || 'USD'
        });
    }
    return result;
}

function renderRealTelemetry() {
    const aggregates = { "United States": 0, "European Union": 0, "India": 0 };
    const timeframe = 30;
    let anomaliesDetected = [];

    internalMasterLedger.forEach(t => {
        const amountInUSD = t.amount * (fxRatesBaseUSD[t.currency] || 1.0);
        let finalConvertedAmount = 0;

        if (t.country === "United States") {
            finalConvertedAmount = amountInUSD;
            aggregates["United States"] += finalConvertedAmount;
        } else if (t.country === "European Union") {
            finalConvertedAmount = (amountInUSD / fxRatesBaseUSD["EUR"]);
            aggregates["European Union"] += finalConvertedAmount;
        } else if (t.country === "India") {
            finalConvertedAmount = (amountInUSD / fxRatesBaseUSD["INR"]);
            aggregates["India"] += finalConvertedAmount;
        }

        const currentLimit = complianceThresholds[t.country] ? complianceThresholds[t.country].limit : 100000;
        if (finalConvertedAmount > (currentLimit * 0.4)) {
            anomaliesDetected.push(`Anomaly: Spike of ${t.currency} ${t.amount.toLocaleString()} detected in single pipe transaction.`);
        }
    });

    metricsDisplay.innerHTML = '';
    let tacticalAlerts = [...anomaliesDetected];

    for (const [zone, total] of Object.entries(aggregates)) {
        const rules = complianceThresholds[zone];
        const percent = (total / rules.limit) * 100;
        
        const dailyBurnRate = total / timeframe;
        const remainingCap = rules.limit - total;
        const runwayDays = remainingCap > 0 ? Math.ceil(remainingCap / dailyBurnRate) : 0;
        const estimatedTax = total * rules.taxRate;
        
        let barClass = 'fill-secure';
        let feedback = '✓ System Operational Safe';
        let runwayStatusText = `Runway Stability: Safe zone transaction buffer clear.`;
        
        if (percent >= 90) {
            barClass = 'fill-high';
            feedback = '⚠️ Critical Sovereign Boundary Alert';
            runwayStatusText = `Violation Intercept Horizon: ${runwayDays} days left. Halt operations or register Nexus!`;
            tacticalAlerts.push(`Critical risk in ${zone}. Limit crossed or near maximum (${percent.toFixed(1)}%).`);
        } else if (percent >= 75) {
            barClass = 'fill-warning';
            feedback = '⚡ Compliance Horizon Deviation Warning';
            runwayStatusText = `Violation Intercept Horizon: ${runwayDays} days until forced compliance requirement.`;
            tacticalAlerts.push(`Warning flag raised for ${zone} processing pipeline.`);
        }

        const card = document.createElement('div');
        card.className = 'metric-card';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.gap = '14px';
        card.innerHTML = `
            <div>
                <p class="metric-label" style="letter-spacing: 1px; color: #9ca3af; font-size:10px;">${zone.toUpperCase()} SECTOR AUDIT</p>
                <h3 class="metric-value" style="font-size:26px; font-weight:700; margin-top:4px;">${rules.symbol}${Math.round(total).toLocaleString()} <span style="font-size: 13px; opacity: 0.6;">(${percent.toFixed(1)}%)</span></h3>
            </div>
            <div class="progress-bar-bg" style="margin-bottom:0;">
                <div class="progress-bar-fill ${barClass}" style="width: ${Math.min(percent, 100)}%;"></div>
            </div>
            <div style="font-size: 11px; color: #9ca3af; display: flex; flex-direction: column; gap: 4px; background: rgba(0,0,0,0.15); padding: 10px; border-radius: 4px;">
                <span style="font-weight:600; color: #ffffff;">${feedback}</span>
                <span>${runwayStatusText}</span>
                <span style="color: #f59e0b; font-weight: 500;">Est. Corporate Tax Liability: ${rules.symbol}${Math.round(estimatedTax).toLocaleString()}</span>
            </div>
        `;
        metricsDisplay.appendChild(card);
    }

    if (tacticalAlerts.length > 0) {
        alertContainer.style.display = 'block';
        alertContainer.style.background = 'rgba(239, 68, 68, 0.03)';
        alertContainer.style.borderColor = 'rgba(239, 68, 68, 0.15)';
        alertContainer.style.color = '#fca5a5';
        alertContainer.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid rgba(239,68,68,0.1); padding-bottom:8px;">
                <strong>Kautilya Security & Anomaly Logs:</strong>
            </div>
        ` + tacticalAlerts.map(a => `<div style="margin-bottom:6px; font-size:13px;">• ${a}</div>`).join('');
    } else {
        alertContainer.style.display = 'block';
        alertContainer.style.background = 'rgba(16, 185, 129, 0.03)';
        alertContainer.style.borderColor = 'rgba(16, 185, 129, 0.2)';
        alertContainer.style.color = '#a7f3d0';
        alertContainer.innerHTML = `<strong>Operational Status Clear:</strong> No anomalies detected. Ingestion streams aligned with legal compliance.`;
    }
}

function triggerGlobalAnomaly(violationCount) {
    const alertPayload = {
        hasAlert: true,
        count: violationCount,
        originModule: "Nexus Threat Telemetry",
        timestamp: new Date().toLocaleTimeString()
    };
    localStorage.setItem('kautilya_global_state', JSON.stringify(alertPayload));
}

triggerGlobalAnomaly(3);