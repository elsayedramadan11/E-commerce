import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

// GET - جلب روابط التواصل الاجتماعي
export async function GET() {
  try {
    let socialLinks = await prisma.socialLinks.findFirst()
    
    // إذا لم توجد بيانات، إنشاء صف فارغ
    if (!socialLinks) {
      socialLinks = await prisma.socialLinks.create({
        data: {
          facebook: '',
          instagram: '',
          twitter: '',
          youtube: ''
        }
      })
    }

    return NextResponse.json(socialLinks)
  } catch (error) {
    console.error('Error fetching social links:', error)
    return NextResponse.json(
      { error: 'حدث خطأ أثناء جلب الروابط' },
      { status: 500 }
    )
  }
}

// PUT - تحديث روابط التواصل الاجتماعي (Admin only)
export async function PUT(request: NextRequest) {
  try {
    // التحقق من صلاحية الأدمن
    const token = request.cookies.get('token')?.value
    
    if (!token) {
      return NextResponse.json(
        { error: 'يجب تسجيل الدخول أولاً' },
        { status: 401 }
      )
    }

    const decoded = jwt.verify(token, JWT_SECRET) as { userId: number, isAdmin: boolean }
    
    if (!decoded.isAdmin) {
      return NextResponse.json(
        { error: 'غير مصرح لك بالوصول' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { facebook, instagram, twitter, youtube } = body

    // البحث عن السجل الموجود
    let socialLinks = await prisma.socialLinks.findFirst()

    if (socialLinks) {
      // تحديث السجل الموجود
      socialLinks = await prisma.socialLinks.update({
        where: { id: socialLinks.id },
        data: {
          facebook: facebook || '',
          instagram: instagram || '',
          twitter: twitter || '',
          youtube: youtube || ''
        }
      })
    } else {
      // إنشاء سجل جديد
      socialLinks = await prisma.socialLinks.create({
        data: {
          facebook: facebook || '',
          instagram: instagram || '',
          twitter: twitter || '',
          youtube: youtube || ''
        }
      })
    }

    return NextResponse.json({
      message: 'تم تحديث روابط التواصل الاجتماعي بنجاح',
      socialLinks
    })
  } catch (error) {
    console.error('Error updating social links:', error)
    return NextResponse.json(
      { error: 'حدث خطأ أثناء تحديث الروابط' },
      { status: 500 }
    )
  }
}
