'use strict';

angular.module('app.equipos', ['ui.router',
  'app.equipoItem',
])

.config(function ($stateProvider) { 'ngInject';

  $stateProvider
  .state({
    name: 'app.equipos',
    // abstract: true,
    url : '/equipos',
    cache: false,
    views : {
      app: {
        templateUrl: 'modules/equipos/equipos.html',
        controller: 'EquiposCtrl',
        controllerAs: 'EquiposCtrl'
      }
    }
  });

})

.service('Usuarios', function (firestore) { 'ngInject';
  return firestore.collection('usuarios');
})

.service('Equipos', function (firestore) { 'ngInject';
  return firestore.collection('equipos');
})

.service('Votos', function (firestore) { 'ngInject';
  return firestore.collection('votos');
})

.controller('EquiposCtrl', function (Equipos, Usuarios, $scope, $q, $timeout) { 'ngInject';

  const listadoData = {};
  const listadoIds = [];
  this.listado = [];
  this.equipo = {};

  this.crearEquipo = () => {
    console.log('crearEquipo', this.equipo);
    Equipos.add(this.equipo)
    .then(() => {
      $('#modalCrearEquipo').modal('hide');
    });
  };

  this.showModalCrearEquipo = () => {
    this.equipo = { _roles: { [this.currentUser.uid]: 'owner' } };
    $('#modalCrearEquipo').modal('show');
  };
  
  $scope.$parent.AppCtrl.currentUserPromise
  .then((user) => {
    this.currentUser = user;
    const unsubscribe = Equipos
    .where(`_roles.${this.currentUser.uid}`, '>', '')
    .onSnapshot((snap) => {
      $timeout(() => {

        snap.docChanges()
        .forEach((change) => {
          const doc = listadoData[change.doc.id] = listadoData[change.doc.id] || {
            id: change.doc.id,
            data: {},
          };
          if (change.type === 'added') {
            this.listado.push(doc);
            listadoIds.push(doc.id);
            angular.extend(doc.data, change.doc.data());
          }
          if (change.type === 'modified') {
            angular.extend(doc.data, change.doc.data());
          }
          if (change.type === 'removed') {
            const pos = listadoIds.indexOf(change.doc.id)
            if (pos!==-1) {
              this.listado.splice(pos, 1);
              listadoIds.splice(pos, 1);
              listadoData[change.doc.id] = null;
              delete listadoData[change.doc.id];
            }
          }
        });
        
      });
    });
    
    $scope.$on('$destroy', () => { unsubscribe(); });

  });


})

.filter('roleClass', function () { 'ngInject';
  return (role) => {
    return {
      owner: ['bg-success', 'text-light'],
      integrante: ['bg-primary', 'text-light'],
    }[role] || ['border', 'border-dark'];
  };
})

.filter('equipoIntegrantes', function () { 'ngInject';
  return (equipo) => {
    console.log(equipo)
    var integrantes = Object.keys(equipo._roles).length;
    return integrantes===1? '1 integrante': (integrantes + ' integrantes');
  };
});