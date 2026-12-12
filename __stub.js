(function () {
  var KEY = '__fakecloud';
  function get() { try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function set(v) { sessionStorage.setItem(KEY, JSON.stringify(v)); }
  var listeners = [];
  function snap() { var d = get(); return { exists: !!d, data: function () { return d; } }; }
  function emit() { var s = snap(); listeners.forEach(function (cb) { cb(s); }); }
  var user = { email: 'mohamedtaha21292@gmail.com', uid: 'u1' };
  window.firebase = {
    initializeApp: function () {},
    auth: {
      GoogleAuthProvider: function () { this.setCustomParameters = function () {}; }
    },
    auth: null
  };
  window.firebase.auth = function () {
    return {
      currentUser: user,
      onAuthStateChanged: function (cb) { setTimeout(function () { cb(user); }, 10); },
      signInWithPopup: function () { return Promise.resolve({ user: user }); },
      signOut: function () { return Promise.resolve(); }
    };
  };
  window.firebase.firestore = function () {
    return {
      enablePersistence: function () { return Promise.resolve(); },
      collection: function () {
        return {
          doc: function () {
            return {
              set: function (v) { set(v); setTimeout(emit, 20); return Promise.resolve(); },
              get: function () { return Promise.resolve(snap()); },
              onSnapshot: function (cb) { listeners.push(cb); setTimeout(function () { cb(snap()); }, 20); return function () {}; }
            };
          }
        };
      }
    };
  };
})();
