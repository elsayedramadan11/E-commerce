import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this'

// GET - Get single order details
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const token = request.cookies.get('token')?.value

    if (!token) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any
    const userId = decoded.userId

    const resolvedParams = await params
    const orderId = parseInt(resolvedParams.id)

    // Get order with all details
    const order = await prisma.order.findUnique({
      where: { id: orderId },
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
      }
    })

    if (!order) {
      return NextResponse.json({ error: 'الطلب غير موجود' }, { status: 404 })
    }

    // Check if user is admin or order owner
    const user = await prisma.user.findUnique({
      where: { id: userId }
    })

    if (!user || (!user.isAdmin && order.userId !== userId)) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 403 })
    }

    // Parse items from JSON
    const orderWithParsedItems = {
      ...order,
      items: typeof order.items === 'string' ? JSON.parse(order.items) : order.items,
      userName: order.user.name,
      userEmail: order.user.email,
      userPhone: order.user.phone || '',
      userAddress: order.user.address || ''
    }

    return NextResponse.json(orderWithParsedItems)
  } catch (error) {
    console.error('Error fetching order:', error)
    return NextResponse.json({ error: 'خطأ في جلب الطلب' }, { status: 500 })
  }
}

// PUT - Update order status (Admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const token = request.cookies.get('token')?.value

    if (!token) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any
    const userId = decoded.userId

    // Check if user is admin
    const user = await prisma.user.findUnique({
      where: { id: userId }
    })

    if (!user || !user.isAdmin) {
      return NextResponse.json({ error: 'غير مصرح - مسموح للمدراء فقط' }, { status: 403 })
    }

    const body = await request.json()
    const { status, adminMessage } = body

    const resolvedParams = await params
    const orderId = parseInt(resolvedParams.id)

    const order = await prisma.order.update({
      where: { id: orderId },
      data: {
        status,
        adminMessage,
        updatedAt: new Date()
      },
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        }
      }
    })

    // إنشاء إشعار للمستخدم عن رد الأدمن
    await prisma.notification.create({
      data: {
        userId: order.userId,
        orderId: order.id,
        message: `تم الرد على طلبك رقم #${order.id}: ${adminMessage || 'تم تحديث حالة الطلب إلى ' + status}`,
        type: 'admin_response'
      }
    })

    return NextResponse.json(order)
  } catch (error) {
    console.error('Error updating order:', error)
    return NextResponse.json({ error: 'خطأ في تحديث الطلب' }, { status: 500 })
  }
}
