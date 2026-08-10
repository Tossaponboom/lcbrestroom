(() => {
  const style = document.createElement('style');
  style.textContent = `
    @media (max-width:899px){
      .m-wrap{padding-bottom:calc(150px + env(safe-area-inset-bottom,0px))!important}
      #m-form{padding-bottom:calc(110px + env(safe-area-inset-bottom,0px))!important}
      .sticky{bottom:calc(12px + env(safe-area-inset-bottom,0px))!important;z-index:15}
      .qr-locked{background:#f4f0f6!important;color:#602179!important;font-weight:700!important;border-color:#d9c9df!important;opacity:1!important;-webkit-text-fill-color:#602179}
      .qr-lock-note{display:flex;align-items:center;gap:7px;margin-top:8px;font-size:11px;font-weight:700;color:#602179}
      .qr-lock-note svg{width:14px;height:14px}
    }
  `;
  document.head.appendChild(style);

  function cleanerForLocation(locationName){
    if (!locationName) return '';
    return locationName.includes('ชั้น 1') ? 'จันทร์กาน' : 'ธิดารัตน์';
  }

  function addLockNote(selectEl, text){
    if (!selectEl || selectEl.parentElement.querySelector('.qr-lock-note')) return;
    const note = document.createElement('div');
    note.className = 'qr-lock-note';
    note.innerHTML = '<i data-lucide="lock-keyhole"></i><span>' + text + '</span>';
    selectEl.insertAdjacentElement('afterend', note);
  }

  function applyQrLock(){
    const code = new URLSearchParams(location.search).get('loc');
    if (!code || typeof QRMAP === 'undefined' || !QRMAP[code]) return;

    const locSelect = document.getElementById('m-loc');
    const cleanerSelect = document.getElementById('m-cleaner');
    if (!locSelect || !cleanerSelect) return;

    const assignedLocation = QRMAP[code];
    const assignedCleaner = cleanerForLocation(assignedLocation);

    locSelect.value = assignedLocation;
    locSelect.disabled = true;
    locSelect.classList.add('qr-locked');
    addLockNote(locSelect, 'กำหนดสถานที่จาก QR Code แล้ว');

    if (assignedCleaner) {
      cleanerSelect.value = assignedCleaner;
      cleanerSelect.disabled = true;
      cleanerSelect.classList.add('qr-locked');
      addLockNote(cleanerSelect, 'กำหนดผู้ปฏิบัติงานอัตโนมัติตามพื้นที่');
    }

    if (window.lucide) lucide.createIcons();
  }

  window.addEventListener('load', () => {
    setTimeout(applyQrLock, 80);
  });
})();