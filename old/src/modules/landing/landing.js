'use strict';

angular.module('app.landing', ['ui.router',
])

.config(function ($stateProvider) { 'ngInject';

  $stateProvider
  .state({
    name: 'app.landing',
    // abstract: true,
    url : '/',
    views : {
      app: {
        templateUrl: 'modules/landing/landing.html',
        controller: 'LandingCtrl',
        controllerAs: 'LandingCtrl'
      }
    }
  });

})

.controller('LandingCtrl', function () { 'ngInject';

});