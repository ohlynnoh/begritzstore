window.BEGRITZ_RELEASE = {"version":"1.43","updated":"2026-12-12T09:29:39.983Z"};
document.querySelectorAll("[data-site-version]").forEach(el=>el.textContent=window.BEGRITZ_RELEASE.version);
document.querySelectorAll("[data-site-year]").forEach(el=>el.textContent=new Intl.DateTimeFormat("en",{year:"numeric",timeZone:"Asia/Taipei"}).format(new Date()));
