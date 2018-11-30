import React, { Component } from 'react';
import {
  Form, Modal, Input, Button,
} from 'antd';


class EquipoFormModal extends Component {
  constructor(props) {
    super(props);
    const { visible, title } = props;
    this.state = { visible, title, loading: false };
  }

  componentWillReceiveProps(nextProps) {
    const { visible } = this.state;
    const state = { visible: nextProps.visible, title: nextProps.title };
    if (!visible && nextProps.visible) {
      nextProps.form.resetFields();
      state.loading = false;
    }
    this.setState(state);
  }

  onSubmit(e) {
    e.preventDefault();
    this.setState({ loading: true });
    const { form, onSubmit } = this.props;
    form.validateFields((err, values) => {
      if (!err) {
        this.setState({ loading: true });
        onSubmit(values);
      }
    });
  }

  onCancel() {
    this.setState({ visible: false });
  }

  render() {
    const { form: { getFieldDecorator } } = this.props;
    const { visible, title, loading } = this.state;
    console.log('loading', loading);
    return (
      <Modal
        title={title}
        centered
        visible={visible}
        onOk={e => this.onSubmit(e)}
        onCancel={() => this.onCancel()}
        footer={[
          <Button
            key="back"
            disabled={loading}
            onClick={() => this.onCancel()}
          >
            Cancelar
          </Button>,
          <Button
            key="submit"
            type="primary"
            loading={loading}
            onClick={e => this.onSubmit(e)}
          >
            Aceptar
          </Button>,
        ]}
      >
        <Form>
          <Form.Item
            label="Nombre"
          >
            {getFieldDecorator('nombre', {
              rules: [{ required: true, message: 'Por favor introduzca el nombre del equipo' }],
            })(
              <Input />,
            )}
          </Form.Item>
        </Form>
      </Modal>
    );
  }
}

export default Form.create()(EquipoFormModal);
