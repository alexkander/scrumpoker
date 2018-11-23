import React, { Component } from 'react';

export default class Fa extends Component {
  constructor(props) {
    super(props);
    const { icon, style } = props;
    this.state = { icon, style: { ...style } };
  }

  componentWillReceiveProps(nextProps) {
    const { icon, style } = nextProps;
    this.setState({ icon, style: { ...style } });
  }

  render() {
    const { icon, style } = this.state;
    const [faType, ...faClasses] = icon.split(':');
    const cls = [faType, ...faClasses.map(c => `fa-${c}`)].join(' ');
    console.log(cls);
    return (<i className={cls} style={style} />);
  }
}
