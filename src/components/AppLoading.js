import React,
{ Component } from 'react';
import { Layout } from 'antd';

export default class AppLoading extends Component {
  render() {
    return (
      <Layout.Content style={styles.content}>
        <i className="fas fa-spinner fa-spin fa-3x" />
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
