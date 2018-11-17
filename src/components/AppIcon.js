import React, { Component } from 'react';
import PropTypes from 'prop-types';

export default class AppIcon extends Component {
  render() {
    const { type, icon } = { type: 'fas', ...this.props };
    const classes = icon.split(':').map(str => `fa-${str}`).join(' ');
    return (
      <i className={`${type} ${classes}`} />
    );
  }
}

AppIcon.propType = {
  type: PropTypes.string,
  icon: PropTypes.string,
};
