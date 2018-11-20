import React, { Component } from 'react';
import * as firebase from 'firebase';

import AppContainer from '../AppContainer';
import AppLoading from '../AppLoading';

export default class EquipoDetail extends Component {
  constructor(props) {
    super(props);
    const { user, equipoId } = props;
    this.state = { user, loaded: false, equipo: {} };
    this._loadFirebase(user, equipoId);
  }

  componentWillReceiveProps(nextProps) {
    const { user, equipoId } = nextProps;
    this._loadFirebase(user, equipoId);
  }

  onChange(equipo) {
    const { onChange } = this.props;
    onChange(equipo);
  }

  _loadFirebase(user, equipoId) {
    firebase.firestore().collection('equipos').doc(equipoId)
      .onSnapshot((equipoDoc) => {
        const equipo = equipoDoc.data();
        this.onChange(equipo);
        this.setState({ equipo, loaded: true });
      });
  }

  render() {
    const { user, loaded, equipo } = this.state;
    console.log('equipo', loaded, equipo);
    if (!loaded) {
      return (
        <AppContainer>
          <AppLoading />
        </AppContainer>
      );
    }
    return (
      <AppContainer>
        {`Detalle del equip2o ${equipo.nombre}`}
      </AppContainer>
    );
  }
}
