import React, { Component } from 'react';
import PropTypes from 'prop-types';

import EquiposListScreen from '../screens/EquiposListScreen';
import AppLoading from '../components/AppLoading';
import AppContainer from '../components/AppContainer';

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
      <div className="bg-secondary shadow">
        <nav className="navbar navbar-light shadow">
          <div className="d-flex flex-grow-1 w-100 align-items-center">
            <div className="navbar-brand text-light text-truncate">
              <div>
                <img className="img-fluid d-block" alt="" src="{user.photoURL}" />
              </div>
            </div>
            <div className="flex-grow-1 pr-3 small">
              <div className="font-weight-bold">{user.displayName}</div>
              <div className="font-italic">{user.email}</div>
            </div>
            <div className="text-light">
              <i className="fas fa-power-off fa-lg" />
            </div>
          </div>
        </nav>
      </div>
    );
  }
}

AuthedNav.propType = {
  user: PropTypes.object,
};
