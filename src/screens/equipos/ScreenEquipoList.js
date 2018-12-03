import React, { Component } from 'react';
import * as firebase from 'firebase';
import { Layout, Button, message } from 'antd';

import ProfileNavbar from '../../components/navbars/ProfileNavbar';
import EquipoList from '../../components/equipos/EquipoList';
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

  async createTeam(values) {
    const { user } = this.state;
    const data = { ...values, _roles: { [user.uid]: 'owner' } };

    try {
      await firebase.firestore().collection('equipos').add(data);
      message.success('Equipo creado!');
      this.setState({ visibleModal: false });
    } catch (error) {
      message.error(error.message);
    }
  }

  hideModalCreate() {
    this.setState({ visibleModal: false });
  }

  render() {
    const { user, visibleModal } = this.state;
    return (
      <Layout style={styles.layout}>
        <ProfileNavbar user={user} />
        <EquipoList user={user} />
        <Button
          size="large"
          shape="circle"
          icon="plus"
          style={styles.button}
          onClick={() => this.showCreateModal()}
        />
        <EquipoFormModal
          title="Crear equipo"
          visible={visibleModal}
          data={{}}
          onCancel={() => this.hideModalCreate()}
          onSubmit={values => this.createTeam(values)}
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
  button: {
    position: 'absolute',
    bottom: '1rem',
    right: '1rem',
    zIndex: 2,
  },
};
