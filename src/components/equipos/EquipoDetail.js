import React from 'react';
import { connect } from 'react-redux';
import * as firebase from 'firebase';
import {
  Layout, Row, Col, Avatar,
} from 'antd';

import { cls } from '../../utils/styles';
import AppFirebaseComponent from '../AppFirebaseComponent';
import AppLoading from '../AppLoading';

class EquipoDetail extends AppFirebaseComponent {
  constructor(props) {
    super(props);
    this.state = { loaded: false, equipo: {}, miembros: [] };
    this.unsubscritions = {};
  }

  componentDidMount() {
    const { user, equipoId } = this.props;
    this._loadFirebase(user, equipoId);
  }

  componentWillReceiveProps(nextProps) {
    const userNew = nextProps.user;
    const equipoIdNew = nextProps.equipoId;
    const { user, equipoId } = nextProps;
    if (user.uid !== userNew.uid || equipoId !== equipoIdNew) {
      this._loadFirebase(user, equipoId);
    }
  }

  onChange(equipo) {
    const { onChange } = this.props;
    onChange(equipo);
  }

  execUnsubscribe(name) {
    if (this.unsubscritions[name]) {
      this.unsubscritions[name]();
      this.unsubscritions[name] = null;
      delete this.unsubscritions[name];
    }
  }

  addUnsubscribe(name, unsubscribe) {
    this.execUnsubscribe(name);
    this.unsubscritions[name] = unsubscribe;
  }

  unsubscribe() {
    Object.keys(this.unsubscritions)
      .map(unsubscribeName => this.execUnsubscribe(unsubscribeName));
  }

  userSubscribe(uid, role) {
    if (!this.listUsers[uid]) {
      this.addUnsubscribe(`user-${uid}`, firebase.firestore().collection('usuarios').doc(uid)
        .onSnapshot((usuarioDoc) => {
          this.listUsers[uid] = { role, data: usuarioDoc.data() };
          const miembros = Object.keys(this.listUsers)
            .map(memberId => this.listUsers[memberId]);
          this.setState({ miembros });
        }));
    }
  }

  _loadFirebase(user, equipoId) {
    this._unsubscribe();
    this.addUnsubscribe('team', firebase.firestore().collection('equipos').doc(equipoId)
      .onSnapshot((equipoDoc) => {
        const equipo = equipoDoc.data();
        this.onChange(equipo);
        this.setState({ equipo, loaded: true });
        this.listUsers = {};
        Object.keys(equipo._roles)
          .map(uid => this.userSubscribe(uid, equipo._roles[uid]));
      }));
  }

  render() {
    const { loaded, equipo, miembros } = this.state;
    if (!loaded) {
      return (
        <Layout.Content style={styles.content}>
          <AppLoading />
        </Layout.Content>
      );
    }
    return (
      <Layout.Content style={styles.content}>
        <Row style={styles.membersWrapper}>
          { this.constructor.renderMembers(equipo, miembros) }
        </Row>
      </Layout.Content>
    );
  }

  static renderMembers(equipo, miembros) {
    return miembros.map(miembro => (
      <Col
        key={`equipo-miembro-${miembro.data.uid}`}
        xs={12}
        sm={8}
        md={6}
        lg={4}
        xl={3}
        style={styles.memberWrapper}
      >
        <div style={styles.avatarWrapper}>
          <span style={styles.avatarWrapperHelper} />
          <Avatar
            shape="square"
            src={miembro.data.photoURL}
            style={styles.avatar}
          />
        </div>
      </Col>
    ));
  }
}

const styles = {
  content: {
    height: '100%',
    overflow: 'auto',
  },
  membersWrapper: {
    padding: '0.5rem',
  },
  avatar: {
    position: 'absolute',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
  },
  memberWrapper: {
    padding: '0.5rem',
    position: 'relative',
  },
  avatarWrapper: {
    ...cls.shadow,
    overflow: 'hidden',
    position: 'relative',
  },
  avatarWrapperHelper: {
    display: 'block',
    width: '100%',
    height: '0',
    paddingBottom: '100%',
  },
};

export default connect(store => ({ ...store }))(EquipoDetail);
