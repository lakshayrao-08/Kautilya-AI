const toggleLedgerStream = document.getElementById('toggleLedgerStream');
const ledgerBody = document.getElementById('ledgerBody');
const initialLedgerState = document.getElementById('initialLedgerState');

let streamIntervalNode = null;
let activeTransmissionState = false;

const sampleInwardRemittances = [
    { id: "REM-8801", amt: "$14,500", sender: "Stripe Global Corp", vector: "FEMA Section 6 Inward", mandate: "FIRC compilation mandatory within 15 days logs structure.", state: "MONITORING", color: "amber" },
    { id: "REM-8802", amt: "€8,200", sender: "Acme European Sales", vector: "OECD Data Compliance", mandate: "Automated clear execution state verified inside boundary parameters.", state: "CLEAR", color: "green" },
    { id: "REM-8803", amt: "$125,000", sender: "Alpha Venture Holdings", vector: "RBI Foreign FDI Tracker", mandate: "Unmapped heavy transaction limit anomaly flag. File immediate manifest reports.", state: "CRITICAL", color: "red" },
    { id: "REM-8804", amt: "$4,100", sender: "Upwork Escrow Node", vector: "Export Service Soft Regulation", mandate: "Standard software service exportation ledger. Automation clearance logged.", state: "CLEAR", color: "green" },
    { id: "REM-8805", amt: "₹450,000", sender: "Razorpay Inbound Hub", vector: "Equalisation Levy Parameter", mandate: "Verify dynamic 2% digital commerce validation structure match.", state: "MONITORING", color: "amber" }
];

toggleLedgerStream.addEventListener('click', () => {
    if (activeTransmissionState) {
        clearInterval(streamIntervalNode);
        toggleLedgerStream.textContent = "Stream Live Remittances";
        toggleLedgerStream.style.background = "#10b981";
        activeTransmissionState = false;
    } else {
        if (initialLedgerState) {
            ledgerBody.innerHTML = '';
        }
        toggleLedgerStream.textContent = "Halt Transmission Pipeline";
        toggleLedgerStream.style.background = "#ef4444";
        toggleLedgerStream.style.color = "#ffffff";
        activeTransmissionState = true;
        
        executeStreamSequence();
    }
});

function executeStreamSequence() {
    let internalPointer = 0;
    
    function injectRow() {
        if (internalPointer >= sampleInwardRemittances.length) {
            internalPointer = 0;
        }
        
        const data = sampleInwardRemittances[internalPointer];
        const tableRow = document.createElement('tr');
        
        tableRow.innerHTML = `
            <td style="color:#ffffff; font-weight:600;">${data.id}</td>
            <td style="color:#f59e0b; font-weight:600;">${data.amt}</td>
            <td>${data.sender}</td>
            <td><span style="color:#9ca3af;">${data.vector}</span></td>
            <td style="max-width: 320px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; opacity: 0.85;">${data.mandate}</td>
            <td><span class="badge ${data.color}">${data.state}</span></td>
        `;
        
        ledgerBody.insertBefore(tableRow, ledgerBody.firstChild);
        
        if (ledgerBody.children.length > 9) {
            ledgerBody.removeChild(ledgerBody.lastChild);
        }
        
        internalPointer++;
    }

    injectRow();
    streamIntervalNode = setInterval(injectRow, 1800);
}