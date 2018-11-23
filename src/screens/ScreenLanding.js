import React, { Component } from 'react';
import * as firebase from 'firebase';
import { Layout, Button, message } from 'antd';

export default class ScreenLanding extends Component {
  constructor() {
    super();
    this.state = { loading: false };
  }

  async googleLoginIn() {
    this.setState({ loading: true });
    try {
      await firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider());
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
        <i className="fas fa-users fa-10x text-secondary" />
        <div className="h2 py-3">Scrum Cards</div>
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
};
