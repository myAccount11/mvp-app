import { Card, Space, Typography } from "antd";

export function meta() {
  return [
    { title: "Staff | MVP App" },
    { name: "description", content: "Staff information" },
  ];
}

export default function AboutStaff() {
  return (
    <Space direction="vertical" size={16} style={{ width: "100%" }}>
      <Typography.Title level={2} style={{ marginBottom: 0 }}>
        Staff
      </Typography.Title>
      <Typography.Paragraph type="secondary" style={{ marginTop: 0 }}>
        Route: <code>/about/staff</code>
      </Typography.Paragraph>
      <Card>
        <Typography.Paragraph style={{ margin: 0 }}>
          Put your staff page content here.
        </Typography.Paragraph>
      </Card>
    </Space>
  );
}





