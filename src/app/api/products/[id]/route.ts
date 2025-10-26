import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET single product
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: parseInt(params.id) }
    })

    if (!product) {
      return NextResponse.json(
        { error: 'المنتج غير موجود' },
        { status: 404 }
      )
    }

    return NextResponse.json(product)
  } catch (error) {
    return NextResponse.json(
      { error: 'فشل تحميل المنتج' },
      { status: 500 }
    )
  }
}

// PUT update product
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { name, price, image, category, isNew } = body

    const product = await prisma.product.update({
      where: { id: parseInt(params.id) },
      data: {
        name,
        price: parseFloat(price),
        image,
        category,
        isNew: isNew === true || isNew === 'true'
      }
    })

    return NextResponse.json(product)
  } catch (error) {
    return NextResponse.json(
      { error: 'فشل تحديث المنتج' },
      { status: 500 }
    )
  }
}

// DELETE product
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.product.delete({
      where: { id: parseInt(params.id) }
    })

    return NextResponse.json({ message: 'تم حذف المنتج بنجاح' })
  } catch (error) {
    return NextResponse.json(
      { error: 'فشل حذف المنتج' },
      { status: 500 }
    )
  }
}
