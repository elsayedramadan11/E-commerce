import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function createUsers() {
  try {
    console.log('🔐 بدء إنشاء المستخدمين...')

    // Hash passwords
    const hashedPassword = await bcrypt.hash('123456', 10)

    // Create admin user
    const admin = await prisma.user.upsert({
      where: { email: 'admin@technospot.com' },
      update: {},
      create: {
        name: 'المدير',
        email: 'admin@technospot.com',
        password: hashedPassword,
        phone: '0123456789',
        address: 'القاهرة، مصر',
        isAdmin: true
      }
    })

    console.log('✅ تم إنشاء حساب الأدمن:', admin.email)

    // Create regular user
    const user = await prisma.user.upsert({
      where: { email: 'user@test.com' },
      update: {},
      create: {
        name: 'محمد أحمد',
        email: 'user@test.com',
        password: hashedPassword,
        phone: '0111111111',
        address: 'الجيزة، مصر',
        isAdmin: false
      }
    })

    console.log('✅ تم إنشاء حساب المستخدم:', user.email)

    console.log('\n📋 بيانات تسجيل الدخول:')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('👨‍💼 حساب الأدمن:')
    console.log('   البريد: admin@technospot.com')
    console.log('   كلمة المرور: 123456')
    console.log('')
    console.log('👤 حساب المستخدم:')
    console.log('   البريد: user@test.com')
    console.log('   كلمة المرور: 123456')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')

  } catch (error) {
    console.error('❌ خطأ في إنشاء المستخدمين:', error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

createUsers()
  .then(() => {
    console.log('\n🎉 تم إنشاء المستخدمين بنجاح!')
    process.exit(0)
  })
  .catch((error) => {
    console.error('❌ فشل في إنشاء المستخدمين:', error)
    process.exit(1)
  })
