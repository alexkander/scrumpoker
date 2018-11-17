import React, { Component } from 'react';
import PropTypes from 'prop-types';

import AppIcon from './AppIcon';

export default class AppButton extends Component {
  constructor(props) {
    super(props);
    this.state = { waiting: false };
  }

  onClick(e) {
    const { waiting } = this.state;
    const { onClick, waitFinishPromise } = this.props;
    if (!onClick || waiting) return;
    if (waitFinishPromise) {
      this.setState({ waiting: true });
    }
    Promise.resolve()
      .then(() => onClick(e))
      .finally(() => {
        if (waitFinishPromise) {
          this.setState({ waiting: false });
        }
      });
  }

  render() {
    const { waiting } = this.state;
    const { children, type, kind } = { type: 'button', ...this.props };
    const kindCls = kind ? `btn-${kind}` : '';
    const loading = waiting ? (<AppIcon icon="spinner:spin" />) : '';
    return (
      <button
        onClick={e => this.onClick(e)}
        type={type}
        disabled={waiting}
        className={`btn shadow ${kindCls}`}
      >
        <span className="pr-2">{children}</span>
        {loading}
      </button>
    );
  }
}

AppButton.propType = {
  type: PropTypes.string,
  kind: PropTypes.string,
  onClick: PropTypes.func,
  waitFinishPromise: PropTypes.bool,
  children: PropTypes.element.isRequerid,
};
