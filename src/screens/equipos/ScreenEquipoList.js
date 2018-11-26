import React, { Component } from 'react';
import { Layout } from 'antd';

import ProfileNavbar from '../../components/navbars/ProfileNavbar';
import EquipoList from '../../components/equipos/EquipoList';
import EquipoAddButton from '../../components/equipos/EquipoAddButton';
import EquipoFormModal from '../../components/equipos/EquipoFormModal';

export default class ScreenEquipoList extends Component {
  constructor(props) {
    super(props);
    const { user } = props;
    this.state = { user, visibleModal: false };
  }

  componentWillReceiveProps(nextProps) {
    const { user } = nextProps;
    this.setState({ user });
  }

  showCreateModal() {
    this.setState({ visibleModal: true });
  }

  createTeam() {

  }

  render() {
    const { user, visibleModal } = this.state;
    return (
      <Layout style={styles.layout}>
        <ProfileNavbar user={user} />
        <EquipoList user={user} />
        <EquipoAddButton onClick={() => this.showCreateModal()} />
        <EquipoFormModal
          title="Crear equipo"
          visible={visibleModal}
          onSubmit={modal => this.createTeam(modal)}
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
