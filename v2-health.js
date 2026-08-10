(() => {
  const style = document.createElement('style');
  style.textContent = `
    .dot.health-checking{background:#f59e0b!important}
    .dot.health-offline{background:#ef4444!important}
    .date-helper{font-size:10px;color:#797983;margin-top:-8px;padding-left:6px;white-space:nowrap}
  `;
  document.head.appendChild(style);

  const topOnline = document.querySelector('.online');
  const topDot = topOnline ? topOnline.querySelector('.dot') : null;
  const topText = topOnline ? topOnline.querySelector('b') : null;
  const sideStatus = document.querySelector('.side-version');
  const sideDot = sideStatus ? sideStatus.querySelector('.dot') : null;

  function setHealth(state) {
    const checking = state === 'checking';
    const online = state === 'online';
    [topDot, sideDot].forEach(dot => {
      if (!dot) return;
      dot.classList.toggle('health-checking', checking);
      dot.classList.toggle('health-offline', !checking && !online);
    });
    if (topText) topText.textContent = checking ? 'กำลังตรวจสอบ Backend' : (online ? 'Backend Online' : 'Backend Offline');
    if (sideStatus) {
      const textNode = Array.from(sideStatus.childNodes).find(n => n.nodeType === Node.TEXT_NODE);
      if (textNode) textNode.nodeValue = checking ? ' กำลังตรวจสอบระบบ' : (online ? ' ระบบออนไลน์' : ' ระบบออฟไลน์');
    }
  }

  function formatThaiDate(value) {
    if (!value) return 'ยังไม่ได้เลือกวันที่';
    const [y,m,d] = value.split('-').map(Number);
    if (!y || !m || !d) return value;
    const months = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
    return `${d} ${months[m-1]} ${y + 543}`;
  }

  function installDateHelper() {
    const input = document.getElementById('r-date');
    if (!input || document.getElementById('r-date-helper')) return;
    const helper = document.createElement('div');
    helper.id = 'r-date-helper';
    helper.className = 'date-helper';
    const update = () => helper.textContent = 'วันที่ที่เลือก: ' + formatThaiDate(input.value);
    input.insertAdjacentElement('afterend', helper);
    input.addEventListener('change', update);
    input.addEventListener('input', update);
    setTimeout(update, 50);
  }

  const originalApi = window.api;
  if (typeof originalApi === 'function') {
    window.api = async function(payload) {
      setHealth('checking');
      const result = await originalApi(payload);
      setHealth(result ? 'online' : 'offline');
      return result;
    };
  }

  window.addEventListener('load', () => {
    setHealth('checking');
    installDateHelper();
    setTimeout(() => {
      if (topText && topText.textContent === 'กำลังตรวจสอบ Backend') setHealth('offline');
    }, 12000);
  });
})();