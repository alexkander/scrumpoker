import React from 'react';
import * as firebase from 'firebase';
import ReactCSSTransitionGroup from 'react-addons-css-transition-group';
import SwipeToDelete from 'react-swipe-to-delete-component';
import { Link } from 'react-router-dom';

import AppFirebaseComponent from '../AppFirebaseComponent';
import AppContainer from '../AppContainer';
import AppLoading from '../AppLoading';
import AppSquare from '../AppSquare';
import EquipoAddButton from './EquipoAddButton';
import EquipoForm from './EquipoForm';

import 'react-swipe-to-delete-component/dist/swipe-to-delete.css';

export default class EquipoList extends AppFirebaseComponent {
  constructor(props) {
    super(props);
    const { user } = props;
    this.listadoData = {};
    this.listadoIds = [];
    this.state = { user, listado: [], loaded: false };
    this.count = 0;
  }

  componentDidMount() {
    const { user } = this.props;
    const { listado } = this.state;
    this._loadFirebase(user, listado);
  }

  componentWillReceiveProps(nextProps) {
    const userNew = nextProps.user;
    const { user } = this.props;
    const { listado } = this.state;
    if (user.uid !== userNew.uid) {
      this._loadFirebase(user, listado);
    }
  }

  openModalAddEquipo() {
    console.log(1111111);
  }

  _loadFirebase(user, oldListado) {
    let listado = oldListado;
    this._unsubscribe();
    this.unsubscribe = firebase.firestore().collection('equipos')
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
        this.setState({ user, listado, loaded: true });
      });
  }

  render() {
    const { user, listado, loaded } = this.state;
    const items = [];

    if (!loaded) {
      items.push(<AppLoading key="AppLoading" />);
    } else {
      items.push(
        <div key="EquiposItems" className="w-100 h-100 position-relative">
          <div className="list-group list-group-flush">
            { listado.map(item => (
              <SwipeToDelete key={`equipo-${item.id}`}>
                <Link className="d-flex align-items-center bg-dark text-light list-group-item list-group-item-action rounded-0 p-0" to={`equipo/${item.id}`}>
                  <div>
                    <AppSquare size="5rem" rounded={false} shadow={false}>
                      <i className="fas fa-users fa-2x" />
                    </AppSquare>
                  </div>
                  <div className="flex-grow-1 pr-3 py-3 text-truncate">
                    <div className="text-truncate">
                      {`${item.data.nombre}`}
                    </div>
                    <div className="text-truncate">
                      <small>{`${this.constructor.integrantesTexto(item)}`}</small>
                    </div>
                  </div>
                  <div className="py-3 pr-3">
                    { this.constructor.renderUserRole(user, item) }
                  </div>
                </Link>
              </SwipeToDelete>
            )) }
          </div>
          <EquipoAddButton onClick={() => this.openModalAddEquipo()} />
          <EquipoForm ref="form" />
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

  static renderUserRole(user, equipo) {
    const role = equipo.data._roles[user.uid];
    return (
      <div className={`rounded small shadow px-2 bg-primary text-light ${this.getRoleCls(role)}`}>
        { role }
      </div>
    );
  }

  static integrantesTexto(equipo) {
    const cant = Object.keys(equipo.data._roles).length;
    if (cant === 1) {
      return '1 integrante';
    }
    return `${cant} integrantes`;
  }

  static getRoleCls(role) {
    return {
      integrante: 'bg-primary',
      owner: 'bg-success',
    }[role];
  }
}
