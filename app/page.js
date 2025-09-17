"use client";

import { Breadcrumb, Typography } from "antd";
const { Title } = Typography;

export default function HomePage() {
  return (
    <>
      <Breadcrumb items={[{ title: "Home" }]} />
      <Title level={2}>Welcome to Home Page</Title>
    </>
  );
}
