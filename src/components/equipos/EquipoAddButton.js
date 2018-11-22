import React, { Component } from 'react';
import AppButton from '../AppButton';

export default class EquipoAddButton extends Component {
  render() {
    const { onClick } = this.props;
    return (
      <AppButton
        onClick={() => onClick()}
        theme="secondary:light"
        className="rounded-circle EquipoAddButton"
      >
        <i className="fas fa-plus" />
      </AppButton>
    );
  }
}
