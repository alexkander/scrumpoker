import React, { Component } from 'react';

export default class AppContainer extends Component {
  render() {
    const {
      children, theme, align, style, dir, position, className,
    } = {
      theme: '', align: '', style: {}, dir: 'column', position: 'relative', ...this.props,
    };
    const [bg, text] = theme.split(':');
    const bgCls = bg ? `bg-${bg}` : '';
    const textCls = text ? `text-${text}` : '';
    const [alignItems, justifyContent] = align.split(':');
    const dirCls = dir ? `flex-${dir}` : '';
    const positionCls = position ? `position-${position}` : '';
    const alignItemsCls = alignItems ? `align-items-${alignItems}` : '';
    const justifyContentCls = justifyContent ? `justify-content-${justifyContent}` : '';
    return (
      <div
        style={{ ...style }}
        className={`d-flex w-100 h-100 ${positionCls} ${dirCls} ${alignItemsCls} ${justifyContentCls} ${bgCls} ${textCls} ${className}`}
      >
        {children}
      </div>
    );
  }
}
