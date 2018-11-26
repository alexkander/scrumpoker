import React, { Component } from 'react';
import { Button } from 'antd';

export default class EquipoAddButton extends Component {
  render() {
    const { onClick } = this.props;
    return (
      <Button
        size="large"
        shape="circle"
        icon="plus"
        style={styles.button}
        onClick={() => onClick(true)}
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
