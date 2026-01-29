import {Button, Card, Col, Row, Space, Typography} from "antd";
import {Link} from "react-router";
import {ArrowRightOutlined} from "@ant-design/icons";
import { useTranslation } from "../../i18n/hooks";

export default function About() {
    const { t } = useTranslation();
    
    return (
        <Space direction="vertical" size={24} style={{ width: "100%" }}>
            <div style={{ paddingTop: 8 }}>
                <Typography.Title level={2} style={{ marginBottom: 8 }}>
                    {t("about.title")}
                </Typography.Title>
                <Typography.Paragraph type="secondary" style={{ margin: 0 }}>
                    {t("about.description")}
                </Typography.Paragraph>
            </div>

            <Row gutter={[16, 16]}>
                <Col xs={24} md={12}>
                    <Card title={t("about.routingArchitecture")} bordered>
                        <Typography.Paragraph style={{ marginTop: 0 }}>
                            {t("about.routingDescription")}
                        </Typography.Paragraph>
                        <Link to="/about">
                            <Button type="primary" icon={<ArrowRightOutlined />}>
                                {t("about.goToAbout")}
                            </Button>
                        </Link>
                    </Card>
                </Col>

                <Col xs={24} md={12}>
                    <Card title={t("about.contactPage")} bordered>
                        <Typography.Paragraph style={{ marginTop: 0 }}>
                            {t("about.contactDescription")}
                        </Typography.Paragraph>
                        <Link to="/contact">
                            <Button icon={<ArrowRightOutlined />}>{t("about.goToContact")}</Button>
                        </Link>
                    </Card>
                </Col>
            </Row>
        </Space>
    );
}
