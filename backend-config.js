
/* Public client configuration migrated from harhor1e-lang/SDP.
   Do not put service-role keys, private keys, admin PINs, or server secrets here. */
(function () {
  const firebaseConfig = {"apiKey":"AIzaSyCwS_vyKFJxYD3xrczLyvSbAd3lYB0AIoU","authDomain":"aldin-de21f.firebaseapp.com","databaseURL":"https://aldin-de21f-default-rtdb.firebaseio.com/","projectId":"aldin-de21f","storageBucket":"aldin-de21f.firebasestorage.app","messagingSenderId":"31495559853","appId":"1:31495559853:web:1048bdfd8a3976d4d10424","measurementId":"G-03HZY7NR3T"};
  const supabase = {
    url: "https://hwkiujezomlvcbfhjdze.supabase.co",
    publishableKey: "sb_publishable_1w8y0092CPVn1nT3QfXESQ_PClvh-bz",
    storageBucket: "school-student-files",
    functions: {
      adminGateway: "school-admin-gateway",
      publicPortal: "school-public-portal",
      assistant: "bright-api",\n      liveService: "school-live-service"
    }
  };
  window.SCHOOL_BACKEND_CONFIG = Object.freeze({ firebase: Object.freeze(firebaseConfig), supabase: Object.freeze(supabase) });
  // SDK initialization only: no database reads/writes, uploads, or admin actions are run here.
  if (window.firebase && !window.firebase.apps.length) window.firebase.initializeApp(firebaseConfig);
  window.schoolBackend = Object.freeze({
    firebaseApp: window.firebase && window.firebase.apps.length ? window.firebase.app() : null,
    database: window.firebase && window.firebase.apps.length ? window.firebase.database() : null,
    storage: window.firebase && window.firebase.apps.length ? window.firebase.storage() : null,
    supabase: window.supabase && window.supabase.createClient
      ? window.supabase.createClient(supabase.url, supabase.publishableKey)
      : null
  });
})();
