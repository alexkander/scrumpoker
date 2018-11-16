'use strict';

angular.module('app.equipoItem', ['ui.router', 'ngSanitize',
])

.config(function ($stateProvider) { 'ngInject';

  $stateProvider
  .state({
    name: 'app.equipoItem',
    // abstract: true,
    url : '/equipo/:equipoId',
    cache: false,
    views : {
      app: {
        templateUrl: 'modules/equipo-item/equipo-item.html',
        controller: 'EquipoItemCtrl',
        controllerAs: 'EquipoItemCtrl'
      }
    }
  });

})

.constant('OpcionesVotoInfitite', -1)

.constant('OpcionesVotoNose', -2)

.service('OpcionesVoto', function (OpcionesVotoInfitite, OpcionesVotoNose) { 'ngInject';
  return [
    { valor: 0, color: 'secondary', content: '0' },
    { valor: 1, color: 'primary',   content: '1' },
    { valor: 2, color: 'success',   content: '2' },
    { valor: 3, color: 'warning',   content: '3' },
    { valor: 5, color: 'danger',    content: '5' },
    { valor: 8, color: 'info',      content: '8' },
    { valor: 13, color: 'light',     content: '13' },
    { valor: OpcionesVotoInfitite, color: 'secondary', content: '<i class="fas fa-infinity"></i>' },
    { valor: OpcionesVotoNose, color: 'secondary', content: '<i class="fas fa-question"></i>' },
  ];
})

.filter('opcionVotoColor', function (OpcionesVoto) { 'ngInject';
  const porVoto = {};
  OpcionesVoto.map((item) => {
    porVoto[item.valor] = item.color;
  });
  return (voto) => {
    return porVoto[voto] || 'secondary';
  };
})

.filter('opcionVotoContent', function (OpcionesVoto) { 'ngInject';
  const porVoto = {};
  OpcionesVoto.map((item) => {
    porVoto[item.valor] = item.content;
  });
  return (voto, cerrada) => {
    if (porVoto[voto]) {
      return `<div class="display-3">${porVoto[voto]}</div>`;
    }
    if (cerrada) {
      return '<div class="h3">No votó</div>';
    }
    return '<i class="fas fa-sync fa-spin fa-3x"></i>';
  };
})

