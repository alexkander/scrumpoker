import React, { Component } from 'react';
import * as firebase from 'firebase';
import Notifications from 'react-notify-toast';

import AppContainer from './components/AppContainer';
import AppNav from './navigations/AppNav';

import firebaseConfig from './utils/firebaseConfig';

firebase.initializeApp(firebaseConfig);
firebase.firestore().settings({ timestampsInSnapshots: true });

export default class App extends Component {
  render() {
    return (
      <AppContainer theme="dark:light">
        <AppNav />
        <Notifications />
      </AppContainer>
    );
  }
}
