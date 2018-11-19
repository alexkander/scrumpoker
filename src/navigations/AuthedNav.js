import React, { Component } from 'react';
import PropTypes from 'prop-types';

import AppLoading from '../components/AppLoading';
import AppContainer from '../components/AppContainer';
import ScreenEquipoList from '../screens/equipos/ScreenEquipoList';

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
        </AppContainer>
      );
    }
    return (
      <ScreenEquipoList user={user} />
    );
  }
}

AuthedNav.propType = {
  user: PropTypes.object,
};
