# AKS PDF WORLD

**Professional AI Edition · v1.1.0 preview · Windows 10 and 11 x64**

Edit selectable text, make scans searchable in English, Hindi and Urdu, convert Office documents and ask questions about a PDF on your PC.

[Website](https://abhishek027aks.github.io/AKS-PDF-WORLD/) · [Download Windows setup](https://github.com/abhishek027aks/AKS-PDF-WORLD/releases/download/v1.1.0/AKS_PDF_WORLD_Setup.exe) · [Guide and limitations](GUIDE.md) · [Report a problem](https://github.com/abhishek027aks/AKS-PDF-WORLD/issues)

![AKS PDF WORLD desktop](assets/desktop.png)

## Installation

Download the 910 MiB installer. The offline bundle includes OCR data, a local AI model and the Office conversion engine. No separate Python, Node.js or Microsoft Office installation is required.

This preview is unsigned. Compare the output of the following PowerShell command with [SHA256SUMS.txt](SHA256SUMS.txt) before running setup. Stop if the values differ.

```powershell
Get-FileHash .\AKS_PDF_WORLD_Setup.exe -Algorithm SHA256
```

Tested on Windows 11 x64. Windows 10 has not been separately tested. Keep a backup and review OCR results, AI answers and converted layouts before use. Never include private PDFs or personal data in public issues.

This repository hosts the website, documentation and Windows releases. The desktop application source is private.
