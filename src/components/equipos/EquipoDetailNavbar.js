import React, { Component } from 'react';
import { createBrowserHistory } from 'history';
import { Layout, Button } from 'antd';
import { colors, cls } from '../../utils/styles';

const history = createBrowserHistory();

export default class EquipoDetailNavbar extends Component {
  constructor(props) {
    super(props);
    this.state = { equipo: null };
  }

  onGoBack() {
    history.goBack();
  }

  setEquipo(equipo) {
    this.setState({ equipo });
  }

  render() {
    const { equipo } = this.state;
    return (
      <Layout.Header style={styles.header}>
        <div>
          <Button
            ghost
            shape="circle"
            icon="left"
            onClick={() => this.onGoBack()}
          />
        </div>
        <div style={styles.title}>
          {`${equipo && equipo.nombre}`}
        </div>
        <div>
          <Button
            ghost
            shape="circle"
            icon="edit"
            onClick={e => this.logout()}
          />
        </div>
      </Layout.Header>
    );
  }
}

const styles = {
  header: {
    ...cls.shadow,
    backgroundColor: colors.secondary,
    paddingLeft: '1rem',
    paddingRight: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...cls.truncate,
    fontSize: '1rem',
    lineHeight: 1,
    flexGrow: 1,
    paddingLeft: '1rem',
    paddingRight: '1rem',
  },
};
