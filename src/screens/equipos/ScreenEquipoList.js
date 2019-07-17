import React, { Component } from 'react';
import * as firebase from 'firebase';
import { connect } from 'react-redux';
import { Layout, Button, message } from 'antd';

import ProfileNavbar from '../../components/navbars/ProfileNavbar';
import EquipoList from '../../components/equipos/EquipoList';
import EquipoFormModal from '../../components/equipos/EquipoFormModal';

class ScreenEquipoList extends Component {
  constructor(props) {
    super(props);
    this.state = { modalCreateTeamVisible: false };
  }

  async createTeam(values) {
    const { user } = this.props;
    const data = { ...values, _roles: { [user.uid]: 'owner' } };

    try {
      await firebase.firestore().collection('equipos').add(data);
      message.success('Equipo creado!');
      this.setState({ modalCreateTeamVisible: false });
    } catch (error) {
      message.error(error.message);
    }
  }

  render() {
    const { modalCreateTeamVisible } = this.state;
    return (
      <Layout style={styles.layout}>
        <ProfileNavbar />
        <EquipoList />
        <Button
          size="large"
          shape="circle"
          icon="plus"
          style={styles.button}
          onClick={() => this.setState({ modalCreateTeamVisible: true })}
        />
        <EquipoFormModal
          title="Crear equipo"
          visible={modalCreateTeamVisible}
          data={{}}
          onCancel={() => this.setState({ modalCreateTeamVisible: false })}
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

export default connect(store => ({ ...store }))(ScreenEquipoList);
