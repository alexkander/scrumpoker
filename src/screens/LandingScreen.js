import React, { Component } from 'react';
import * as firebase from 'firebase';
import { notify } from 'react-notify-toast';

import AppButton from '../components/AppButton';
import AppIcon from '../components/AppIcon';

export default class SignupScreen extends Component {
  googleLoginIn() {
    const provider = new firebase.auth.GoogleAuthProvider();

    return firebase.auth().signInWithPopup(provider).then((result) => {
      notify.show('Bienvenido', 'success');
    }).catch((error) => {
      notify.show(error.message, 'error');
    });
  }

  render() {
    return (
      <div className="bg-dark d-flex w-100 h-100 flex-column align-items-center justify-content-center">
        <div className="text-light text-center">
          <div className="text-secondary">
            <AppIcon icon="users:10x" />
          </div>
          <div className="h2 py-3">Scrum Cards</div>
          <AppButton
            onClick={() => this.googleLoginIn()}
            waitFinishPromise
          >
            <AppIcon type="fab" icon="google" />
            <span className="pl-2">Iniciar sesión con Google</span>
          </AppButton>
        </div>
      </div>
    );
  }
}
