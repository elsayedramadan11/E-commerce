import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET all products
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(products)
  } catch (error) {
    return NextResponse.json(
      { error: 'فشل تحميل المنتجات' },
      { status: 500 }
    )
  }
}

// POST new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, price, image, category, isNew } = body

    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price),
        image,
        category,
        isNew: isNew === true || isNew === 'true'
      }
    })

    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'فشل إضافة المنتج' },
      { status: 500 }
    )
  }
}
