import { useDispatch, useSelector } from "react-redux";
import { RootState } from "./store/store";
import { addProduct, deleteProduct } from "./store/productSlice";
import { Form, Input, Button, Upload, Card, Space } from "antd";
import { PlusOutlined } from "@ant-design/icons";

export default function ProductManager() {
  const dispatch = useDispatch();
  const products = useSelector((state: RootState) => state.product.products);
  const [form] = Form.useForm();

  const handleAdd = (values: any) => {
    const newProduct = {
      id: Date.now(),
      name: values.name,
      price: Number(values.price),
      description: values.description || "",
      images: (values.images || []).map((f: any) =>
        URL.createObjectURL(f.originFileObj)
      ),
    };
    dispatch(addProduct(newProduct));
    form.resetFields();
  };

  const handleDelete = (id: number) => {
    dispatch(deleteProduct(id));
  };

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h2>Quản lý sản phẩm (Redux)</h2>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleAdd}
        style={{ background: "#fff", padding: 20, borderRadius: 8 }}
      >
        <Form.Item
          label="Tên sản phẩm"
          name="name"
          rules={[{ required: true, message: "Vui lòng nhập tên sản phẩm" }]}
        >
          <Input placeholder="Nhập tên sản phẩm" />
        </Form.Item>

        <Form.Item
          label="Giá"
          name="price"
          rules={[{ required: true, message: "Vui lòng nhập giá sản phẩm" }]}
        >
          <Input type="number" placeholder="Nhập giá sản phẩm" />
        </Form.Item>

        <Form.Item label="Mô tả" name="description">
          <Input.TextArea placeholder="Nhập mô tả sản phẩm" />
        </Form.Item>

        <Form.Item
          label="Ảnh sản phẩm"
          name="images"
          rules={[{ required: true, message: "Vui lòng tải ảnh" }]}
        >
          <Upload listType="picture-card" multiple beforeUpload={() => false}>
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>Upload</div>
            </div>
          </Upload>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Thêm sản phẩm
          </Button>
        </Form.Item>
      </Form>

      {/*sản phẩm */}
      <div style={{ marginTop: 20 }}>
        <Space wrap>
          {products.map((p) => (
            <Card
              key={p.id}
              style={{ width: 250 }}
              cover={
                <img
                  alt={p.name}
                  src={p.images[0]}
                  style={{ height: 200, objectFit: "cover" }}
                />
              }
              actions={[
                <Button
                  danger
                  type="link"
                  onClick={() => handleDelete(p.id)}
                  key="delete"
                >
                  Xóa
                </Button>,
              ]}
            >
              <Card.Meta
                title={`${p.name} - ${p.price} đ`}
                description={p.description}
              />
            </Card>
          ))}
        </Space>
      </div>
    </div>
  );
}
