import React, { Component } from 'react';

export default class AppSquare extends Component {
  render() {
    const {
      children, size, rounded, shadow,
    } = { rounded: true, shadow: true, ...this.props };
    const roundedCls = rounded ? 'rounded' : '';
    const shadowCls = shadow ? 'shadow' : '';
    return (
      <div className={`AppSquare--container ${roundedCls} ${shadowCls} position-relative`} style={{ width: size }}>
        <div className="AppSquare--inner d-flex w-100 h-100 h-100 align-items-center justify-content-center">
          {children}
        </div>
      </div>
    );
  }
}
