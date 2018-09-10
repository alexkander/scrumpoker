'use strict';

angular.module('firebase', [
])

.service('firebase', function () { 'ngInject';
  return firebase;
})

.service('firebaseuiService', function (firebase) { 'ngInject';

  return new firebaseui.auth.AuthUI(firebase.auth());

})

.directive('firebaseuiWidget', function (firebaseuiService) { 'ngInject';
  return {
    scope: {
      onAuthed: '&',
    },
    link: function ($scope, $element, $attrs) {
      // Temp variable to hold the anonymous user data if needed.
      var data = null;
      // Hold a reference to the anonymous current user.
      var anonymousUser = firebase.auth().currentUser;

      firebaseuiService.start($element[0], {
        // Whether to upgrade anonymous users should be explicitly provided.
        // The user must already be signed in anonymously before FirebaseUI is
        // rendered.
        autoUpgradeAnonymousUsers: true,
        // Will use popup for IDP Providers sign-in flow instead of the default, redirect.
        signInFlow: 'popup',
        // signInSuccessUrl: 'https://www.alzadigital.com',
        signInOptions: [
          firebase.auth.GoogleAuthProvider.PROVIDER_ID,
          // firebase.auth.EmailAuthProvider.PROVIDER_ID,
          // firebase.auth.FacebookAuthProvider.PROVIDER_ID,
          // firebaseui.auth.AnonymousAuthProvider.PROVIDER_ID
        ],
        // Terms of service url.
        tosUrl: 'https://www.alzadigital.com/terms-of-services',
        // Privacy policy url.
        privacyPolicyUrl: 'https://www.alzadigital.com/policy-privacy',
        callbacks: {
          signInSuccessWithAuthResult: (authResult, redirectUrl) => {
            $scope.onAuthed({$authResult: authResult});
            // User successfully signed in.
            // Return type determines whether we continue the redirect automatically
            // or whether we leave that to developer to handle.
            return false;
          },
          // signInFailure callback must be provided to handle merge conflicts which
          // occur when an existing credential is linked to an anonymous user.
          signInFailure: (error) => {
            // For merge conflicts, the error.code will be
            // 'firebaseui/anonymous-upgrade-merge-conflict'.
            if (error.code != 'firebaseui/anonymous-upgrade-merge-conflict') {
              return Promise.resolve();
            }
            // The credential the user tried to sign in with.
            var cred = error.credential;
            // Copy data from anonymous user to permanent user and delete anonymous
            // user.
            // ...
            // Finish sign-in after data is copied.
            return firebase.auth().signInWithCredential(cred);
          }
        },
      });
    }
  }
})

.service('firestore', function () { 'ngInject';

  const firestore = firebase.firestore();
  const settings  = {/* your settings... */ timestampsInSnapshots: true};
  
  firestore.settings(settings);

  return firestore;

})