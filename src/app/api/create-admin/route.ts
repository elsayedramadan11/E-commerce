import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST() {
  try {
    // Check if user table exists
    try {
      const existingAdmin = await (prisma as any).user.findFirst({
        where: { isAdmin: true },
      })

      if (existingAdmin) {
        return NextResponse.json(
          { 
            message: 'المسؤول موجود بالفعل', 
            admin: { 
              email: existingAdmin.email,
              name: existingAdmin.name 
            } 
          },
          { status: 200 }
        )
      }
    } catch (tableError: any) {
      // If table doesn't exist, continue to create admin
      console.log('User table might not exist yet, creating admin:', tableError.message)
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10)
    
    const admin = await (prisma as any).user.create({
      data: {
        name: 'مسؤول النظام',
        email: 'admin@technospot.com',
        password: hashedPassword,
        isAdmin: true,
      },
    })

    const { password: _, ...adminWithoutPassword } = admin

    return NextResponse.json(
      { 
        message: 'تم إنشاء حساب المسؤول بنجاح',
        admin: adminWithoutPassword,
        credentials: {
          email: 'admin@technospot.com',
          password: 'admin123'
        }
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('خطأ في إنشاء المسؤول:', error)
    return NextResponse.json(
      { 
        error: 'حدث خطأ أثناء إنشاء المسؤول',
        details: error.message 
      },
      { status: 500 }
    )
  }
}
