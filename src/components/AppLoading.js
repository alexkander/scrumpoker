import React,
{ Component } from 'react';
import { Layout } from 'antd';
import Fa from './Fa';

export default class AppLoading extends Component {
  render() {
    return (
      <Layout.Content style={styles.content}>
        <Fa icon="fas:spinner:spin" style={styles.icon} />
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
    fontSize: '3rem',
  },
};
