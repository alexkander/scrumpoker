import React, { Component } from 'react';

export default class AppNavbar extends Component {
  render() {
    const { children } = { ...this.props };
    return (
      <nav className="navbar shadow bg-secondary AppNavbar">
        <div className="d-flex flex-grow-1 w-100 align-items-center">
          {children}
        </div>
      </nav>
    );
  }
}
