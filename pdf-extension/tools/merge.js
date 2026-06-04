let pdfFiles = [];

// Drag & Drop
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');

dropZone.addEventListener('click', () => fileInput.click());
dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('dragover'); });
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
dropZone.addEventListener('drop', e => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener('change', e => handleFiles(e.target.files));

function handleFiles(files) {
    for (const file of files) {
        if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
            pdfFiles.push(file);
        }
    }
    renderFileList();
    updateMergeBtn();
}

function renderFileList() {
    const list = document.getElementById('fileList');
    list.innerHTML = pdfFiles.map((f, i) => `
        <div class="file-item">
            <span class="move" onclick="moveFile(${i}, -1)" title="Move up">▲</span>
            <span class="move" onclick="moveFile(${i}, 1)" title="Move down">▼</span>
            <span class="name">📄 ${f.name}</span>
            <span class="size">${(f.size / 1024).toFixed(1)} KB</span>
            <span class="remove" onclick="removeFile(${i})" title="Remove">✕</span>
        </div>
    `).join('');
}

function moveFile(index, direction) {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= pdfFiles.length) return;
    [pdfFiles[index], pdfFiles[newIndex]] = [pdfFiles[newIndex], pdfFiles[index]];
    renderFileList();
}

function removeFile(index) {
    pdfFiles.splice(index, 1);
    renderFileList();
    updateMergeBtn();
}

function addMore() { fileInput.click(); }
function clearAll() { pdfFiles = []; renderFileList(); updateMergeBtn(); setStatus(''); }

function updateMergeBtn() {
    document.getElementById('mergeBtn').disabled = pdfFiles.length < 2;
}

async function mergePDFs() {
    if (pdfFiles.length < 2) return;
    
    const progress = document.getElementById('progress');
    const progressFill = document.getElementById('progressFill');
    const mergeBtn = document.getElementById('mergeBtn');
    
    progress.style.display = 'block';
    mergeBtn.disabled = true;
    setStatus('Merging PDFs...', '');
    
    try {
        const { PDFDocument } = PDFLib;
        const mergedPdf = await PDFDocument.create();
        
        for (let i = 0; i < pdfFiles.length; i++) {
            const file = pdfFiles[i];
            progressFill.style.width = ((i / pdfFiles.length) * 80) + '%';
            
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await PDFDocument.load(arrayBuffer);
            const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
            copiedPages.forEach(page => mergedPdf.addPage(page));
        }
        
        progressFill.style.width = '90%';
        const mergedPdfBytes = await mergedPdf.save();
        progressFill.style.width = '100%';
        
        // Download
        const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'merged.pdf';
        a.click();
        URL.revokeObjectURL(url);
        
        setStatus('✅ PDFs merged successfully! Download started.', 'success');
    } catch (err) {
        setStatus('❌ Error: ' + err.message, 'error');
    }
    
    progress.style.display = 'none';
    progressFill.style.width = '0%';
    mergeBtn.disabled = false;
}

function setStatus(msg, cls) {
    const el = document.getElementById('status');
    el.textContent = msg;
    el.className = 'status ' + cls;
}
