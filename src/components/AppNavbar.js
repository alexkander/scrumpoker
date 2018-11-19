import React, { Component } from 'react';
import PropTypes from 'prop-types';

export default class AppNavbar extends Component {
  render() {
    const { children, theme } = { theme: '', ...this.props };
    const [bg, text] = theme.split(':');
    const bgCls = bg ? `bg-${bg}` : '';
    const textCls = text ? `text-${text}` : '';
    return (
      <nav className={`navbar shadow ${bgCls} ${textCls}`}>{children}</nav>
    );
  }
}

AppNavbar.propType = {
  theme: PropTypes.string,
  children: PropTypes.element.isRequerid,
};
