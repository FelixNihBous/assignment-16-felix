"use client"

import { Layout, Menu } from 'antd';
import Link from 'next/link';

const { Header, Content } = Layout;

const HomePage = () => {
  return (
    <Layout style={{ height: '100vh' }}>
      <Header>
        <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['1']}>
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
        <div style={{ background: '#fff', padding: 24, minHeight: 380 }}>
          <h1>Welcome to the Homepage!</h1>
          <p>This is the main page of our website. Use the navigation bar above to explore.</p>
        </div>
      </Content>
    </Layout>
  );
};

export default HomePage;