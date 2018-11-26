import React from 'react';
import * as firebase from 'firebase';
import ReactCSSTransitionGroup from 'react-addons-css-transition-group';
import SwipeToDelete from 'react-swipe-to-delete-component';
import { Link } from 'react-router-dom';
import { Layout, List, Avatar } from 'antd';

import AppFirebaseComponent from '../AppFirebaseComponent';
import AppLoading from '../AppLoading';
import { colors, cls } from '../../utils/styles';

import 'react-swipe-to-delete-component/dist/swipe-to-delete.css';

export default class EquipoList extends AppFirebaseComponent {
  constructor(props) {
    super(props);
    const { user } = props;
    this.listadoData = {};
    this.listadoIds = [];
    this.state = { user, listado: [], loaded: false };
    this.count = 0;
  }

  componentDidMount() {
    const { user } = this.props;
    const { listado } = this.state;
    this._loadFirebase(user, listado);
  }

  componentWillReceiveProps(nextProps) {
    const userNew = nextProps.user;
    const { user } = this.props;
    const { listado } = this.state;
    if (user.uid !== userNew.uid) {
      this._loadFirebase(user, listado);
    }
  }

  openModalAddEquipo() {
    console.log(1111111);
  }

  _loadFirebase(user, oldListado) {
    let listado = oldListado;
    this._unsubscribe();
    this.unsubscribe = firebase.firestore().collection('equipos')
      .where(`_roles.${user.uid}`, '>', '')
      .onSnapshot((snap) => {
        listado = [...listado];
        snap.docChanges()
          .forEach((change) => {
            const doc = this.listadoData[change.doc.id] || {
              id: change.doc.id,
              data: {},
            };
            this.listadoData[change.doc.id] = doc;
            if (change.type === 'added') {
              listado.push(doc);
              this.listadoIds.push(doc.id);
              doc.data = { ...doc.data, ...change.doc.data() };
            }
            if (change.type === 'modified') {
              doc.data = { ...doc.data, ...change.doc.data() };
            }
            if (change.type === 'removed') {
              const pos = this.listadoIds.indexOf(change.doc.id);
              if (pos !== -1) {
                listado.splice(pos, 1);
                this.listadoIds.splice(pos, 1);
                this.listadoData[change.doc.id] = null;
                delete this.listadoData[change.doc.id];
              }
            }
          });
        this.setState({ user, listado, loaded: true });
      });
  }

  render() {
    const { user, listado, loaded } = this.state;
    const items = [];

    if (!loaded) {
      items.push(<AppLoading key="AppLoading" />);
    } else {
      items.push(
        <List
          key="List"
          itemLayout="vertical"
          header={<div>Equipos</div>}
          bordered
          dataSource={listado}
          renderItem={item => this.constructor.renderItem(item, user)}
          style={styles.list}
        />,
      );
    }
    return (
      <Layout.Content style={styles.content}>
        <ReactCSSTransitionGroup
          transitionName="fade"
          transitionEnterTimeout={100}
          transitionLeaveTimeout={100}
          style={styles.transitions}
        >
          {items}
        </ReactCSSTransitionGroup>
      </Layout.Content>
    );
  }

  static renderItem(item, user) {
    return (
      <SwipeToDelete key={`equipo-${item.id}`}>
        <Link to={`equipo/${item.id}`}>
          <List.Item style={styles.item}>
            <List.Item.Meta
              style={styles.itemMeta}
              description={(
                <div style={styles.itemInner}>
                  <div><Avatar size="large" icon="team" /></div>
                  <div style={styles.itemContent}>
                    <div style={styles.itemNombre}>{`${item.data.nombre}`}</div>
                    <div style={styles.itemIntegrantes}>{`${this.integrantesTexto(item)}`}</div>
                  </div>
                  <div>{this.renderUserRole(user, item)}</div>
                </div>
              )}
            />
          </List.Item>
        </Link>
      </SwipeToDelete>
    );
  }

  static renderUserRole(user, equipo) {
    const role = equipo.data._roles[user.uid];
    return (
      <div style={styles.roleWrapper}>
        <div style={this.getRoleStyles(role)}>
          { role }
        </div>
      </div>
    );
  }

  static integrantesTexto(equipo) {
    const cant = Object.keys(equipo.data._roles).length;
    if (cant === 1) {
      return '1 integrante';
    }
    return `${cant} integrantes`;
  }

  static getRoleStyles(role) {
    return {
      ...styles.role,
      ...styles.roles[role],
    };
  }
}

const styles = {
  content: {
    height: '100%',
  },
  transitions: {
    height: '100%',
    display: 'block',
  },
  item: {
    color: colors.light,
    backgroundColor: colors.dark,
  },
  itemMeta: {
    margin: 0,
  },
  itemInner: {
    display: 'flex',
    alignItems: 'center',
  },
  itemContent: {
    ...cls.truncate,
    color: colors.light,
    flexGrow: 1,
    paddingLeft: '1rem',
    paddingRight: '1rem',
  },
  itemNombre: {
    ...cls.truncate,
  },
  itemIntegrantes: {
    ...cls.truncate,
  },
  list: {
    color: colors.light,
    border: 'none',
    borderRadius: 'none',
  },
  roleWrapper: {
    alignItems: 'center',
    display: 'flex',
    height: '100%',
  },
  role: {
    ...cls.shadow,
    ...cls.rounded,
    ...cls.small,
    color: colors.light,
    paddingLeft: '0.5rem',
    paddingRight: '0.5rem',
  },
  roles: {
    integrante: {
      backgroundColor: colors.primary,
    },
    owner: {
      backgroundColor: colors.success,
    },
  },
};
