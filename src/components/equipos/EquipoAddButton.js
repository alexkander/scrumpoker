import React, { Component } from 'react';
import { Button } from 'antd';

export default class EquipoAddButton extends Component {
  render() {
    return (
      <Button
        ghost
        size="large"
        shape="circle"
        icon="plus"
        style={styles.button}
      />
    );
  }
}

const styles = {
  button: {
    position: 'absolute',
    bottom: '1rem',
    right: '1rem',
  },
};
