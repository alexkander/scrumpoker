import React, { Component } from 'react';
import AppContainer from '../../components/AppContainer';
import ProfileNavbar from '../../components/navbars/ProfileNavbar';

export default class ScreenEquipoDetail extends Component {
  constructor(props) {
    super(props);
    console.log('props', props);
    const { user } = props;
    const { equipoId } = props.match.params;
    this.state = {
      user,
      loaded: false,
      equipo: {},
    };
  }

  componentWillReceiveProps(nextProps) {
    const { equipoId } = nextProps;
  }

  render() {
    const { user, loaded, equipo } = this.state;
    return (
      <AppContainer>
        <ProfileNavbar user={user} />
        <AppContainer>
          Detalle del equipo
        </AppContainer>
      </AppContainer>
    );
  }
}
