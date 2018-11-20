import React, { Component } from 'react';
import * as firebase from 'firebase';
import ReactCSSTransitionGroup from 'react-addons-css-transition-group';
import { Link } from 'react-router-dom';

import AppContainer from '../AppContainer';
import AppLoading from '../AppLoading';
import AppSquare from '../AppSquare';

function integrantesTexto(equipo) {
  const cant = Object.keys(equipo.data._roles).length;
  if (cant === 1) {
    return '1 integrante';
  }
  return `${cant} integrantes`;
}

function getRoleCls(role) {
  return {
    integrante: 'bg-primary',
    owner: 'bg-success',
  }[role];
}

function renderUserRole(user, equipo) {
  const role = equipo.data._roles[user.uid];
  return (
    <div className={`rounded small shadow px-2 bg-primary text-light ${getRoleCls(role)}`}>
      { role }
    </div>
  );
}

export default class EquipoList extends Component {
  constructor(props) {
    super(props);
    this.listadoData = {};
    this.listadoIds = [];
    this.state = { listado: [], loaded: false };
    const { user } = props;
    this._loadFirebaseRestaurants(user, []);
  }

  componentWillReceiveProps(nextProps) {
    const { user } = nextProps;
    const { listado } = this.state;
    this._loadFirebaseRestaurants(user, listado);
  }

  _loadFirebaseRestaurants(user, oldListado) {
    let listado = oldListado;
    firebase.firestore().collection('equipos')
      .where(`_roles.${user.uid}`, '>', '')
      .onSnapshot((snap) => {
        listado = [...listado];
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
        this.setState({ listado, loaded: true });
      });
  }

  render() {
    const { user } = this.props;
    const { listado, loaded } = this.state;
    const items = [];

    if (!loaded) {
      items.push(<AppLoading key="AppLoading" />);
    } else {
      items.push(
        <div key="EquiposItems" className="pt-3 px-3">
          { listado.map(item => (
            <Link className="pb-3 d-block text-light" key={`equipo-${item.id}`} to={`equipo/${item.id}`}>
              <div className="rounded shadow bg-secondary d-flex">
                <div>
                  <AppSquare size="5rem" rounded={false}>
                    <i className="fas fa-users fa-2x" />
                  </AppSquare>
                </div>
                <div className="flex-grow-1 p-3 text-truncate">
                  <div className="text-truncate">
                    {`${item.data.nombre}`}
                  </div>
                  <div className="text-truncate">
                    <small>{`${integrantesTexto(item)}`}</small>
                  </div>
                </div>
                <div className="py-3 pr-3">
                  { renderUserRole(user, item) }
                </div>
              </div>
            </Link>
          )) }
        </div>,
      );
    }
    return (
      <AppContainer>
        <ReactCSSTransitionGroup
          transitionName="fade"
          transitionEnterTimeout={100}
          transitionLeaveTimeout={100}
          className="w-100 h-100"
        >
          {items}
        </ReactCSSTransitionGroup>
      </AppContainer>
    );
  }
}
