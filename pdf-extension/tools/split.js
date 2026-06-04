let pdfFile = null;
let totalPages = 0;

const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');

dropZone.addEventListener('click', () => fileInput.click());
dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('dragover'); });
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
dropZone.addEventListener('drop', e => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files.length > 0) loadPDF(e.dataTransfer.files[0]);
});

fileInput.addEventListener('change', e => {
    if (e.target.files.length > 0) loadPDF(e.target.files[0]);
});

async function loadPDF(file) {
    if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
        setStatus('Please select a valid PDF file.', 'error');
        return;
    }
    pdfFile = file;
    document.getElementById('fileInfo').style.display = 'block';
    document.getElementById('fileInfo').innerHTML = '📄 <strong>' + file.name + '</strong> (' + (file.size/1024).toFixed(1) + ' KB)';
    
    try {
        const { PDFDocument } = PDFLib;
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        totalPages = pdf.getPageCount();
        document.getElementById('pageHint').textContent = 'Total pages: ' + totalPages + ' (1-based)';
        document.getElementById('options').style.display = 'block';
        document.getElementById('splitBtn').disabled = false;
    } catch(e) {
        setStatus('Error reading PDF: ' + e.message, 'error');
    }
}

function parsePageRange(rangeStr, total) {
    const pages = new Set();
    const parts = rangeStr.split(',').map(s => s.trim()).filter(Boolean);
    for (const part of parts) {
        if (part.includes('-')) {
            const [start, end] = part.split('-').map(Number);
            if (isNaN(start) || isNaN(end)) continue;
            for (let i = Math.max(1, start); i <= Math.min(total, end); i++) pages.add(i);
        } else {
            const n = Number(part);
            if (!isNaN(n) && n >= 1 && n <= total) pages.add(n);
        }
    }
    return [...pages].sort((a,b) => a-b);
}

async function splitPDF() {
    const rangeStr = document.getElementById('pageRange').value.trim();
    let pages;
    if (rangeStr) {
        pages = parsePageRange(rangeStr, totalPages);
    } else {
        // Default: all pages separately
        pages = Array.from({length: totalPages}, (_, i) => i + 1);
    }

    if (pages.length === 0) {
        setStatus('No valid pages specified.', 'error');
        return;
    }

    const outputMode = document.querySelector('input[name="outputMode"]:checked').value;
    const splitBtn = document.getElementById('splitBtn');
    splitBtn.disabled = true;
    setStatus('Splitting PDF...', '');

    try {
        const { PDFDocument } = PDFLib;
        const arrayBuffer = await pdfFile.arrayBuffer();
        const srcPdf = await PDFDocument.load(arrayBuffer);

        if (outputMode === 'single') {
            const newPdf = await PDFDocument.create();
            for (const pageNum of pages) {
                const [copiedPage] = await newPdf.copyPages(srcPdf, [pageNum - 1]);
                newPdf.addPage(copiedPage);
            }
            const bytes = await newPdf.save();
            downloadBlob(bytes, 'split.pdf', 'application/pdf');
            setStatus('✅ Extracted ' + pages.length + ' page(s) into one PDF.', 'success');
        } else {
            // Separate files - download one by one
            for (let i = 0; i < pages.length; i++) {
                const pageNum = pages[i];
                const newPdf = await PDFDocument.create();
                const [copiedPage] = await newPdf.copyPages(srcPdf, [pageNum - 1]);
                newPdf.addPage(copiedPage);
                const bytes = await newPdf.save();
                await new Promise(resolve => {
                    setTimeout(() => {
                        downloadBlob(bytes, `page_${pageNum}.pdf`, 'application/pdf');
                        resolve();
                    }, i * 300);
                });
            }
            setStatus('✅ Downloaded ' + pages.length + ' separate PDF(s).', 'success');
        }
    } catch(e) {
        setStatus('❌ Error: ' + e.message, 'error');
    }

    splitBtn.disabled = false;
}

function downloadBlob(bytes, filename, mimeType) {
    const blob = new Blob([bytes], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

function resetTool() {
    pdfFile = null;
    totalPages = 0;
    document.getElementById('fileInfo').style.display = 'none';
    document.getElementById('options').style.display = 'none';
    document.getElementById('pageRange').value = '';
    document.getElementById('splitBtn').disabled = true;
    setStatus('', '');
    fileInput.value = '';
}

function setStatus(msg, cls) {
    const el = document.getElementById('status');
    el.textContent = msg;
    el.className = 'status ' + cls;
}
