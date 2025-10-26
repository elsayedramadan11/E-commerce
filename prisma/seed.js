import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const initialProducts = [
  // لابتوبات
  { name: 'لابتوب Dell XPS 15', price: 8500, category: 'لابتوبات', image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400', isNew: true },
  { name: 'لابتوب HP Pavilion', price: 5200, category: 'لابتوبات', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', isNew: false },
  { name: 'MacBook Pro 16', price: 12000, category: 'لابتوبات', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', isNew: true },
  { name: 'لابتوب Lenovo ThinkPad', price: 6800, category: 'لابتوبات', image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400', isNew: false },
  
  // هواتف ذكية
  { name: 'iPhone 15 Pro Max', price: 5999, category: 'هواتف ذكية', image: 'https://images.unsplash.com/photo-1592286927505-b0743e0b4b0d?w=400', isNew: true },
  { name: 'Samsung Galaxy S24', price: 4500, category: 'هواتف ذكية', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400', isNew: true },
  { name: 'Google Pixel 8', price: 3800, category: 'هواتف ذكية', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400', isNew: false },
  { name: 'OnePlus 12', price: 3200, category: 'هواتف ذكية', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', isNew: false },
  
  // إكسسوارات
  { name: 'سماعات AirPods Pro', price: 1099, category: 'إكسسوارات', image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400', isNew: false },
  { name: 'سماعات Sony WH-1000XM5', price: 1499, category: 'إكسسوارات', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400', isNew: true },
  { name: 'كيبورد Logitech MX Keys', price: 499, category: 'إكسسوارات', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', isNew: false },
  { name: 'ماوس Logitech MX Master 3', price: 399, category: 'إكسسوارات', image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400', isNew: false },
  
  // ساعات ذكية
  { name: 'Apple Watch Series 9', price: 1899, category: 'ساعات ذكية', image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400', isNew: true },
  { name: 'Samsung Galaxy Watch 6', price: 1299, category: 'ساعات ذكية', image: 'https://images.unsplash.com/photo-1617625802912-cde586faf331?w=400', isNew: false },
  { name: 'Garmin Fenix 7', price: 2499, category: 'ساعات ذكية', image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400', isNew: false },
  { name: 'Fitbit Sense 2', price: 899, category: 'ساعات ذكية', image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400', isNew: false },
  
  // تابلت
  { name: 'iPad Pro 12.9', price: 4999, category: 'تابلت', image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400', isNew: true },
  { name: 'Samsung Galaxy Tab S9', price: 3499, category: 'تابلت', image: 'https://images.unsplash.com/photo-1585790050230-5dd28404f905?w=400', isNew: false },
  { name: 'Microsoft Surface Pro 9', price: 4200, category: 'تابلت', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400', isNew: false },
  { name: 'Lenovo Tab P11 Pro', price: 2199, category: 'تابلت', image: 'https://images.unsplash.com/photo-1631705117138-8e1b1a9e5f6c?w=400', isNew: false },
  
  // كاميرات
  { name: 'Sony A7 IV', price: 11999, category: 'كاميرات', image: 'https://images.unsplash.com/photo-1606980639358-0ad17d4f4f29?w=400', isNew: true },
  { name: 'Canon EOS R6', price: 10499, category: 'كاميرات', image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400', isNew: false },
  { name: 'Nikon Z6 II', price: 8999, category: 'كاميرات', image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400', isNew: false },
  { name: 'GoPro Hero 12', price: 2199, category: 'كاميرات', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400', isNew: true },
  
  // ألعاب
  { name: 'PlayStation 5', price: 2499, category: 'ألعاب', image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400', isNew: false },
  { name: 'Xbox Series X', price: 2299, category: 'ألعاب', image: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400', isNew: false },
  { name: 'Nintendo Switch OLED', price: 1599, category: 'ألعاب', image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400', isNew: true },
  { name: 'Steam Deck', price: 1999, category: 'ألعاب', image: 'https://images.unsplash.com/photo-1625805866449-3589fe3f71a3?w=400', isNew: false },
  
  // شاشات
  { name: 'LG OLED C3 55"', price: 7999, category: 'شاشات', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400', isNew: true },
  { name: 'Samsung QLED Q80C', price: 6499, category: 'شاشات', image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400', isNew: false },
  { name: 'Dell UltraSharp 27"', price: 2999, category: 'شاشات', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400', isNew: false },
  { name: 'ASUS ROG Swift Gaming', price: 3499, category: 'شاشات', image: 'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=400', isNew: true }
];

async function main() {
  console.log('🌱 بدء إدخال البيانات الأولية...');
  
  // حذف البيانات القديمة
  await prisma.product.deleteMany();
  
  // إدخال المنتجات
  for (const product of initialProducts) {
    await prisma.product.create({
      data: product
    });
  }
  
  console.log(`✅ تم إدخال ${initialProducts.length} منتج بنجاح!`);
}

main()
  .catch((e) => {
    console.error('❌ خطأ في إدخال البيانات:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
