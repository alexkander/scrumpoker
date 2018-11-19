import React, { Component } from 'react';
import PropTypes from 'prop-types';

export default class AppContainer extends Component {
  render() {
    const {
      children, theme, align, style, dir,
    } = {
      theme: '', align: '', style: {}, dir: 'column', ...this.props,
    };
    const [bg, text] = theme.split(':');
    const [alignItems, justifyContent] = align.split(':');
    const bgCls = bg ? `bg-${bg}` : '';
    const textCls = text ? `text-${text}` : '';
    const alignItemsCls = alignItems ? `align-items-${alignItems}` : '';
    const justifyContentCls = justifyContent ? `justify-content-${justifyContent}` : '';
    return (
      <div
        style={{ ...style }}
        className={`d-flex flex-${dir} w-100 h-100 ${alignItemsCls} ${justifyContentCls} ${bgCls} ${textCls}`}
      >
        {children}
      </div>
    );
  }
}

AppContainer.propType = {
  children: PropTypes.element.isRequerid,
  dir: PropTypes.string,
  theme: PropTypes.string,
  align: PropTypes.string,
  style: PropTypes.object,
};
