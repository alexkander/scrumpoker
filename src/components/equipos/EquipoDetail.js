import React from 'react';
import * as firebase from 'firebase';

import AppFirebaseComponent from '../AppFirebaseComponent';
import AppContainer from '../AppContainer';
import AppLoading from '../AppLoading';
import AppSquare from '../AppSquare';

export default class EquipoDetail extends AppFirebaseComponent {
  constructor(props) {
    super(props);
    this.state = { loaded: false, equipo: {}, miembros: [] };
    this.unsubscritions = {};
  }

  componentDidMount() {
    const { user, equipoId } = this.props;
    this._loadFirebase(user, equipoId);
  }

  componentWillReceiveProps(nextProps) {
    const userNew = nextProps.user;
    const equipoIdNew = nextProps.equipoId;
    const { user, equipoId } = nextProps;
    if (user.uid !== userNew.uid || equipoId !== equipoIdNew) {
      this._loadFirebase(user, equipoId);
    }
  }

  onChange(equipo) {
    const { onChange } = this.props;
    onChange(equipo);
  }

  execUnsubscribe(name) {
    if (this.unsubscritions[name]) {
      this.unsubscritions[name]();
      this.unsubscritions[name] = null;
      delete this.unsubscritions[name];
    }
  }

  addUnsubscribe(name, unsubscribe) {
    this.execUnsubscribe(name);
    this.unsubscritions[name] = unsubscribe;
  }

  unsubscribe() {
    Object.keys(this.unsubscritions)
      .map(unsubscribeName => this.execUnsubscribe(unsubscribeName));
  }

  userSubscribe(uid, role) {
    if (!this.listUsers[uid]) {
      this.addUnsubscribe(`user-${uid}`, firebase.firestore().collection('usuarios').doc(uid)
        .onSnapshot((usuarioDoc) => {
          this.listUsers[uid] = { role, data: usuarioDoc.data() };
          const miembros = Object.keys(this.listUsers)
            .map(memberId => this.listUsers[memberId]);
          this.setState({ miembros });
        }));
    }
  }

  _loadFirebase(user, equipoId) {
    this._unsubscribe();
    this.addUnsubscribe('team', firebase.firestore().collection('equipos').doc(equipoId)
      .onSnapshot((equipoDoc) => {
        const equipo = equipoDoc.data();
        this.onChange(equipo);
        this.setState({ equipo, loaded: true });
        this.listUsers = {};
        Object.keys(equipo._roles)
          .map(uid => this.userSubscribe(uid, equipo._roles[uid]));
      }));
  }

  render() {
    const { loaded, equipo, miembros } = this.state;
    if (!loaded) {
      return (
        <AppContainer>
          <AppLoading />
        </AppContainer>
      );
    }
    return (
      <AppContainer>
        <div className="d-flex flex-wrap pl-3 pt-3 flex-grownavbar-brand">
          { this.constructor.renderMembers(equipo, miembros) }
        </div>
      </AppContainer>
    );
  }

  static renderMembers(equipo, miembros) {
    return miembros.map(miembro => (
      <div
        key={`equipo-miembro-${miembro.data.uid}`}
        className="w-50 pr-3 pb-3 position-relative"
      >
        <AppSquare>
          <img className="img-fluid d-block" alt="" src={miembro.data.photoURL} />
        </AppSquare>
      </div>
    ));
  }
}
