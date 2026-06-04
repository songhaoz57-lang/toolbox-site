// === Tab Switching ===
document.querySelectorAll('.tool-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tool-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tool-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById('tool-' + tab.dataset.tool).classList.add('active');
    });
});

// === Toast ===
function showToast(msg) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
}

// === Copy Helper ===
function copyText(text) {
    navigator.clipboard.writeText(text).then(() => showToast('✅ 已复制到剪贴板'));
}

// ===================== JSON =====================
function formatJSON() {
    const input = document.getElementById('json-input').value.trim();
    const output = document.getElementById('json-output');
    if (!input) return;
    try {
        const obj = JSON.parse(input);
        output.textContent = JSON.stringify(obj, null, 2);
        output.className = 'tool-output';
    } catch(e) {
        output.textContent = '❌ JSON 格式错误: ' + e.message;
        output.className = 'tool-output error';
    }
}
function compressJSON() {
    const input = document.getElementById('json-input').value.trim();
    const output = document.getElementById('json-output');
    if (!input) return;
    try {
        const obj = JSON.parse(input);
        output.textContent = JSON.stringify(obj);
        output.className = 'tool-output';
    } catch(e) {
        output.textContent = '❌ JSON 格式错误: ' + e.message;
        output.className = 'tool-output error';
    }
}
function validateJSON() {
    const input = document.getElementById('json-input').value.trim();
    const output = document.getElementById('json-output');
    if (!input) { output.textContent = '请输入JSON数据'; output.className = 'tool-output error'; return; }
    try {
        const obj = JSON.parse(input);
        const count = typeof obj === 'object' && obj !== null ? Object.keys(obj).length : 1;
        output.textContent = '✅ 有效的 JSON, 顶级键/元素数: ' + count;
        output.className = 'tool-output';
    } catch(e) {
        output.textContent = '❌ 无效 JSON: ' + e.message;
        output.className = 'tool-output error';
    }
}
function copyJSON() {
    const output = document.getElementById('json-output').textContent;
    if (output && !output.startsWith('❌')) copyText(output);
}
function clearJSON() {
    document.getElementById('json-input').value = '';
    document.getElementById('json-output').textContent = '';
    document.getElementById('json-output').className = 'tool-output';
}

// ===================== Base64 =====================
function base64Encode() {
    const input = document.getElementById('base64-input').value;
    if (!input) return;
    try {
        document.getElementById('base64-output').value = btoa(unescape(encodeURIComponent(input)));
    } catch(e) {
        document.getElementById('base64-output').value = '编码失败: ' + e.message;
    }
}
function base64Decode() {
    const input = document.getElementById('base64-input').value.trim();
    if (!input) return;
    try {
        document.getElementById('base64-output').value = decodeURIComponent(escape(atob(input)));
    } catch(e) {
        document.getElementById('base64-output').value = '解码失败: ' + e.message;
    }
}
function copyBase64() {
    const val = document.getElementById('base64-output').value;
    if (val) copyText(val);
}
function swapBase64() {
    const inp = document.getElementById('base64-input');
    const out = document.getElementById('base64-output');
    [inp.value, out.value] = [out.value, inp.value];
}

// ===================== URL =====================
function urlEncode() {
    const input = document.getElementById('url-input').value;
    if (!input) return;
    document.getElementById('url-output').value = encodeURIComponent(input);
}
function urlDecode() {
    const input = document.getElementById('url-input').value.trim();
    if (!input) return;
    try {
        document.getElementById('url-output').value = decodeURIComponent(input);
    } catch(e) {
        document.getElementById('url-output').value = '解码失败: ' + e.message;
    }
}
function copyURL() {
    const val = document.getElementById('url-output').value;
    if (val) copyText(val);
}
function swapURL() {
    const inp = document.getElementById('url-input');
    const out = document.getElementById('url-output');
    [inp.value, out.value] = [out.value, inp.value];
}

// ===================== QR Code =====================
function generateQR() {
    const input = document.getElementById('qrcode-input').value.trim();
    const container = document.getElementById('qrcode-container');
    container.innerHTML = '';
    if (!input) { container.innerHTML = '<span style="color:#94a3b8;font-size:0.85rem">请输入内容</span>'; return; }
    QRCode.toCanvas(input, { width: 200, margin: 2 }, (err, canvas) => {
        if (err) { container.textContent = '生成失败: ' + err.message; return; }
        container.appendChild(canvas);
    });
}
function downloadQR() {
    const canvas = document.querySelector('#qrcode-container canvas');
    if (!canvas) { showToast('请先生成二维码'); return; }
    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('✅ 二维码已下载');
}

// ===================== UUID =====================
function generateUUID() {
    const uuid = crypto.randomUUID();
    document.getElementById('uuid-output').textContent = uuid;
}
function generateUUIDs(count) {
    const uuids = [];
    for (let i = 0; i < count; i++) uuids.push(crypto.randomUUID());
    document.getElementById('uuid-output').textContent = uuids.join('\n');
}
function copyUUIDs() {
    const text = document.getElementById('uuid-output').textContent;
    if (text && text !== '点击上方按钮生成UUID...') copyText(text);
}

