import { Link, useLocation } from '@tanstack/react-router'
import { Route as indexRoute } from './routes/index'
import { Route as aboutRoute } from './routes/about'
import { Route as booksRoute } from './routes/books'
import { Route as clientsRoute } from './routes/clients'
import { Route as authorsRoute } from './routes/authors'
import { Breadcrumb, Space, type MenuProps } from 'antd'
import {
  BookOutlined,
  HomeOutlined,
  InfoOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons'
import Menu from 'antd/es/menu/menu'

interface LayoutProps {
  children: React.ReactNode
}

type KnownTo =
  | '/'
  | '/about'
  | '/books'
  | '/clients'
  | '/authors'
  | '/books/$bookId'
  | '/clients/$clientId'
  | '/authors/$authorId'

const resourceRouteMap: Record<string, KnownTo> = {
  books: booksRoute.to as KnownTo,
  clients: clientsRoute.to as KnownTo,
  authors: authorsRoute.to as KnownTo,
}

const resourceLabelMap: Record<string, string> = {
  books: 'Books',
  clients: 'Clients',
  authors: 'Authors',
}

function useBreadcrumbs() {
  const location = useLocation()
  const parts = location.pathname.split('/').filter(Boolean)

  if (parts.length === 0) return []

  const [resource, id] = parts

  if (!resourceLabelMap[resource]) return []

  const items = [
    {
      title: (
        <Link to={resourceRouteMap[resource]}>
          {resourceLabelMap[resource]}
        </Link>
      ),
    },
  ]

  if (id) {
    items.push({ title: <span>{id}</span> })
  }

  return items
}

export function Layout({ children }: LayoutProps) {
  const breadcrumbs = useBreadcrumbs()

  const items: Required<MenuProps>['items'] = [
    {
      label: <Link to={indexRoute.to}>Home</Link>,
      key: 'home',
      icon: <HomeOutlined />,
    },
    {
      label: <Link to={booksRoute.to}>Books</Link>,
      key: 'books',
      icon: <BookOutlined />,
    },
    {
      label: <Link to={clientsRoute.to}>Clients</Link>,
      key: 'clients',
      icon: <TeamOutlined />,
    },
    {
      label: <Link to={authorsRoute.to}>Authors</Link>,
      key: 'authors',
      icon: <UserOutlined />,
    },
    {
      label: <Link to={aboutRoute.to}>About</Link>,
      key: 'about',
      icon: <InfoOutlined />,
    },
  ]

  return (
    <Space
      direction="vertical"
      style={{
        width: '100%',
        height: '100vh',
      }}
    >
      <div
        style={{
          textAlign: 'left',
          width: '100%',
          backgroundColor: '#395E66',
          color: 'white',
        }}
      >
        <h2 style={{ marginTop: '0' }}>Babel&apos;s Library</h2>
        <Menu mode="horizontal" items={items} />
      </div>

      {breadcrumbs.length > 0 && (
        <div style={{ padding: '8px 24px' }}>
          <Breadcrumb items={breadcrumbs} />
        </div>
      )}

      <div style={{ width: '100%', overflowY: 'scroll' }}>{children}</div>
    </Space>
  )
}
