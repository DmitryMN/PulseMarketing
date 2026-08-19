// scripts/test-prisma.ts
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import dotenv from 'dotenv'

// Загружаем переменные окружения
dotenv.config()

async function testPrismaConnection() {
  console.log('Testing Prisma connection...')
  console.log('DATABASE_URL:', process.env.DATABASE_URL?.replace(/:[^:@]*@/, ':****@'))

  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  })

  const prisma = new PrismaClient({ adapter })

  try {
    // Проверка подключения
    const result = await prisma.$queryRaw`SELECT NOW() as current_time`
    console.log('Connection successful:', result)

    // Проверка таблиц
    const tables = await prisma.$queryRaw`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `
    console.log('Tables:')
    console.table(tables)

    // Тестовое создание лида
    const testLead = await prisma.lead.create({
      data: {
        name: 'Тестовый Пользователь',
        email: 'test@example.com',
        phone: '+79991234567',
        company: 'Тестовая Компания',
        message: 'Это тестовое сообщение для проверки работы Prisma',
        status: 'NEW',
        source: 'test_script',
      },
    })
    console.log('Test lead created:', testLead)

    // Чтение лидов
    const leads = await prisma.lead.findMany()
    console.log('Total leads:', leads.length)

    // Удаление тестового лида
    await prisma.lead.delete({
      where: { id: testLead.id },
    })
    console.log('Test lead deleted')

    console.log('\n All Prisma operations work correctly!')
  } catch (error) {
    console.error('Error:', error)
  } finally {
    await prisma.$disconnect()
  }
}

testPrismaConnection()