// ===================== Password =====================
function generatePassword() {
    const len = parseInt(document.getElementById('pwd-length').value) || 16;
    const upper = document.getElementById('pwd-upper').checked;
    const lower = document.getElementById('pwd-lower').checked;
    const digits = document.getElementById('pwd-digits').checked;
    const symbols = document.getElementById('pwd-symbols').checked;

    let chars = '';
    if (upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (lower) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (digits) chars += '0123456789';
    if (symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    if (!chars) { showToast('请至少选择一种字符类型'); return; }

    const array = new Uint32Array(len);
    crypto.getRandomValues(array);
    let pwd = '';
    for (let i = 0; i < len; i++) pwd += chars[array[i] % chars.length];

    document.getElementById('password-output').textContent = pwd;

    // Strength
    const bar = document.getElementById('password-strength');
    bar.className = 'strength-bar';
    let score = 0;
    if (len >= 12) score++;
    if (len >= 20) score++;
    if (upper && lower) score++;
    if (digits) score++;
    if (symbols) score++;
    if (score <= 1) bar.className = 'strength-bar weak';
    else if (score <= 3) bar.className = 'strength-bar medium';
    else bar.className = 'strength-bar strong';
}
function copyPassword() {
    const text = document.getElementById('password-output').textContent;
    if (text && text !== '点击生成密码...') copyText(text);
}

// ===================== Text =====================
function getText() { return document.getElementById('text-input').value; }
function setText(v) { document.getElementById('text-input').value = v; updateTextStats(); }
function textToUpper() { setText(getText().toUpperCase()); }
function textToLower() { setText(getText().toLowerCase()); }
function textToTitle() {
    setText(getText().replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()));
}
function textToCamel() {
    const words = getText().split(/[\s_-]+/);
    setText(words.map((w,i) => i===0 ? w.toLowerCase() : w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()).join(''));
}
function textRemoveDuplicates() {
    const lines = getText().split('\n');
    setText([...new Set(lines)].join('\n'));
    showToast('已去除重复行');
}
function textSortLines() {
    const lines = getText().split('\n');
    setText(lines.sort((a,b) => a.localeCompare(b, 'zh')).join('\n'));
}
function textReverse() { setText(getText().split('').reverse().join('')); }
function textWordCount() { updateTextStats(); }
function updateTextStats() {
    const text = getText();
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g,'').length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const lines = text ? text.split('\n').length : 0;
    document.getElementById('text-stats').innerHTML =
        `字符数: <strong>${chars}</strong> | 不含空格: <strong>${charsNoSpace}</strong> | 单词数: <strong>${words}</strong> | 行数: <strong>${lines}</strong>`;
}
function copyText() { const v = getText(); if (v) copyText(v); }
function clearText() { setText(''); }
document.getElementById('text-input').addEventListener('input', updateTextStats);

// ===================== Color =====================
function convertColor() {
    const input = document.getElementById('color-input').value.trim();
    if (!input) return;
    try {
        // Create a temp element to parse any CSS color
        const div = document.createElement('div');
        div.style.color = input;
        document.body.appendChild(div);
        const computed = getComputedStyle(div).color;
        document.body.removeChild(div);

        if (!computed || computed === 'rgba(0, 0, 0, 0)') {
            document.getElementById('color-hex').textContent = '无效颜色';
            document.getElementById('color-rgb').textContent = '无效颜色';
            document.getElementById('color-hsl').textContent = '无效颜色';
            return;
        }

        // Parse RGB
        const match = computed.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
        if (!match) throw new Error('Parse error');
        const r = parseInt(match[1]), g = parseInt(match[2]), b = parseInt(match[3]);

        // HEX
        const hex = '#' + [r,g,b].map(x => x.toString(16).padStart(2,'0')).join('');
        document.getElementById('color-hex').textContent = hex;

        // RGB
        document.getElementById('color-rgb').textContent = `rgb(${r}, ${g}, ${b})`;

        // HSL
        const rf = r/255, gf = g/255, bf = b/255;
        const max = Math.max(rf,gf,bf), min = Math.min(rf,gf,bf);
        let h=0, s=0, l=(max+min)/2;
        if (max !== min) {
            const d = max-min;
            s = l > 0.5 ? d/(2-max-min) : d/(max+min);
            if (max === rf) h = ((gf-bf)/d+(gf<bf?6:0))*60;
            else if (max === gf) h = ((bf-rf)/d+2)*60;
            else h = ((rf-gf)/d+4)*60;
        }
        document.getElementById('color-hsl').textContent = `hsl(${Math.round(h)}, ${Math.round(s*100)}%, ${Math.round(l*100)}%)`;

        // Preview
        document.getElementById('color-preview').style.background = hex;
    } catch(e) {
        document.getElementById('color-hex').textContent = '解析错误';
    }
}
function copyColor() {
    const hex = document.getElementById('color-hex').textContent;
    if (hex && hex.startsWith('#')) copyText(hex);
}

