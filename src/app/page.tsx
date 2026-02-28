'use client'

import { useState, useEffect } from 'react'

interface Customer {
  id: number
  name: string
  email: string
  phone?: string
  company?: string
  createdAt: string
  updatedAt: string
}

export default function Home() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '' })
  const [editingId, setEditingId] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchCustomers()
  }, [])

  const fetchCustomers = async () => {
    const res = await fetch('/api/customers')
    const data = await res.json()
    setCustomers(data)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const url = editingId ?  : '/api/customers'
    const method = editingId ? 'PUT' : 'POST'
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    if (res.ok) {
      fetchCustomers()
      setForm({ name: '', email: '', phone: '', company: '' })
      setEditingId(null)
    }
    setLoading(false)
  }

  const handleEdit = (customer: Customer) => {
    setForm({ name: customer.name, email: customer.email, phone: customer.phone || '', company: customer.company || '' })
    setEditingId(customer.id)
  }

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure?')) {
      await fetch(, { method: 'DELETE' })
      fetchCustomers()
    }
  }

  return (
    <div className=min-h-screen
