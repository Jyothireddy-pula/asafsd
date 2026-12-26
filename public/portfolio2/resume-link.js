(() => {
  const fallbackUrl = 'https://drive.google.com/file/d/1Y6LM2h5suhaWBuD7n-F1bkkZSReWTb8b/view';
  const storageKey = 'custom_resume_link';
  const links = [...document.querySelectorAll('[data-global-resume-link]')];
  if (!links.length) return;

  const isWebUrl = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' || url.protocol === 'http:';
    } catch {
      return false;
    }
  };

  const savedUrl = localStorage.getItem(storageKey);
  let currentUrl = isWebUrl(savedUrl) ? savedUrl : fallbackUrl;
  let settingReady = false;

  const applyUrl = (url) => {
    currentUrl = isWebUrl(url) ? url : fallbackUrl;
    links.forEach((link) => { link.href = currentUrl; });
  };

  applyUrl(currentUrl);

  const projectId = 'gen-lang-client-0174353520';
  const databaseId = 'ai-studio-d79c346d-9905-4382-bba2-e8ae4cc19a1c';
  const apiKey = 'AIzaSyBuc7IRi3wi8tYXxadibKbGytRex-zTX8Q';
  const documentUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${databaseId}/documents/settings/global?key=${apiKey}`;

  const settingRequest = fetch(documentUrl, { cache: 'no-store' })
    .then((response) => {
      if (!response.ok) throw new Error('Could not load global resume setting');
      return response.json();
    })
    .then((document) => {
      const url = document.fields?.resumeLink?.stringValue;
      if (isWebUrl(url)) {
        localStorage.setItem(storageKey, url);
        applyUrl(url);
      }
      settingReady = true;
      return currentUrl;
    })
    .catch(() => {
      settingReady = true;
      return currentUrl;
    });

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      if (settingReady) return;
      event.preventDefault();
      const resumeTab = window.open('about:blank', '_blank');
      if (resumeTab) resumeTab.opener = null;
      settingRequest.then((url) => {
        if (resumeTab) resumeTab.location.replace(url);
        else window.location.assign(url);
      });
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === storageKey) {
      applyUrl(event.newValue || fallbackUrl);
      settingReady = true;
    }
  });
})();