// ===================== Premium Modal =====================
function showPremium() {
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);z-index:999;display:flex;align-items:center;justify-content:center';
    overlay.innerHTML = `
        <div style="background:var(--bg-secondary);border-radius:16px;padding:40px;max-width:440px;text-align:center;border:1px solid var(--border)">
            <h2 style="font-size:1.6rem;margin-bottom:12px">🚀 ToolBox Pro</h2>
            <p style="color:var(--text-secondary);margin-bottom:8px">解锁全部高级功能：</p>
            <ul style="text-align:left;color:var(--text-secondary);margin-bottom:20px;line-height:2;list-style:none;padding:0">
                <li>✨ 批量处理文件</li>
                <li>🔌 REST API 接口</li>
                <li>🚫 无广告纯净体验</li>
                <li>☁️ 云端历史记录</li>
                <li>📊 高级数据分析</li>
            </ul>
            <div style="font-size:2rem;font-weight:700;margin-bottom:4px">$4.99<span style="font-size:0.9rem;color:var(--text-secondary)">/月</span></div>
            <p style="color:var(--success);font-size:0.85rem;margin-bottom:20px">💰 年付仅 $49.99（省 17%）</p>
            <button class="btn btn-premium" onclick="window.open('https://buy.stripe.com/xxxx','_blank')" style="width:100%;justify-content:center">立即订阅</button>
            <button class="btn btn-outline" style="margin-top:10px;width:100%;justify-content:center" onclick="this.closest('div').parentElement.remove()">稍后再说</button>
        </div>`;
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    document.body.appendChild(overlay);
}


// ===================== Hash Generator =====================
async function generateHash(algo) {
    const input = document.getElementById('hash-input').value;
    if (!input) return;
    const encoder = new TextEncoder();
    const data = encoder.encode(input);
    const hashBuffer = await crypto.subtle.digest(algo, data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    const algoId = algo.toLowerCase().replace('-', '');
    const el = document.getElementById('hash-' + algoId);
    if (el) {
        el.textContent = hashHex;
        // Flash effect
        el.style.transition = 'none';
        el.style.color = '#f59e0b';
        setTimeout(() => { el.style.transition = 'color 0.3s'; el.style.color = '#10b981'; }, 100);
    }
}
function copyHash() {
    const text = document.getElementById('hash-input').value;
    if (!text) return;
    const results = [];
    document.querySelectorAll('.hash-row code').forEach(c => {
        if (c.textContent !== '-') results.push(c.textContent);
    });
    if (results.length) copyText(results[results.length - 1]);
}

// ===================== Timestamp =====================
function tsNow() {
    const now = Math.floor(Date.now() / 1000);
    document.getElementById('ts-input').value = now;
    tsToDate();
}
function tsToDate() {
    let ts = document.getElementById('ts-input').value.trim();
    if (!ts) return;
    ts = parseInt(ts);
    if (ts > 99999999999) ts = Math.floor(ts / 1000); // ms to s
    const date = new Date(ts * 1000);
    const str = date.getFullYear() + '-' +
        String(date.getMonth()+1).padStart(2,'0') + '-' +
        String(date.getDate()).padStart(2,'0') + ' ' +
        String(date.getHours()).padStart(2,'0') + ':' +
        String(date.getMinutes()).padStart(2,'0') + ':' +
        String(date.getSeconds()).padStart(2,'0');
    document.getElementById('ts-date-input').value = str;
    document.getElementById('ts-result').textContent = `${str} (UTC+8 本地时间)`;
}
function dateToTs() {
    const dateStr = document.getElementById('ts-date-input').value.trim();
    if (!dateStr) return;
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) { document.getElementById('ts-result').textContent = '无效日期'; return; }
    const ts = Math.floor(date.getTime() / 1000);
    document.getElementById('ts-input').value = ts;
    document.getElementById('ts-result').textContent = `${ts} (秒) | ${date.getTime()} (毫秒)`;
}
function copyTS() {
    const ts = document.getElementById('ts-input').value;
    if (ts) copyText(ts);
}
// Auto-convert on input
document.getElementById('ts-input').addEventListener('input', tsToDate);
document.getElementById('ts-date-input').addEventListener('input', dateToTs);

// ===================== Image to Base64 =====================
function imageToBase64() {
    const file = document.getElementById('img-file-input').files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById('imgbase64-output').value = e.target.result;
        const preview = document.getElementById('img-preview');
        preview.innerHTML = `<img src="${e.target.result}" alt="preview">`;
        const sizeKB = (file.size / 1024).toFixed(1);
        const base64Len = e.target.result.length;
        document.getElementById('img-info').innerHTML = `文件名: ${file.name}<br>大小: ${sizeKB} KB<br>Base64长度: ${base64Len} 字符`;
    };
    reader.readAsDataURL(file);
}
function copyImgBase64() {
    const val = document.getElementById('imgbase64-output').value;
    if (val) copyText(val);
}
function clearImgBase64() {
    document.getElementById('imgbase64-output').value = '';
    document.getElementById('img-preview').innerHTML = '预览';
    document.getElementById('img-info').textContent = '';
    document.getElementById('img-file-input').value = '';
}

// ===================== Init =====================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 ToolBox ready!');
    updateTextStats();
});

