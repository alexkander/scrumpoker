import React, { Component } from 'react';
import PropTypes from 'prop-types';
import * as firebase from 'firebase';

export default class EquipoList extends Component {
  constructor(props) {
    super(props);
    const { user } = props;
    this.listadoData = {};
    this.listadoIds = [];
    this.state = { user, listado: [], loaded: true };
  }

  componentWillReceiveProps(nextProps) {
    const { user } = nextProps;
    const { listado } = this.state;
    this._loadFirebaseRestaurants(user, [...listado]);
  }

  _loadFirebaseRestaurants(user, listado) {
    firebase.firestore().collection('equipos')
      .where(`_roles.${user.uid}`, '>', '')
      .onSnapshot((snap) => {
        snap.docChanges()
          .forEach((change) => {
            const doc = this.listadoData[change.doc.id] || {
              id: change.doc.id,
              data: {},
            };
            this.listadoData[change.doc.id] = doc;
            if (change.type === 'added') {
              listado.push(doc);
              this.listadoIds.push(doc.id);
              doc.data = { ...doc.data, ...change.doc.data() };
            }
            if (change.type === 'modified') {
              doc.data = { ...doc.data, ...change.doc.data() };
            }
            if (change.type === 'removed') {
              const pos = this.listadoIds.indexOf(change.doc.id);
              if (pos !== -1) {
                listado.splice(pos, 1);
                this.listadoIds.splice(pos, 1);
                this.listadoData[change.doc.id] = null;
                delete this.listadoData[change.doc.id];
              }
            }
          });
        this.setState({ listado });
      });
  }

  render() {
    const { listado } = this.state;
    console.log('listado', listado);
    return (
      <div>Equipos listado</div>
    );
  }
}

EquipoList.propType = {
  user: PropTypes.object,
};
