import React,
{ Component } from 'react';
import { Layout, Spin } from 'antd';

export default class AppLoading extends Component {
  render() {
    return (
      <Layout.Content style={styles.content}>
        <Spin size="large" />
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
