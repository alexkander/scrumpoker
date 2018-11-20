import React, { Component } from 'react';
import * as firebase from 'firebase';
import { notify } from 'react-notify-toast';

import AppSquare from '../AppSquare';
import AppButton from '../AppButton';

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

  async logout() {
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          resolve();
        }, 3000);
      });
      // await firebase.auth().signOut();
      notify.show('Adiós!', 'success');
    } catch (error) {
      notify.show(error.message, 'error');
    }
  }

  render() {
    const { user } = this.state;
    return (
      <nav className="navbar shadow bg-secondary">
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
          <div className="text-center">
            <AppButton
              theme=":light"
              hideContentWhenWaiting
              shadow={false}
              onClick={e => this.logout()}
              className="btn rounded-circle p-1 bg-transparent"
            >
              <i className="fas fa-power-off fa-lg" />
            </AppButton>
          </div>
        </div>
      </nav>
    );
  }
}
