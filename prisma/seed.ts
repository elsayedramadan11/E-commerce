import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 بدء إضافة البيانات...')

  const products = [
    // لابتوبات
    { name: 'MacBook Pro M3', price: 8999, image: 'https://via.placeholder.com/300x300?text=MacBook+Pro', category: 'لابتوبات', isNew: true },
    { name: 'Dell XPS 15', price: 6499, image: 'https://via.placeholder.com/300x300?text=Dell+XPS', category: 'لابتوبات', isNew: true },
    { name: 'HP Pavilion', price: 3299, image: 'https://via.placeholder.com/300x300?text=HP+Pavilion', category: 'لابتوبات', isNew: false },
    { name: 'Lenovo ThinkPad', price: 4599, image: 'https://via.placeholder.com/300x300?text=ThinkPad', category: 'لابتوبات', isNew: false },

    // هواتف
    { name: 'iPhone 15 Pro', price: 4999, image: 'https://via.placeholder.com/300x300?text=iPhone+15', category: 'هواتف', isNew: true },
    { name: 'Samsung S24 Ultra', price: 4499, image: 'https://via.placeholder.com/300x300?text=Samsung+S24', category: 'هواتف', isNew: true },
    { name: 'Google Pixel 8', price: 3299, image: 'https://via.placeholder.com/300x300?text=Pixel+8', category: 'هواتف', isNew: true },
    { name: 'OnePlus 12', price: 2999, image: 'https://via.placeholder.com/300x300?text=OnePlus+12', category: 'هواتف', isNew: false },

    // سماعات
    { name: 'AirPods Pro 2', price: 999, image: 'https://via.placeholder.com/300x300?text=AirPods+Pro', category: 'سماعات', isNew: true },
    { name: 'Sony WH-1000XM5', price: 1299, image: 'https://via.placeholder.com/300x300?text=Sony+XM5', category: 'سماعات', isNew: false },
    { name: 'Bose QC45', price: 1199, image: 'https://via.placeholder.com/300x300?text=Bose+QC45', category: 'سماعات', isNew: false },
    { name: 'JBL Tune 770', price: 599, image: 'https://via.placeholder.com/300x300?text=JBL+770', category: 'سماعات', isNew: false },

    // شاشات
    { name: 'LG UltraWide 34"', price: 2499, image: 'https://via.placeholder.com/300x300?text=LG+UltraWide', category: 'شاشات', isNew: true },
    { name: 'Samsung Odyssey G7', price: 2199, image: 'https://via.placeholder.com/300x300?text=Odyssey+G7', category: 'شاشات', isNew: true },
    { name: 'Dell 27" 4K', price: 1899, image: 'https://via.placeholder.com/300x300?text=Dell+4K', category: 'شاشات', isNew: false },
    { name: 'ASUS ProArt', price: 2799, image: 'https://via.placeholder.com/300x300?text=ASUS+ProArt', category: 'شاشات', isNew: false },

    // كاميرات
    { name: 'Canon EOS R6', price: 9999, image: 'https://via.placeholder.com/300x300?text=Canon+R6', category: 'كاميرات', isNew: true },
    { name: 'Sony A7 IV', price: 8999, image: 'https://via.placeholder.com/300x300?text=Sony+A7', category: 'كاميرات', isNew: true },
    { name: 'Nikon Z6 II', price: 7499, image: 'https://via.placeholder.com/300x300?text=Nikon+Z6', category: 'كاميرات', isNew: false },
    { name: 'GoPro Hero 12', price: 1999, image: 'https://via.placeholder.com/300x300?text=GoPro+12', category: 'كاميرات', isNew: true },

    // اكسسوارات
    { name: 'Magic Mouse', price: 349, image: 'https://via.placeholder.com/300x300?text=Magic+Mouse', category: 'اكسسوارات', isNew: false },
    { name: 'Logitech MX Master', price: 499, image: 'https://via.placeholder.com/300x300?text=MX+Master', category: 'اكسسوارات', isNew: false },
    { name: 'USB-C Hub', price: 199, image: 'https://via.placeholder.com/300x300?text=USB+Hub', category: 'اكسسوارات', isNew: false },
    { name: 'Anker PowerBank', price: 299, image: 'https://via.placeholder.com/300x300?text=PowerBank', category: 'اكسسوارات', isNew: false },

    // ألعاب
    { name: 'PlayStation 5', price: 2199, image: 'https://via.placeholder.com/300x300?text=PS5', category: 'ألعاب', isNew: true },
    { name: 'Xbox Series X', price: 2099, image: 'https://via.placeholder.com/300x300?text=Xbox', category: 'ألعاب', isNew: true },
    { name: 'Nintendo Switch OLED', price: 1499, image: 'https://via.placeholder.com/300x300?text=Switch', category: 'ألعاب', isNew: false },
    { name: 'Steam Deck', price: 1799, image: 'https://via.placeholder.com/300x300?text=Steam+Deck', category: 'ألعاب', isNew: false },

    // ساعات ذكية
    { name: 'Apple Watch Series 9', price: 1699, image: 'https://via.placeholder.com/300x300?text=Apple+Watch', category: 'ساعات ذكية', isNew: true },
    { name: 'Samsung Galaxy Watch 6', price: 1299, image: 'https://via.placeholder.com/300x300?text=Galaxy+Watch', category: 'ساعات ذكية', isNew: true },
    { name: 'Garmin Fenix 7', price: 2499, image: 'https://via.placeholder.com/300x300?text=Garmin', category: 'ساعات ذكية', isNew: false },
    { name: 'Fitbit Sense 2', price: 899, image: 'https://via.placeholder.com/300x300?text=Fitbit', category: 'ساعات ذكية', isNew: false },
  ]

  for (const product of products) {
    await prisma.product.create({
      data: product,
    })
    console.log(`✅ تمت إضافة: ${product.name}`)
  }

  console.log('🎉 تمت إضافة جميع المنتجات بنجاح!')
}

main()
  .catch((e) => {
    console.error('❌ خطأ:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
