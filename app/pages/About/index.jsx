import {Button, Card, Col, Row, Space, Typography} from "antd";
import {Link} from "react-router";
import {ArrowRightOutlined} from "@ant-design/icons";

export default function About() {
    return (
        <Space direction="vertical" size={24} style={{ width: "100%" }}>
            <div style={{ paddingTop: 8 }}>
                <Typography.Title level={2} style={{ marginBottom: 8 }}>
                    About
                </Typography.Title>
                <Typography.Paragraph type="secondary" style={{ margin: 0 }}>
                    This project is now wired with Ant Design (dark theme) and a shared header
                    layout. Next we can start building your real screens and adaptive parts.
                </Typography.Paragraph>
            </div>

            <Row gutter={[16, 16]}>
                <Col xs={24} md={12}>
                    <Card title="Routing architecture" bordered>
                        <Typography.Paragraph style={{ marginTop: 0 }}>
                            You’re using React Router v7 route config in <code>app/routes.js</code>.
                            We kept that structure and added <code>/about</code> and{" "}
                            <code>/contact</code>.
                        </Typography.Paragraph>
                        <Link to="/about">
                            <Button type="primary" icon={<ArrowRightOutlined />}>
                                Go to About
                            </Button>
                        </Link>
                    </Card>
                </Col>

                <Col xs={24} md={12}>
                    <Card title="Contact page" bordered>
                        <Typography.Paragraph style={{ marginTop: 0 }}>
                            A simple responsive contact form using AntD <code>Form</code>,{" "}
                            <code>Input</code>, and <code>Button</code>.
                        </Typography.Paragraph>
                        <Link to="/contact">
                            <Button icon={<ArrowRightOutlined />}>Go to Contact</Button>
                        </Link>
                    </Card>
                </Col>
            </Row>
        </Space>
    );
}
