import React, { Component } from 'react';
import * as firebase from 'firebase';
import { HashRouter, Route } from 'react-router-dom';
import ReactCSSTransitionGroup from 'react-addons-css-transition-group';
import { Layout, message } from 'antd';

import AppLoading from './components/AppLoading';

import ScreenLanding from './screens/ScreenLanding';
import ScreenEquipoList from './screens/equipos/ScreenEquipoList';
import ScreenEquipoDetail from './screens/equipos/ScreenEquipoDetail';

import firebaseConfig from './utils/firebaseConfig';

import { colors } from './utils/styles';

firebase.initializeApp(firebaseConfig);
firebase.firestore().settings({ timestampsInSnapshots: true });

export default class App extends Component {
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
      console.log('user', user);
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
            message.error(error.message);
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
      message.success('Has cerrado sesión correctamente');
    }).catch((error) => {
      message.error(error.message);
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
        <ScreenLanding key="ScreenLanding" />,
      );
    } else {
      items.push(
        <HashRouter key="HashRouter" forceRefresh={false}>
          <div style={styles.hasRouterInner}>
            <Route exact path="/" render={() => <ScreenEquipoList user={user} />} />
            <Route path="/equipo/:equipoId" render={props => <ScreenEquipoDetail user={user} {...props} />} />
          </div>
        </HashRouter>,
      );
    }
    return (
      <Layout style={styles.layout}>
        <ReactCSSTransitionGroup
          transitionName="fade"
          transitionEnterTimeout={100}
          transitionLeaveTimeout={100}
          style={styles.transitions}
        >
          {items}
        </ReactCSSTransitionGroup>
      </Layout>
    );
  }
}

const styles = {
  layout: {
    color: colors.light,
    backgroundColor: colors.dark,
    height: '100%',
    overflow: 'hidden',
    position: 'relative',
  },
  transitions: {
    height: '100%',
    display: 'block',
  },
  hasRouterInner: {
    height: '100%',
  },
};
