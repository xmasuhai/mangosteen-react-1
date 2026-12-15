import type { Resource, User } from '@/global'
import { defineMock } from 'vite-plugin-mock-dev-server'
import { withApiPrefix } from '@/mock/withApiPrefix.ts'

export default defineMock([
  {
    url: withApiPrefix('/me'),
    method: 'get',
    status: 401,
    delay: 800,
    // 模拟错误添加查询参数
    validator: (request) => request.query.unauthorized === 'true',
    body(): { mock: boolean; reason: string } {
      return {
        mock: true,
        reason: 'Token Invalid',
      }
    },
  },
  {
    url: withApiPrefix('/me'),
    method: 'get',
    status: 200,
    delay: 1800,
    body(): Resource<User> & { mock: boolean } {
      return {
        mock: true,
        resource: {
          id: 1,
          name: 'frank',
          email: 'frank@frank.com',
          updated_at: '2027-01-01T00:00:00.000Z',
          created_at: '2027-01-01T00:00:00.000Z',
        },
      }
    },
  },
])
