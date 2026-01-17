import { Card, Space, Typography } from "antd";

export function meta() {
  return [
    { title: "Company | MVP App" },
    { name: "description", content: "Company information" },
  ];
}

export default function AboutCompany() {
  return (
    <Space direction="vertical" size={16} style={{ width: "100%" }}>
      <Typography.Title level={2} style={{ marginBottom: 0 }}>
        Company
      </Typography.Title>
      <Typography.Paragraph type="secondary" style={{ marginTop: 0 }}>
        Route: <code>/about/company</code>
      </Typography.Paragraph>
      <Card>
        <Typography.Paragraph style={{ margin: 0 }}>
          Put your company page content here.
        </Typography.Paragraph>
      </Card>
    </Space>
  );
}





