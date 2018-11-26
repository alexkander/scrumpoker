import React, { Component } from 'react';
import {
  Form, Modal, Input, Button,
} from 'antd';

class EquipoFormModal extends Component {
  constructor(props) {
    super(props);
    const { visible, title } = props;
    this.state = { visible, title };
  }

  componentWillReceiveProps(nextProps) {
    const { visible, title } = nextProps;
    this.setState({ visible, title });
  }

  setVisible(visible) {
    this.setState({ visible });
  }

  render() {
    const { onSubmit, form: { getFieldDecorator } } = this.props;
    const { visible, title } = this.state;
    return (
      <Modal
        title={title}
        centered
        visible={visible}
        onSubmit={() => onSubmit(this)}
        onCancel={() => this.setVisible(false)}
      >
        <Form>
          <Form.Item
            label="Note"
            labelCol={{ span: 5 }}
            wrapperCol={{ span: 12 }}
          >
            {getFieldDecorator('note', {
              rules: [{ required: true, message: 'Please input your note!' }],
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
