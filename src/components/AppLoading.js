import React, { Component } from 'react';

import AppContainer from './AppContainer';

export default class AppLoading extends Component {
  render() {
    return (
      <AppContainer align="center:center">
        <i className="fas fa-spinner fa-spin fa-3x" />
      </AppContainer>
    );
  }
}
