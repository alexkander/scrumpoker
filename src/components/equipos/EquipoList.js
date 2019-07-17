import React from 'react';
import * as firebase from 'firebase';
import ReactCSSTransitionGroup from 'react-addons-css-transition-group';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import {
  Layout, List, Avatar, Tag, Modal, Button, Menu, Dropdown, Icon, message,
} from 'antd';

import AppFirebaseComponent from '../AppFirebaseComponent';
import AppLoading from '../AppLoading';
import { colors, cls } from '../../utils/styles';
import EquipoFormModal from './EquipoFormModal';

import './EquipoList.scss';

class EquipoList extends AppFirebaseComponent {
  constructor(props) {
    super(props);
    this.listadoData = {};
    this.listadoIds = [];
    this.state = {
      listado: [], loaded: false, eliminar: false, editar: false,
    };
    this.count = 0;
  }

  componentDidMount() {
    const { user } = this.props;
    const { listado } = this.state;
    this._loadFirebase(user, listado);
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

  onItemAction({ key, domEvent }, item) {
    domEvent.stopPropagation();
    if (key === '1') {
      this.setState({ editar: item });
    } else if (key === '2') {
      this.setState({ eliminar: item });
    }
  }

  async eliminarItem(item) {
    this.setState({ eliminar: false });
    const hide = message.loading('Eliminando...', 0);
    try {
      await firebase.firestore().collection('equipos').doc(item.id).delete();
      hide();
      message.warning('Equipo eliminado!');
    } catch (error) {
      hide();
      message.error(error.message);
    }
  }

  async actualizarItem(values, item) {
    try {
      await firebase.firestore().collection('equipos').doc(item.id)
        .set({ ...values }, { merge: true });
      message.warning('Equipo actualizado!');
      this.setState({ editar: false });
    } catch (error) {
      message.error(error.message);
    }
  }

  hideModalEliminar() {
    this.setState({ eliminar: false });
  }

  hideModalEditar() {
    this.setState({ editar: false });
  }

  renderItemActions(user, item) {
    const role = item.data._roles[user.uid];
    if (role !== 'owner') {
      return [];
    }
    return [
      <div>
        <Dropdown
          overlay={this.renderMenu(item)}
          trigger={['click']}
        >
          <span style={styles.item}><Icon type="ellipsis" style={{ fontSize: 24 }} /></span>
        </Dropdown>
      </div>,
    ];
  }

  renderMenu(item) {
    return (
      <Menu onClick={e => this.onItemAction(e, item)}>
        <Menu.Item key="1">Editar</Menu.Item>
        <Menu.Item key="2">Eliminar</Menu.Item>
      </Menu>
    );
  }

  renderModalEliminar(item) {
    return (
      <Modal
        visible={!!item}
        onOk={() => this.eliminarItem(item)}
        onCancel={() => this.hideModalEliminar()}
        footer={[
          <Button key="back" onClick={() => this.hideModalEliminar()}>
            Cancelar
          </Button>,
          <Button key="submit" type="primary" onClick={() => this.eliminarItem(item)}>
            Eliminar
          </Button>,
        ]}
      >
        <div>¿Está seguro de que desea eliminar este equipo?</div>
      </Modal>
    );
  }

  renderModalEditar(item) {
    return (
      <EquipoFormModal
        title="Editar equipo"
        visible={!!item}
        data={{ ...item.data }}
        onCancel={() => this.hideModalEditar()}
        onSubmit={values => this.actualizarItem(values, item)}
      />
    );
  }

  renderItem(user, item) {
    return (
      <Link
        to={`equipo/${item.id}`}
        key={`equipo-${item.id}`}
      >
        <List.Item actions={this.renderItemActions(user, item)}>
          <List.Item.Meta
            avatar={<Avatar size="large" icon="team" />}
            title={(
              <div style={styles.itemTitle}>
                {`${item.data.nombre}`}
              </div>
            )}
            description={(
              <div style={styles.item}>
                <div style={styles.itemDescription}>
                  {`${this.constructor.integrantesTexto(item)}`}
                </div>
                <div>{this.constructor.renderUserRole(user, item)}</div>
              </div>
            )}
          />
        </List.Item>
      </Link>
    );
  }

  renderList() {
    const { user } = this.props;
    const { listado, eliminar, editar } = this.state;
    return (
      <Layout.Content
        key="List"
        style={styles.listContainer}
        className="EquipoList"
      >
        <div style={styles.listHeader}>Equipo</div>
        {this.renderModalEliminar(eliminar)}
        {this.renderModalEditar(editar)}
        <List
          itemLayout="horizontal"
          bordered
          dataSource={listado}
          renderItem={item => this.renderItem(user, item)}
          style={styles.list}
        />
      </Layout.Content>
    );
  }

  render() {
    const { isLogged } = this.props;
    const items = [];

    if (!isLogged) {
      items.push(<AppLoading key="AppLoading" />);
    } else {
      items.push(this.renderList());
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

  static renderUserRole(user, equipo) {
    const role = equipo.data._roles[user.uid];
    return (
      <Tag color={this.getRoleColor(role)} style={styles.role}>
        { role }
      </Tag>
    );
  }

  static integrantesTexto(equipo) {
    const cant = Object.keys(equipo.data._roles).length;
    if (cant === 1) {
      return '1 integrante';
    }
    return `${cant} integrantes`;
  }

  static getRoleColor(role) {
    return {
      integrante: colors.primary,
      owner: colors.success,
    }[role];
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
  itemTitle: {
    ...cls.truncate,
    color: colors.light,
    backgroundColor: colors.dark,
  },
  itemDescription: {
    ...cls.truncate,
    fontSize: '80%',
    lineHeight: 1.2,
  },
  listContainer: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  listHeader: {
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 24,
    paddingRight: 24,
    borderBottom: '1px solid white',
  },
  list: {
    color: colors.light,
    border: 'none',
    borderRadius: 0,
    height: '100%',
    flexGrow: 1,
    overflow: 'auto',
  },
  role: {
    margin: 0,
    height: 'auto',
    lineHeight: 1.2,
  },
};

export default connect(store => ({ ...store }))(EquipoList);
