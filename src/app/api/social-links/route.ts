import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - جلب روابط التواصل الاجتماعي (عام)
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
