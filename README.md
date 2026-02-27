# HPCL SAP Invoice Automator

A premium, automated solution designed for the Indian Oil & Gas industry (HPCL) to streamline invoice processing from SAP. This application eliminates manual effort by digitizing the extraction of financial metrics, calculating statutory TDS, and generating consolidated Excel reports.

![HPCL Dashboard Hero Image](.gemini/antigravity/brain/1d3311df-6c1f-4510-806a-b1a3c789478e/hpcl_automated_invoice_banner_1772211574696.png)

## 📋 Problem Statement
In the Oil & Gas industry, manual extraction of invoice details from SAP is time-consuming and prone to errors. Key financial data such as **Base Amount**, **Tax (GST/VAT)**, and **Total Sales Value** need to be extracted, followed by a mandatory **TDS deduction of 0.1%** on the Base Amount to derive the final payable value.

## 🚀 Key Features
- **Automated SAP Synchronization**: Simulates the retrieval and parsing of invoice data from the SAP Portal.
- **Intelligent Financial Extraction**: Automatically identifies and extracts Base Amount, Tax, and Gross Sales Value.
- **Statutory TDS Calculation**: Precise calculation of 0.1% TDS on the Base Amount.
- **Net Payable Derivation**: Instant adjustment of TDS against total value to find the final payment amount.
- **Premium Analytics Dashboard**: Real-time visibility into processing volumes, aggregate TDS, and financial trends.
- **Excel Reporting**: Single-click export of processed data into a formatted `.xlsx` spreadsheet.

## 🛠 Technology Stack
- **Frontend**: High-performance Vanilla JS (Component-based architecture).
- **Styling**: Modern CSS with Glassmorphism and HPCL Brand Identity.
- **Libraries**:
  - [Lucide Icons](https://lucide.dev/) for intuitive UI components.
  - [SheetJS](https://sheetjs.com/) for professional Excel generation.
  - [Chart.js](https://www.chartjs.org/) for interactive financial reporting.

## 📂 Project Structure
```text
HPCL_SAP_Invoice/
├── index.html        # Main dashboard and UI structure
├── styles.css        # Premium design system and layout
├── js/
│   ├── app.js             # Orchestration and UI logic
│   ├── sap_service.js     # Extraction and TDS calculation engine
│   ├── excel_generator.js # Spreadsheet generation logic
│   └── utils.js           # Currency and date formatters
└── README.md         # Project documentation
```

## 🏁 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Safari, Edge).
- Optional: Python (for local server).

### Running Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/your-repo/HPCL_SAP_Invoice.git
   ```
2. Navigate to the directory:
   ```bash
   cd HPCL_SAP_Invoice
   ```
3. Start a local server:
   ```bash
   # Using Python 3
   python3 -m http.server 8080
   ```
4. Open your browser and navigate to `http://localhost:8080`.

## 🛡 License
This project is developed for internal use and demonstration purposes for HPCL.

---
*Developed with ❤️ by the HPCL Operations Automation Team.*
