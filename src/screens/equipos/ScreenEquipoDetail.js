import React, { Component } from 'react';
import { Layout } from 'antd';

import EquipoDetailNavbar from '../../components/equipos/EquipoDetailNavbar';
import EquipoDetail from '../../components/equipos/EquipoDetail';

export default class ScreenEquipoDetail extends Component {
  constructor(props) {
    super(props);
    const { match: { params: { equipoId } } } = props;
    this.state = { equipoId };
  }

  componentWillReceiveProps(nextProps) {
    const { match: { params: { equipoId } } } = nextProps;
    this.setState({ equipoId });
  }

  setEquipo(equipo) {
    const { equipoDetailNavBar } = this.refs;
    equipoDetailNavBar.setEquipo(equipo);
  }

  render() {
    const { equipoId } = this.state;
    return (
      <Layout style={styles.layout}>
        <EquipoDetailNavbar ref="equipoDetailNavBar" />
        <EquipoDetail
          equipoId={equipoId}
          onChange={equipo => this.setEquipo(equipo)}
        />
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
