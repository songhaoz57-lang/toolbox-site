function openTool(tool) {
    chrome.tabs.create({ url: chrome.runtime.getURL('tools/' + tool + '.html') });
}

function showUpgrade() {
    const banner = document.getElementById('upgrade-banner');
    banner.style.display = banner.style.display === 'none' ? 'block' : 'none';
}

document.getElementById('status').textContent = '✅ Ready — all processing is local & private';