.controller('EquipoItemCtrl', function (Equipos, Usuarios, Votos, OpcionesVoto, OpcionesVotoInfitite, OpcionesVotoNose, firebase, $scope, $q, $timeout, $stateParams) { 'ngInject';

  this.OpcionesVoto = OpcionesVoto;

  const equipoId = $stateParams.equipoId;

  let equipoRef = Equipos.doc($stateParams.equipoId);
  let votacionRef = null;
  let ultimaVotacionRef = null;

  $scope.$parent.AppCtrl.currentUserPromise
  .then((user) => {
    this.currentUser = user;
    const unsubscribeEquipo = equipoRef
    .onSnapshot((equipoDoc) => {
      $timeout(() => {
        this.equipo = equipoDoc.data();
        this.equipoActual = angular.extend({}, this.equipo);
        this.listUsers = {};
        angular.forEach(this.equipo._roles, (role, uid) => {
          if (!this.listUsers[uid]) {
            const unsubscribeUsuario = Usuarios.doc(uid)
            .onSnapshot((usuarioDoc) => {
              $timeout(() => {
                this.listUsers[uid] = { role, data: usuarioDoc.data(), };
              });
            });
            $scope.$on('$destroy', () => { unsubscribeUsuario(); });
          }
        });
        if (this.equipo.votacion) {
          votacionRef = Votos.doc(this.equipo.votacion);
          const unsubscribeVotacion = votacionRef
          .onSnapshot((votacionDoc) => {
            $timeout(() => {
              this.votacion = votacionDoc.data();
            });
          })
          $scope.$on('$destroy', () => { unsubscribeVotacion(); });
        } else {
          this.votacion = null;
          votacionRef = null;
        }
      });
    });
    // equipoRef.get()
    // .then((snap) => {
    //   this.equipo = snap.data();
    //   if (this.esOwner()) {
    //     this.cancelarVotacion();
    //   }
    // });
    $scope.$on('$destroy', () => { unsubscribeEquipo(); });
    this.buscarUsuario('');
  });

  this.voto = null;

  this.buscarUsuario = (equipo) => {
    this.resultadoBusqueda = [];
    console.log('buscarUsuario', equipo);
    const resultadoBusqueda = this.resultadoBusqueda;
    const start = equipo;
    const end   = equipo + '\uf8ff';
    Usuarios
    .orderBy('uid')
    .limit(5)
    .startAt(start)
    .endAt(end)
    .get()
    .then((querySnapshot) => {
      return $timeout(() => {
        querySnapshot.forEach((doc) => {
          resultadoBusqueda.push(doc.data());
        });
      })
    })
  };

  this.agregarIntegrante = (usuario, role = 'integrante') => {
    console.log('agregarIntegrante', usuario, role);
    this.equipo._roles[usuario.uid] = role;
    this.listUsers[usuario.uid] = {
      role: role,
      data: usuario,
    };
    equipoRef.set({
      _roles: { [usuario.uid]: role }
    }, { merge: true });
  };

  this.eliminarIntegrante = (usuario) => {
    this.listUsers[usuario.uid] = null;
    delete this.listUsers[usuario.uid];
    this.equipo._roles[usuario.uid] = null;
    delete this.equipo._roles[usuario.uid];
    equipoRef.set({
      _roles: { [usuario.uid]: firebase.firestore.FieldValue.delete() }
    }, { merge: true });
  };

  this.iniciarVotacion = () => {
    this.voto = null;
    const votos = {};
    angular.forEach(this.listUsers, (user, uid) => votos[uid] = false);
    Votos.add({ equipoId: $stateParams.equipoId, votos })
    .then((docRef) => {
      return equipoRef.set({ votacion: docRef.id }, { merge: true});
    });
  };

  this.cancelarVotacion = () => {
    if (this.equipo.votacion) {
      Votos.doc(this.equipo.votacion)
      .delete()
      .then(() => {
        votacionRef = null;
      });
    }
    equipoRef.set({
      votacion: false,
    }, { merge: true });
  };

  this.enviarVoto = (voto) => {
    votacionRef
    .set({ votos: { [this.currentUser.uid]: voto } }, {merge: true})
    .then(() => {
      console.log('success')
    });
  };

  this.deshacerVoto = (uid) => {
    if(uid === this.currentUser.uid && !this.votacionCerrada()) {
      this.enviarVoto(false);  
    }
  };

  this.cerrarVotacion = () => {
    let sum = 0, count = 0, countVotos = 0, countInfinite = 0, countNose = 0, countNoVoto = 0;
    angular.forEach(this.votacion.votos, (voto) => {
      count++;
      if (OpcionesVotoInfitite===voto) {
        countInfinite++;
      } else if (OpcionesVotoNose===voto) {
        countNose++;
      } else if (false===voto) {
        countNoVoto++;
      } else {
        countVotos++;
        sum = sum + voto;
      }
    });
    const avg = countVotos? sum / countVotos : null;
    votacionRef
    .set({ countInfinite, countNose, countVotos, countNoVoto, count, sum, avg, cerrada: true }, {merge: true})
    .then(() => {
      console.log('success');
    });
  };

  this.esOwner = () => this.equipo && this.equipo._roles[this.currentUser.uid] == 'owner';

  this.sinVotacion = () => !this.votacion;

  this.mostrarVotacion = () => this.votacion && this.votacion.votos[this.currentUser.uid] === false;

  this.mostrarVotos = () => this.votacion && this.votacion.votos[this.currentUser.uid] !== false;

  this.votacionCerrada = () => this.votacion && this.votacion.cerrada;

  this.estaEditando = () => this.editando;

  this.iniciarEdicion = () => {
    this.editando       = true;
    this.equipoOriginal = this.equipo;
    this.equipo         = angular.extend({}, this.equipo);
  };

  this.cancelarEdicion = () => {
    this.editando = false;
    this.equipo   = this.equipoOriginal;
  };

  this.guardarCambios = () => {
    equipoRef.set({
      nombre: this.equipo.nombre,
    }, { merge: true })
    .then(() => {
      $timeout(() => {
        this.editando = false;
        this.equipoActual = this.equipo;
      });
    });
  };

});
