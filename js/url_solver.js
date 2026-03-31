(function () {
  'use strict';

  const metaId = 'qbt_tracker_editor';
  const scriptId = 'qbt_trackers_toolbox_content_script';

  if (!document.getElementById(metaId)) {
    const config = {
      url: chrome.runtime.getURL(''),
    };

    const meta = document.createElement('div');
    meta.id = metaId;
    meta.setAttribute('data-config', JSON.stringify(config));
    meta.style.display = 'none';
    document.documentElement.appendChild(meta);
  }

  if (!document.getElementById(scriptId)) {
    const script = document.createElement('script');
    script.id = scriptId;
    script.src = chrome.runtime.getURL('js/content.js');
    (document.head || document.documentElement).appendChild(script);
  }
})();
