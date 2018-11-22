import { Component } from 'react';

export default class AppFirebaseComponent extends Component {
  componentWillUnmount() {
    this._unsubscribe();
  }

  _unsubscribe() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }
}
