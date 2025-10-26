import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this'

// GET all orders (Admin only) or user's orders
export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value

    if (!token) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any
    const userId = decoded.userId

    // Get user to check if admin
    const user = await prisma.user.findUnique({
      where: { id: userId }
    })

    if (!user) {
      return NextResponse.json({ error: 'المستخدم غير موجود' }, { status: 404 })
    }

    let orders

    if (user.isAdmin) {
      // Admin sees all orders with user info
      orders = await prisma.order.findMany({
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true,
              address: true
            }
          }
        },
        orderBy: { createdAt: 'desc' }
      })
    } else {
      // Regular user sees only their orders
      orders = await prisma.order.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' }
      })
    }

    return NextResponse.json(orders)
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json({ error: 'خطأ في جلب الطلبات' }, { status: 500 })
  }
}

// POST - Create new order
export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value

    if (!token) {
      return NextResponse.json({ error: 'يجب تسجيل الدخول أولاً' }, { status: 401 })
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any
    const userId = decoded.userId

    const body = await request.json()
    const { items, total } = body

    if (!items || !total) {
      return NextResponse.json({ error: 'البيانات غير مكتملة' }, { status: 400 })
    }

    const order = await prisma.order.create({
      data: {
        userId,
        items: JSON.stringify(items),
        total,
        status: 'pending'
      }
    })

    // إنشاء إشعار للمستخدم
    await prisma.notification.create({
      data: {
        userId,
        orderId: order.id,
        message: `تم إنشاء طلبك رقم #${order.id} بنجاح. إجمالي المبلغ: ${total} ج.م`,
        type: 'order_created'
      }
    })

    // إنشاء إشعار للأدمن
    const adminUsers = await prisma.user.findMany({
      where: { isAdmin: true }
    })

    for (const admin of adminUsers) {
      await prisma.notification.create({
        data: {
          userId: admin.id,
          orderId: order.id,
          message: `طلب جديد رقم #${order.id} من المستخدم. المبلغ: ${total} ج.م`,
          type: 'order_created'
        }
      })
    }

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json({ error: 'خطأ في إنشاء الطلب' }, { status: 500 })
  }
}
