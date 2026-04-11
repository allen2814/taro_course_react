export type CourseItem = {
  id: string
  title: string
  /** 封面渐变起止色 */
  coverFrom: string
  coverTo: string
  tag: string
  price: number
  originPrice?: number
  students: number
  hours: number
}

export const mockCourses: CourseItem[] = [
  {
    id: '1',
    title: 'Taro 4 + React 小程序全栈实战',
    coverFrom: '#2563eb',
    coverTo: '#4f46e5',
    tag: '热销',
    price: 199,
    originPrice: 399,
    students: 12840,
    hours: 36,
  },
  {
    id: '2',
    title: '微信小程序性能与架构进阶',
    coverFrom: '#10b981',
    coverTo: '#0d9488',
    tag: '新课',
    price: 159,
    originPrice: 299,
    students: 5621,
    hours: 24,
  },
  {
    id: '3',
    title: '前端高频面试：手写与原理',
    coverFrom: '#8b5cf6',
    coverTo: '#9333ea',
    tag: '口碑',
    price: 129,
    students: 9832,
    hours: 18,
  },
  {
    id: '4',
    title: 'NutUI + Tailwind 企业级 UI 实训',
    coverFrom: '#fb923c',
    coverTo: '#f43f5e',
    tag: '会员',
    price: 89,
    originPrice: 199,
    students: 3201,
    hours: 12,
  },
]
