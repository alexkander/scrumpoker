import React, { Component } from 'react';

export default class AppButton extends Component {
  constructor(props) {
    super(props);
    const { hideContentWhenWaiting } = props;
    this.state = {
      waiting: false,
      hideContentWhenWaiting,
    };
  }

  componentWillReceiveProps(nextProps) {
    const { hideContentWhenWaiting } = nextProps;
    this.setState({ hideContentWhenWaiting });
  }

  onClick(e) {
    const { waiting } = this.state;
    const { onClick, waitFinishPromise } = { waitFinishPromise: true, ...this.props };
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
    const { waiting, hideContentWhenWaiting } = this.state;
    const {
      children, type, theme, shadow, className,
    } = {
      theme: '', type: 'button', shadow: true, className: '', ...this.props,
    };
    const [bg, text] = theme.split(':');
    const bgCls = bg ? `btn-${bg}` : '';
    const textCls = text ? `text-${text}` : '';
    const shadowCls = shadow ? 'shadow' : '';
    const loading = waiting ? (
      <span className="pl-2">
        <i className="fas fa-spinner fa-spin" />
      </span>
    ) : '';
    const content = hideContentWhenWaiting && waiting ? null : children;
    return (
      <button
        onClick={e => this.onClick(e)}
        type={type}
        disabled={waiting}
        className={`btn ${bgCls} ${textCls} ${shadowCls} ${className}`}
      >
        {content}
        {loading}
      </button>
    );
  }
}
