import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST() {
  try {
    console.log('Seeding database with demo customers...')

    // Clear existing data
    await prisma.customer.deleteMany()

    // Create demo customers
    const customers = [
      { name: 'John Smith', email: 'john.smith@techcorp.com', phone: '+1-555-0101', company: 'TechCorp Inc.' },
      { name: 'Sarah Johnson', email: 'sarah.j@innovate.io', phone: '+1-555-0102', company: 'Innovate Solutions' },
      { name: 'Michael Chen', email: 'm.chen@globaltech.net', phone: '+1-555-0103', company: 'GlobalTech' },
      { name: 'Emily Davis', email: 'emily.davis@startup.co', phone: '+1-555-0104', company: 'StartupXYZ' },
      { name: 'David Wilson', email: 'd.wilson@enterprise.biz', phone: '+1-555-0105', company: 'Enterprise Corp' },
      { name: 'Lisa Brown', email: 'lisa.brown@consulting.com', phone: '+1-555-0106', company: 'Brown Consulting' },
      { name: 'Robert Taylor', email: 'r.taylor@finance.inc', phone: '+1-555-0107', company: 'Finance Plus' },
      { name: 'Jennifer Lee', email: 'j.lee@marketing.pro', phone: '+1-555-0108', company: 'Pro Marketing' },
      { name: 'Kevin Martinez', email: 'k.martinez@design.studio', phone: '+1-555-0109', company: 'Design Studio' },
      { name: 'Amanda White', email: 'a.white@healthcare.org', phone: '+1-555-0110', company: 'Healthcare Solutions' },
    ]

    for (const customer of customers) {
      await prisma.customer.create({
        data: customer,
      })
    }

    return NextResponse.json({ message: 'Seeded 10 demo customers!' })
  } catch (error) {
    console.error('Seeding error:', error)
    return NextResponse.json({ error: 'Failed to seed database' }, { status: 500 })
  }
}