import React, { Component } from 'react';
import { Layout } from 'antd';

import EquipoDetailNavbar from '../../components/equipos/EquipoDetailNavbar';
import EquipoDetail from '../../components/equipos/EquipoDetail';

export default class ScreenEquipoDetail extends Component {
  constructor(props) {
    super(props);
    const { user, match: { params: { equipoId } } } = props;
    this.state = { user, equipoId };
  }

  componentWillReceiveProps(nextProps) {
    const { user, match: { params: { equipoId } } } = nextProps;
    this.setState({ user, equipoId });
  }

  setEquipo(equipo) {
    const { equipoDetailNavBar } = this.refs;
    equipoDetailNavBar.setEquipo(equipo);
  }

  render() {
    const { user, equipoId } = this.state;
    return (
      <Layout style={styles.layout}>
        <EquipoDetailNavbar ref="equipoDetailNavBar" />
        <EquipoDetail user={user} equipoId={equipoId} onChange={equipo => this.setEquipo(equipo)} />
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
