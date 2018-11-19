import React, { Component } from 'react';
import ProfileNavbar from '../../components/navbars/ProfileNavbar';
import AppContainer from '../../components/AppContainer';
import EquipoList from '../../components/equipos/EquipoList';

export default class ScreenEquipoList extends Component {
  constructor(props) {
    super(props);
    const { user } = props;
    this.listadoData = {};
    this.listadoIds = [];
    this.state = { user, listado: [], loaded: true };
  }

  componentWillReceiveProps(nextProps) {
    const { user } = nextProps;
    this.setState({ user });
  }

  render() {
    const { user } = this.state;
    return (
      <AppContainer>
        <ProfileNavbar user={user} />
        <EquipoList user={user} />
      </AppContainer>
    );
  }
}
