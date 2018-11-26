import React, { Component } from 'react';
import * as firebase from 'firebase';
import {
  Layout, Avatar, Button, message,
} from 'antd';

import { colors, cls } from '../../utils/styles';

export default class ProfileNavbar extends Component {
  constructor(props) {
    super(props);
    const { user } = props;
    this.state = { user, loading: false };
  }

  componentWillReceiveProps(nextProps) {
    const { user } = nextProps;
    this.setState({ user });
  }

  async logout() {
    this.setState({ loading: true });
    try {
      await firebase.auth().signOut();
      message.success('Adiós!');
    } catch (error) {
      message.error(error.message);
    }
    this.setState({ loading: false });
  }

  render() {
    const { user, loading } = this.state;
    return (
      <Layout.Header style={styles.header}>
        <div>
          <Avatar size="large" shape="square" src={user.photoURL} />
        </div>
        <div style={styles.title}>
          <div style={styles.titleNombre}>{`${user.displayName}`}</div>
          <div style={styles.titleEmail}>{`${user.email}`}</div>
        </div>
        <div>
          <Button
            ghost
            shape="circle"
            icon="poweroff"
            loading={loading}
            onClick={e => this.logout()}
          />
        </div>
      </Layout.Header>
    );
  }
}

const styles = {
  header: {
    ...cls.shadow,
    backgroundColor: colors.secondary,
    paddingLeft: '1rem',
    paddingRight: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...cls.truncate,
    fontSize: '1rem',
    lineHeight: 1.5,
    flexGrow: 1,
    paddingLeft: '1rem',
  },
  titleNombre: {
    ...cls.truncate,
    fontWeight: 'bold',
  },
  titleEmail: {
    ...cls.truncate,
    ...cls.small,
  },
};
