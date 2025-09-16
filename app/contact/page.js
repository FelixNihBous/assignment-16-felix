"use client"

import { Breadcrumb, Layout, Menu } from 'antd';
import { HomeOutlined } from '@ant-design/icons';
import Link from 'next/link';

const { Header, Content } = Layout;

const ContactPage = () => {
  return (
    <Layout style={{ height: '100vh' }}>
      <Header>
        <Menu theme="dark" mode="horizontal">
          <Menu.Item key="1">
            <Link href="/">Home</Link>
          </Menu.Item>
          <Menu.Item key="2">
            <Link href="/about">About</Link>
          </Menu.Item>
          <Menu.Item key="3">
            <Link href="/contact">Contact</Link>
          </Menu.Item>
        </Menu>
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
            <span>Contact</span>
          </Breadcrumb.Item>
        </Breadcrumb>
        <div style={{ background: '#fff', padding: 24, minHeight: 280 }}>
          <h1>Contact Us</h1>
          <p>You can reach us at...</p>
        </div>
      </Content>
    </Layout>
  );
};

export default ContactPage;