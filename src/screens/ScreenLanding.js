import React, { Component } from 'react';
import * as firebase from 'firebase';
import { Layout, Button, message } from 'antd';

import { colors } from '../utils/styles';
import Fa from '../components/Fa';

export default class ScreenLanding extends Component {
  constructor() {
    super();
    this.state = { isLogging: false };
  }

  async googleLoginIn() {
    this.setState({ isLogging: true });
    try {
      const result = await firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider());
      console.log('result', result);
      message.success('Bienvenido');
    } catch (error) {
      message.error(error.message);
    }
    this.setState({ isLogging: false });
  }

  render() {
    const { isLogging } = this.state;
    return (
      <Layout.Content style={styles.content}>
        <Fa icon="fas:users" style={styles.icon} />
        <div style={styles.title}>Scrum Cards</div>
        <Button
          size="large"
          type="default"
          icon="google"
          loading={isLogging}
          onClick={() => this.googleLoginIn()}
        >
          Iniciar sesión con Google
        </Button>
      </Layout.Content>
    );
  }
}

const styles = {
  content: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    color: colors.secondary,
    fontSize: '10rem',
  },
  title: {
    fontSize: '2rem',
    paddingTop: '1.5rem',
    paddingBottom: '1.5rem',
  },
};
