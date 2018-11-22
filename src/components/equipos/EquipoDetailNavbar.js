import React, { Component } from 'react';
import { createBrowserHistory } from 'history';

import AppButton from '../AppButton';
import AppNavbar from '../AppNavbar';

const history = createBrowserHistory();

export default class EquipoDetailNavbar extends Component {
  constructor(props) {
    super(props);
    this.state = { equipo: null };
  }

  onGoBack() {
    history.goBack();
  }

  setEquipo(equipo) {
    this.setState({ equipo });
  }

  render() {
    const { equipo } = this.state;
    return (
      <AppNavbar>
        <div className="pr-3">
          <AppButton
            theme=":light"
            waitFinishPromise={false}
            shadow={false}
            onClick={e => this.onGoBack()}
            className="btn rounded-circle p-1 bg-transparent"
          >
            <i className="fas fa-chevron-left" />
          </AppButton>
        </div>
        <div className="navbar-brand flex-grow-1 pr-3 text-truncate">
          {`${equipo && equipo.nombre}`}
        </div>
        <div className="text-center">
          <AppButton
            theme=":light"
            waitFinishPromise={false}
            shadow={false}
            className="btn rounded-circle p-1 bg-transparent"
          >
            <i className="fas fa-edit" />
          </AppButton>
        </div>
      </AppNavbar>
    );
  }
}
