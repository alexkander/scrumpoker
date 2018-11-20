import React, { Component } from 'react';

export default class AppSquare extends Component {
  render() {
    const { children, size, rounded } = { rounded: true, ...this.props };
    const rounedCls = rounded ? 'rounded' : '';
    return (
      <div className={`AppSquare--container ${rounedCls} shadow position-relative`} style={{ width: size }}>
        <div className="AppSquare--inner d-flex w-100 h-100 h-100 align-items-center justify-content-center">
          {children}
        </div>
      </div>
    );
  }
}
