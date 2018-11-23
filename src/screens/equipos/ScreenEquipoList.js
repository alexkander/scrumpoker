import React, { Component } from 'react';
import { Layout } from 'antd';

import ProfileNavbar from '../../components/navbars/ProfileNavbar';
import EquipoList from '../../components/equipos/EquipoList';

export default class ScreenEquipoList extends Component {
  constructor(props) {
    super(props);
    const { user } = props;
    this.state = { user };
  }

  componentWillReceiveProps(nextProps) {
    const { user } = nextProps;
    this.setState({ user });
  }

  render() {
    const { user } = this.state;
    return (
      <Layout style={styles.layout}>
        <ProfileNavbar user={user} />
        <EquipoList user={user} />
      </Layout>
    );
  }
}

const styles = {
  layout: {
    height: '100%',
    background: 'transparent',
  },
};
