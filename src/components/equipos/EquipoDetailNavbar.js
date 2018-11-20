import React, { Component } from 'react';

import AppButton from '../AppButton';

export default class EquipoDetailNavbar extends Component {
  constructor(props) {
    super(props);
    this.state = { equipo: null };
  }

  setEquipo(equipo) {
    this.setState({ equipo });
  }

  render() {
    const { equipo } = this.state;
    return (
      <nav className="navbar shadow bg-secondary">
        <div className="d-flex flex-grow-1 w-100 align-items-center">
          <div className="pr-3">
            <AppButton
              theme=":light"
              waitFinishPromise={false}
              shadow={false}
              className="btn rounded-circle p-1 bg-transparent"
            >
              <i className="fas fa-chevron-left" />
            </AppButton>
          </div>
          <div className="flex-grow-1 pr-3 font-weight-bold text-truncate">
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
        </div>
      </nav>
    );
  }
}
