"use client";

import { Breadcrumb, Typography } from "antd";
const { Title } = Typography;

export default function ProfilePage() {
  return (
    <>
      <Breadcrumb
        items={[
          { title: "Home", href: "/" },
          { title: "Profile" },
        ]}
      />
      <Title level={2}>Profile Page</Title>
    </>
  );
}
