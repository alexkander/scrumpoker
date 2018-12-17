import React, { Component } from 'react';
import * as firebase from 'firebase';
import { Layout, Button, message } from 'antd';
import { connect } from 'react-redux';

import { colors } from '../utils/styles';
import Fa from '../components/Fa';

@connect class ScreenLanding extends Component {
  constructor() {
    super();
    this.state = { loading: false };
  }

  async googleLoginIn() {
    this.setState({ loading: true });
    try {
      const result = await firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider());
      console.log('result', result);
      message.success('Bienvenido');
    } catch (error) {
      message.error(error.message);
    }
    this.setState({ loading: false });
  }

  render() {
    const { loading } = this.state;
    return (
      <Layout.Content style={styles.content}>
        <Fa icon="fas:users" style={styles.icon} />
        <div style={styles.title}>Scrum Cards</div>
        <Button
          size="large"
          type="default"
          icon="google"
          loading={loading}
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


export default ScreenLanding;