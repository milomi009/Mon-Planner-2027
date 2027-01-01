const CACHE='planner-2027-v1';
const FILES=['./','./index.html','./manifest.webmanifest',
'./pages/accueil.html','./pages/organisation.html','./pages/sport-activites.html',
'./pages/etudes-avenir.html','./pages/lifestyle-selfcare.html','./pages/repas-recettes.html',
'./pages/suivi-medical.html','./pages/objectifs-projets.html','./pages/bilans-retrospectives.html','./pages/vision-board.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
