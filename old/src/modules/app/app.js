

angular.module('app', ['ui.router', 'ngAnimate',
  'firebase',
  'app.landing',
  'app.equipos',
])

  .config(($stateProvider, $urlRouterProvider) => { 'ngInject';

  // Initialize Firebase
  var config = {
    apiKey: 'AIzaSyArIarmIS3v6ySRufM2Ferk7cP1SSAI2sU',
    authDomain: 'scrum-cards-ebd50.firebaseapp.com',
    projectId: 'scrum-cards-ebd50',
    storageBucket: 'scrum-cards-ebd50.firebasestorage.app',
    messagingSenderId: '43813285107',
    appId: '1:43813285107:web:d194d2d05a27dc139f1b86'
  };
  firebase.initializeApp(config);

  $urlRouterProvider.otherwise('/');

  $stateProvider
  .state({
    name: 'app',
    abstract: true,
    views : {
      root: {
        template: '<div class="w-100 h-100" ui-view="app"></div>',
        controller: 'AppCtrl',
        controllerAs: 'AppCtrl'
      }
    }
  });

})

  .run(($rootScope, $timeout) => { 'ngInject';
  function onDeviceReady() {
    console.log('deviceReady');
    $timeout(() => {
      $rootScope.isCordova = !!window.cordova;
      if (window.cordova && window.screen && window.screen.orientation) {
        console.log('screen Settings');
        if (window.isTablet) {
          if (window.screen.orientation.unlock) {
            console.log('unlock orientation changes');
            window.screen.orientation.unlock();
          }
        } else {
          if (window.screen.orientation.lock) {
            console.log('lock orientation in portrait');
            window.screen.orientation.lock('portrait');
          }
        }
      }
    });
  }
  document.addEventListener('deviceready', onDeviceReady, false);
})

  .controller('AppCtrl', function (firebase, $state, $timeout, $q, Usuarios) {
 'ngInject';

    this.currentUserPromise = new $q((resolve, reject) => {
      this.currentUser = firebase.auth().currentUser;
      firebase.auth()
        .onAuthStateChanged((user) => $timeout(() => {
          console.log('onAuthStateChanged', user);
          this.currentUser = user || false;
          this.currentUserPromise = $q.resolve(user);
          resolve && resolve(this.currentUser);
          resolve = null;
        }));
    });

    this.currentUserPromise
      .then((user) => {
        if (!user) {
          $state.go('app.landing');
        } else if ($state.is('app.landing')) {
          $state.go('app.equipos');
        }
      });

    this.signOut = () => firebase.auth()
    .signOut()
    .then(function() {
      $state.go('app.landing');
    });

    this.loginGoogle = () => firebase.auth()
    .signInWithPopup(new firebase.auth.GoogleAuthProvider())
    .then((authResult) => $timeout(() => this.onAuthed(authResult)))
    .catch((err) => console.error('loginGoogle', err));

    this.onAuthed = ($authResult) => {
      console.log('onAuthed', $authResult);
      const user = $authResult.user;
      if (user) {
        Usuarios.doc(user.uid)
          .set({
            uid: user.uid,
            email: user.email,
            photoURL: user.photoURL,
            displayName: user.displayName,
          }, { merge: true })
          .catch((err) => {
            console.error(err);
            return this.signOut();
          });
        $state.go('app.equipos');
      }
    };
  })

  .directive('goback', () => { 'ngInject';
  return {
    link: function ($scope, $element, $attributes) {
      $element.on('click' ,function () {
        history.back();
      });
    }
  }
})

  .service('firebaseuiService', () => { 'ngInject';

  return new firebaseui.auth.AuthUI(firebase.auth());

});
