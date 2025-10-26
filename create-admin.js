const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function createAdmin() {
  try {
    // Check if admin exists
    const existingAdmin = await prisma.user.findFirst({
      where: { isAdmin: true }
    })

    if (existingAdmin) {
      console.log('✅ المسؤول موجود بالفعل')
      console.log('Email:', existingAdmin.email)
      console.log('Password: admin123')
      return
    }

    // Hash password
    const hashedPassword = await bcrypt.hash('admin123', 10)

    // Create admin
    const admin = await prisma.user.create({
      data: {
        name: 'مسؤول النظام',
        email: 'admin@technospot.com',
        password: hashedPassword,
        isAdmin: true,
      }
    })

    console.log('✅ تم إنشاء حساب المسؤول بنجاح!')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('📧 Email: admin@technospot.com')
    console.log('🔑 Password: admin123')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  } catch (error) {
    console.error('❌ خطأ:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

createAdmin()
