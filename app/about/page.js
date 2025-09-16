"use client";

import { Breadcrumb, Layout, Menu } from 'antd';
import { HomeOutlined } from '@ant-design/icons';
import Link from 'next/link';

const { Header, Content } = Layout;

// Define the menu items as an array of objects
const menuItems = [
  {
    key: '1',
    label: <Link href="/">Home</Link>,
  },
  {
    key: '2',
    label: <Link href="/about">About</Link>,
  },
  {
    key: '3',
    label: <Link href="/contact">Contact</Link>,
  },
];

const AboutPage = () => {
  return (
    <Layout style={{ height: '100vh' }}>
      <Header>
        <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['2']} items={menuItems} />
      </Header>
      <Content style={{ padding: '0 50px', marginTop: '64px' }}>
        <Breadcrumb style={{ margin: '16px 0' }}>
          <Breadcrumb.Item>
            <Link href="/">
              <HomeOutlined />
              <span>Home</span>
            </Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <span>About</span>
          </Breadcrumb.Item>
        </Breadcrumb>
        <div style={{ background: '#fff', padding: 24, minHeight: 280 }}>
          <h1>About Us</h1>
          <p>This is the About page. We are a team dedicated to...</p>
        </div>
      </Content>
    </Layout>
  );
};

export default AboutPage;