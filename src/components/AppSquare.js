import React, { Component } from 'react';
import PropTypes from 'prop-types';

export default class AppSquare extends Component {
  render() {
    const { children, size } = this.props;
    return (
      <div className="rounded shadow AppSquare--container" style={{ width: size }}>
        <div className="AppSquare--inner">{children}</div>
      </div>
    );
  }
}

AppSquare.propType = {
  width: PropTypes.string,
  children: PropTypes.element.isRequerid,
};
