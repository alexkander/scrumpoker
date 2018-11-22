import React, { Component } from 'react';
import * as firebase from 'firebase';
import { notify } from 'react-notify-toast';

import AppButton from '../components/AppButton';

export default class SignupScreen extends Component {
  async googleLoginIn() {
    try {
      await firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider());
      notify.show('Bienvenido', 'success');
    } catch (error) {
      notify.show(error.message, 'error');
    }
  }

  render() {
    return (
      <div>
        <div className="bg-dark d-flex w-100 h-100 flex-column align-items-center justify-content-center">
          <div className="text-light text-center">
            <div className="text-secondary">
              <i className="fas fa-users fa-10x" />
            </div>
            <div className="h2 py-3">Scrum Cards</div>
            <AppButton onClick={() => this.googleLoginIn()}>
              <i className="fab fa-google" />
              <span className="pl-2">Iniciar sesión con Google</span>
            </AppButton>
          </div>
        </div>
      </div>
    );
  }
}
