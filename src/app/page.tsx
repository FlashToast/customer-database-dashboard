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
  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@techcorp.com',
      phone: '+1-555-0101',
      company: 'TechCorp Inc.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.j@innovate.io',
      phone: '+1-555-0102',
      company: 'Innovate Solutions',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 3,
      name: 'Michael Chen',
      email: 'm.chen@globaltech.net',
      phone: '+1-555-0103',
      company: 'GlobalTech',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 4,
      name: 'Emily Davis',
      email: 'emily.davis@startup.co',
      phone: '+1-555-0104',
      company: 'StartupXYZ',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ])
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '' })
  const [editingId, setEditingId] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)

  // useEffect(() => {
  //   fetchCustomers()
  // }, [])

  // const fetchCustomers = async () => {
  //   const res = await fetch('/api/customers')
  //   const data = await res.json()
  //   setCustomers(data)
  // }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    if (editingId) {
      // Update
      setCustomers(customers.map(c =>
        c.id === editingId
          ? { ...c, ...form, updatedAt: new Date().toISOString() }
          : c
      ))
    } else {
      // Add
      const newCustomer: Customer = {
        id: Math.max(...customers.map(c => c.id), 0) + 1,
        ...form,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      setCustomers([...customers, newCustomer])
    }
    setForm({ name: '', email: '', phone: '', company: '' })
    setEditingId(null)
    setLoading(false)
  }

  const handleEdit = (customer: Customer) => {
    setForm({ name: customer.name, email: customer.email, phone: customer.phone || '', company: customer.company || '' })
    setEditingId(customer.id)
  }

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure?')) {
      setCustomers(customers.filter(c => c.id !== id))
    }
  }



  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-sm p-6 mb-8 text-white">
          <h1 className="text-3xl font-bold text-center">Customer Database Dashboard</h1>
          <p className="text-center text-blue-100 mt-2">Manage your customer information with full CRUD operations</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-blue-50 p-6 rounded-lg shadow-md mb-8 border border-blue-200">
          <h2 className="text-xl font-semibold mb-6 text-blue-900">{editingId ? 'Edit Customer' : 'Add New Customer'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-blue-800 mb-2">Name</label>
              <input
                type="text"
                placeholder="Enter full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blue-800 mb-2">Email</label>
              <input
                type="email"
                placeholder="Enter email address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blue-800 mb-2">Phone</label>
              <input
                type="text"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blue-800 mb-2">Company</label>
              <input
                type="text"
                placeholder="Enter company name"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            disabled={loading}
          >
            {loading ? 'Saving...' : editingId ? 'Update' : 'Add'} Customer
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => { setEditingId(null); setForm({ name: '', email: '', phone: '', company: '' }) }}
              className="mt-4 ml-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-md hover:bg-blue-200 transition-colors"
            >
              Cancel
            </button>
          )}
        </form>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-blue-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-blue-900 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-blue-900 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-blue-900 uppercase tracking-wider">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-blue-900 uppercase tracking-wider">Company</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-blue-900 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {customers.map((customer) => (
                <tr key={customer.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{customer.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{customer.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{customer.phone || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{customer.company || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleEdit(customer)}
                      className="text-blue-700 hover:text-blue-900 mr-4 font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(customer.id)}
                      className="text-red-600 hover:text-red-800 font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {customers.length === 0 && (
            <div className="text-center py-8 text-gray-500">No customers yet. Add your first customer above!</div>
          )}
        </div>
      </div>
    </div>
  )
}