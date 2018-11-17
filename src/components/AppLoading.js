import React, { Component } from 'react';

import AppContainer from './AppContainer';
import AppIcon from './AppIcon';

export default class AppLoading extends Component {
  render() {
    return (
      <AppContainer align="center:center">
        <AppIcon icon="spinner:spin:3x" />
      </AppContainer>
    );
  }
}
