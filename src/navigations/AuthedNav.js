import React, { Component } from 'react';
import { HashRouter, Route } from 'react-router-dom';

import AppLoading from '../components/AppLoading';
import AppContainer from '../components/AppContainer';
import ScreenEquipoList from '../screens/equipos/ScreenEquipoList';
import ScreenEquipoDetail from '../screens/equipos/ScreenEquipoDetail';

export default class AuthedNav extends Component {
  constructor(props) {
    super(props);
    const { user } = props;
    this.state = { user };
  }

  componentWillReceiveProps(nextProps) {
    const { user } = nextProps;
    this.setState({ user });
  }

  render() {
    const { user } = this.state;
    if (!user) {
      return (
        <AppContainer align="center:center">
          <AppLoading />
          );
        </AppContainer>
      );
    }
    return (
      <HashRouter forceRefresh={false}>
        <AppContainer>
          <Route exact path="/" render={() => <ScreenEquipoList user={user} />} />
          <Route path="/equipo/:equipoId" render={props => <ScreenEquipoDetail user={user} {...props} />} />
        </AppContainer>
      </HashRouter>
    );
  }
}
