import React, { Component } from 'react';
import * as firebase from 'firebase';
import { notify } from 'react-notify-toast';
import ReactCSSTransitionGroup from 'react-addons-css-transition-group';

import AppLoading from '../components/AppLoading';
import AppContainer from '../components/AppContainer';
import LandingScreen from '../screens/LandingScreen';
import AuthedNav from './AuthedNav';

export default class AppNav extends Component {
  constructor() {
    super();
    this.state = {
      isLogged: false,
      loaded: false,
      user: null,
    };
  }

  async componentDidMount() {
    await firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        firebase.firestore().collection('usuarios').doc(user.uid)
          .set({
            uid: user.uid,
            email: user.email,
            photoURL: user.photoURL,
            displayName: user.displayName,
          }, { merge: true })
          .catch((error) => {
            console.error(error);
            notify.show(error.message, 'error');
            return this.logout();
          });
      }

      this.setState({
        user,
        isLogged: !!user,
        loaded: true,
      });
    });
  }

  logout() {
    return firebase.auth().signOut().then(() => {
      notify.show('Has cerrado sesión correctamente', 'success');
    }).catch((error) => {
      notify.show(error.message, 'error');
    });
  }

  render() {
    const { isLogged, loaded, user } = this.state;
    const items = [];

    if (!loaded) {
      items.push(
        <AppLoading key="AppLoading" />,
      );
    } else if (!isLogged) {
      items.push(
        <LandingScreen key="LandingScreen" />,
      );
    } else {
      items.push(
        <AuthedNav key="AuthedNav" user={user} />,
      );
    }
    return (
      <AppContainer align="center:center" style={{ overflow: 'hidden', position: 'relative' }}>
        <ReactCSSTransitionGroup
          transitionName="fade"
          transitionEnterTimeout={100}
          transitionLeaveTimeout={100}
          className="w-100 h-100"
        >
          {items}
        </ReactCSSTransitionGroup>
      </AppContainer>
    );
  }
}
