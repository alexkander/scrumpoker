import React, { Component } from 'react';
import {
  Form, Modal, Input, Button,
} from 'antd';


class EquipoFormModal extends Component {
  constructor(props) {
    super(props);
    const { visible, title, data } = props;
    this.state = {
      visible,
      title,
      data,
      loading: false,
    };
  }

  componentWillReceiveProps(nextProps) {
    const { visible } = this.state;
    const state = {
      data: nextProps.data,
      visible: nextProps.visible,
      title: nextProps.title,
    };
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

  onCancel(e) {
    const { onCancel } = this.props;
    onCancel(e);
  }

  render() {
    const { form: { getFieldDecorator } } = this.props;
    const {
      visible, title, loading, data,
    } = this.state;
    return (
      <Modal
        title={title}
        centered
        visible={visible}
        onOk={e => this.onSubmit(e)}
        onCancel={e => this.onCancel(e)}
        footer={[
          <Button
            key="back"
            disabled={loading}
            onClick={e => this.onCancel(e)}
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
              initialValue: data.nombre,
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
