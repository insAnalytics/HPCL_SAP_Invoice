document.addEventListener('DOMContentLoaded', () => {
    // Initialize Services
    const sap = new SAPService();
    let currentInvoices = [];

    // UI Elements
    const syncBtn = document.getElementById('sync-sap-btn');
    const exportBtn = document.getElementById('export-btn');
    const syncModal = document.getElementById('sync-modal');
    const invoiceTableBody = document.querySelector('#invoice-table tbody');
    const invoiceBadge = document.getElementById('invoice-count-badge');
    const activityList = document.getElementById('recent-activity');

    // Stats Elements
    const statTotalInvoices = document.getElementById('stat-total-invoices');
    const statTotalSales = document.getElementById('stat-total-sales');
    const statTotalTDS = document.getElementById('stat-total-tds');
    const statNetPayable = document.getElementById('stat-net-payable');

    // Initialize Lucide Icons
    lucide.createIcons();

    // Initialize Chart
    const ctx = document.getElementById('mainChart').getContext('2d');
    const mainChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Processed Value (₹ Lakhs)',
                data: [12, 19, 15, 25, 22, 30, 28],
                borderColor: '#003399',
                backgroundColor: 'rgba(0, 51, 153, 0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointBackgroundColor: '#003399',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
                x: { grid: { display: false } }
            }
        }
    });

    // --- Core Functions ---

    const updateDashboard = (invoices) => {
        currentInvoices = invoices;

        // Update Stats
        const stats = sap.getStats();
        statTotalInvoices.innerText = stats.totalInvoiced;
        statTotalSales.innerText = Utils.formatCurrency(stats.totalSales);
        statTotalTDS.innerText = Utils.formatCurrency(stats.totalTDS);
        statNetPayable.innerText = Utils.formatCurrency(stats.netPayable);

        // Update Table
        invoiceTableBody.innerHTML = '';
        invoices.forEach(inv => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-weight: 600; color: #003399;">${inv.id}</td>
                <td style="font-weight: 500;">${inv.vendor}</td>
                <td>${Utils.formatDate(inv.date)}</td>
                <td>${Utils.formatCurrency(inv.baseAmount)}</td>
                <td>${Utils.formatCurrency(inv.tax)}</td>
                <td style="font-weight: 600;">${Utils.formatCurrency(inv.totalValue)}</td>
                <td style="color: #F59E0B; font-weight: 600;">${Utils.formatCurrency(inv.tds)}</td>
                <td style="color: #10B981; font-weight: 700;">${Utils.formatCurrency(inv.netPayable)}</td>
                <td><span class="status-pill status-processed">${inv.status}</span></td>
            `;
            invoiceTableBody.appendChild(tr);
        });

        invoiceBadge.innerText = `${invoices.length} New`;

        // Add Activity
        addActivity('SAP Synchronization Complete', `Successfully extracted and processed ${invoices.length} invoices with TDS calculations.`);
    };

    const addActivity = (title, text) => {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const item = document.createElement('div');
        item.className = 'activity-item';
        item.innerHTML = `
            <div class="activity-dot"></div>
            <div class="activity-details">
                <span class="activity-time">${time}</span>
                <span class="activity-text"><strong>${title}</strong>: ${text}</span>
            </div>
        `;
        activityList.prepend(item);
    };

    const runSyncProcess = async () => {
        syncModal.classList.add('active');
        const steps = [
            document.getElementById('step-1'),
            document.getElementById('step-2'),
            document.getElementById('step-3'),
            document.getElementById('step-4')
        ];

        // Reset steps
        steps.forEach(s => { s.className = 'step'; });

        // Step 1
        steps[0].classList.add('active');
        await new Promise(r => setTimeout(r, 1200));
        steps[0].className = 'step done';

        // Step 2
        steps[1].classList.add('active');
        await new Promise(r => setTimeout(r, 1500));
        steps[1].className = 'step done';

        // Step 3
        steps[2].classList.add('active');
        await new Promise(r => setTimeout(r, 1000));
        steps[2].className = 'step done';

        // Step 4
        steps[3].classList.add('active');
        const invoices = await sap.fetchAndExtract();
        await new Promise(r => setTimeout(r, 800));
        steps[3].className = 'step done';

        // Close Modal and Update
        setTimeout(() => {
            syncModal.classList.remove('active');
            updateDashboard(invoices);
        }, 500);
    };

    // --- Event Listeners ---

    syncBtn.addEventListener('click', () => {
        runSyncProcess();
    });

    exportBtn.addEventListener('click', () => {
        if (currentInvoices.length > 0) {
            ExcelGenerator.exportToExcel(currentInvoices);
        } else {
            alert('Please sync with SAP first to fetch invoice data.');
        }
    });

    // Initial State
    addActivity('System Ready', 'Connected to internal HPCL network. Waiting for SAP trigger.');
});
