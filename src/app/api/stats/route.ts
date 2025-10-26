import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Get all products
    const products = await prisma.product.findMany()
    
    // Get all orders (if any)
    const orders = await (prisma as any).order?.findMany?.() || []
    
    // Get all users (if any)
    const users = await (prisma as any).user?.findMany?.() || []

    // Calculate stats
    const totalProducts = products.length
    const totalOrders = orders.length
    const totalUsers = users.length
    
    // Calculate total revenue
    const totalRevenue = orders.reduce((sum: number, order: any) => sum + order.total, 0)
    
    // Products by category
    const productsByCategory = products.reduce((acc: any, product) => {
      acc[product.category] = (acc[product.category] || 0) + 1
      return acc
    }, {})

    // New products (last 7 days)
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
    const newProducts = products.filter(p => new Date(p.createdAt) > sevenDaysAgo).length

    // Orders by status
    const ordersByStatus = orders.reduce((acc: any, order: any) => {
      acc[order.status] = (acc[order.status] || 0) + 1
      return acc
    }, {})

    // Recent orders (last 5)
    const recentOrders = orders
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)

    // Top selling products (from orders)
    const productSales: any = {}
    orders.forEach((order: any) => {
      try {
        const items = JSON.parse(order.items)
        items.forEach((item: any) => {
          productSales[item.id] = (productSales[item.id] || 0) + item.quantity
        })
      } catch (e) {
        console.error('Error parsing order items:', e)
      }
    })

    const topProducts = Object.entries(productSales)
      .sort(([, a]: any, [, b]: any) => b - a)
      .slice(0, 5)
      .map(([id, quantity]) => {
        const product = products.find(p => p.id === parseInt(id))
        return {
          product,
          quantity
        }
      })

    return NextResponse.json({
      overview: {
        totalProducts,
        totalOrders,
        totalUsers,
        totalRevenue,
        newProducts,
      },
      productsByCategory,
      ordersByStatus,
      recentOrders,
      topProducts,
    })
  } catch (error) {
    console.error('خطأ في جلب الإحصائيات:', error)
    return NextResponse.json(
      { error: 'حدث خطأ أثناء جلب الإحصائيات' },
      { status: 500 }
    )
  }
}
