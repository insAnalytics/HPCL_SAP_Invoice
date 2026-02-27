/**
 * ExcelGenerator: Handles exporting processed invoice data to .xlsx format.
 */
class ExcelGenerator {
    static exportToExcel(data, filename = 'HPCL_SAP_Invoices.xlsx') {
        if (!data || data.length === 0) {
            console.error('No data to export');
            return;
        }

        // Format data for Excel
        const formattedData = data.map(item => ({
            'Invoice Number': item.id,
            'Vendor Name': item.vendor,
            'Date': item.date,
            'Base Amount (₹)': item.baseAmount.toFixed(2),
            'Tax Amount (GST 18%) (₹)': item.tax.toFixed(2),
            'Total Sales Value (₹)': item.totalValue.toFixed(2),
            'TDS @ 0.1% (₹)': item.tds.toFixed(2),
            'Net Payable after TDS (₹)': item.netPayable.toFixed(2),
            'Status': item.status
        }));

        // Create workbook and worksheet
        const worksheet = XLSX.utils.json_to_sheet(formattedData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Processed Invoices");

        // Set column widths for better readability
        const wscols = [
            { wch: 15 }, // Invoice #
            { wch: 25 }, // Vendor
            { wch: 12 }, // Date
            { wch: 15 }, // Base
            { wch: 15 }, // Tax
            { wch: 15 }, // Total
            { wch: 15 }, // TDS
            { wch: 20 }, // Net
            { wch: 12 }  // Status
        ];
        worksheet['!cols'] = wscols;

        // Export file
        XLSX.writeFile(workbook, filename);
    }
}

window.ExcelGenerator = ExcelGenerator;
