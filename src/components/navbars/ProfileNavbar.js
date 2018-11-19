import React, { Component } from 'react';
import PropTypes from 'prop-types';

import AppSquare from '../AppSquare';
import AppNavbar from '../AppNavbar';

export default class ProfileNavbar extends Component {
  constructor(props) {
    super(props);
    const { user } = props;
    this.state = { user };
  }

  componentWillReceiveProps(nextProps) {
    const { user } = nextProps;
    this.setState({ user });
  }

  render() {
    const { user } = this.state;
    return (
      <AppNavbar theme="secondary">
        <div className="d-flex flex-grow-1 w-100 align-items-center">
          <div className="pr-3">
            <AppSquare size="3rem">
              <img className="img-fluid d-block" alt="" src={user.photoURL} />
            </AppSquare>
          </div>
          <div className="flex-grow-1 pr-3 small text-truncate">
            <div className="font-weight-bold text-truncate">
              {`${user.displayName}`}
            </div>
            <div className="font-italic text-truncate">
              {`${user.email}`}
            </div>
          </div>
          <div className="text-light">
            <i className="fas fa-power-off fa-lg" />
          </div>
        </div>
      </AppNavbar>
    );
  }
}

ProfileNavbar.propType = {
  user: PropTypes.object,
};
