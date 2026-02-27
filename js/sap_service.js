/**
 * SAPService: Simulates connection and data extraction from SAP.
 * In a real-world scenario, this would use an API or RPA tool (Playwright/Selenium)
 * to interact with the SAP Portal or BAPI.
 */
class SAPService {
    constructor() {
        this.extractedData = [];
    }

    /**
     * Simulates the 'Download and Extract' process.
     * Extracts: Base Amount, Tax, Total Value, TDS, Net Payable.
     */
    async fetchAndExtract() {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 3000));

        const vendors = [
            "Reliance Petroleum Ltd", "Bharat Benz Logistics", "Techno Pipes India", 
            "L&T Engineering", "Greenfield Chemicals", "Adani Gas Solutions",
            "ONGC Services", "Tata Motors Commercial"
        ];

        const newData = Array.from({ length: 8 }).map((_, i) => {
            const baseAmount = Math.floor(Math.random() * 500000) + 100000;
            const taxRate = 0.18; // 18% GST typical
            const taxAmount = baseAmount * taxRate;
            const totalValue = baseAmount + taxAmount;
            
            // STATUTORY REQUIREMENT: 0.1% TDS on Base Amount
            const tdsRate = 0.001; 
            const tdsAmount = baseAmount * tdsRate;
            
            const netPayable = totalValue - tdsAmount;

            return {
                id: `INV-2024-${1000 + i}`,
                vendor: vendors[i % vendors.length],
                date: new Date().toISOString().split('T')[0],
                baseAmount: baseAmount,
                tax: taxAmount,
                totalValue: totalValue,
                tds: tdsAmount,
                netPayable: netPayable,
                status: 'Processed'
            };
        });

        this.extractedData = newData;
        return newData;
    }

    getStats() {
        if (this.extractedData.length === 0) return null;

        const totalInvoiced = this.extractedData.length;
        const totalSales = this.extractedData.reduce((sum, inv) => sum + inv.totalValue, 0);
        const totalTDS = this.extractedData.reduce((sum, inv) => sum + inv.tds, 0);
        const netPayable = this.extractedData.reduce((sum, inv) => sum + inv.netPayable, 0);

        return {
            totalInvoiced,
            totalSales,
            totalTDS,
            netPayable
        };
    }
}

window.SAPService = SAPService;
