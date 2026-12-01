'use client'

import { useRouter } from 'next/navigation'
import { useId, useState } from 'react'
import { IoClose } from 'react-icons/io5'
import { toast } from 'react-toastify'
import NumberWithCountry from '../../Shared/NumberWithCountry/NumberAndCountry'
import { createQuery } from '../../../lib/createQuery'

const SendQuoteModal = ({ onClose, product }) => {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryAbout: product?.title_en || '',
    businessName: '',
    additionalInfo: ''
  })
  const router = useRouter()
  const baseId = useId()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const responseData = await createQuery({
        ...formData,
        inquiryAbout: formData.inquiryAbout || product?.title_en || '',
        productRef: product?._id,
      })

      // Trigger GA generate_lead event
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'generate_lead', {
          event_category: 'engagement',
          event_label: `Modal Quote: ${product?.title_en || 'General'}`,
          value: 1.0
        })
      }

      if (responseData?.success) {
        toast.success('Quote sent successfully!')
      } else {
        toast.success('Your quote has been submitted!')
      }

      setFormData({
        name: '',
        email: '',
        phone: '',
        inquiryAbout: product?.title_en || '',
        businessName: '',
        additionalInfo: ''
      })

      onClose()
      router.push('/success')
    } catch (error) {
      console.error(error)
      toast.error(error?.response?.data?.message || error?.message || 'Something went wrong!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl w-full max-w-2xl mx-4 shadow-lg relative p-6 md:p-10 max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          type="button"
          aria-label="Close quote modal"
          onClick={onClose}
          className="absolute top-5 right-5 text-2xl text-gray-600 hover:text-red-500"
        >
          <IoClose />
        </button>

        {/* Title */}
        <h2 className="text-center text-2xl md:text-3xl font-bold text-primary mb-6">
          Get a Free Quote
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 quote-form">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${baseId}-name`} className="block text-start text-sm text-[#000000] font-medium mb-1">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                id={`${baseId}-name`}
                type="text"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Write, what’s your name?"
                className="w-full rounded-md bg-[#0000000D] p-3 outline-none"
                required
              />
            </div>
            <div>
              <label htmlFor={`${baseId}-email`} className="block text-start text-sm text-[#000000] font-medium mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id={`${baseId}-email`}
                type="email"
                name="email"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full rounded-md bg-[#0000000D] p-3 outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${baseId}-phone`} className="block text-start text-sm text-[#000000] font-medium mb-1">
                Phone <span className="text-red-500">*</span>
              </label>
              <NumberWithCountry
                id={`${baseId}-phone`}
                value={formData.phone || undefined}
                onChange={(val) => setFormData((prev) => ({ ...prev, phone: val || '' }))}
                className="w-full"
              />
            </div>
            <div>
              <label htmlFor={`${baseId}-businessName`} className="block text-start text-sm text-[#000000] font-medium mb-1">
                Business name <span className="text-gray-400">(optional)</span>
              </label>
              <input
                id={`${baseId}-businessName`}
                type="text"
                name="businessName"
                autoComplete="organization"
                value={formData.businessName}
                onChange={handleChange}
                placeholder="Enter your Business name"
                className="w-full rounded-md bg-[#0000000D] p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor={`${baseId}-inquiryAbout`} className="block text-start text-sm text-[#000000] font-medium mb-1">
              Inquiry about <span className="text-red-500">*</span>
            </label>
            <input
              id={`${baseId}-inquiryAbout`}
              type="text"
              name="inquiryAbout"
              value={formData.inquiryAbout}
              onChange={handleChange}
              placeholder="What is your inquiry about?"
              className="w-full rounded-md bg-[#0000000D] p-3 outline-none"
              required
            />
          </div>

          <div>
            <label htmlFor={`${baseId}-additionalInfo`} className="block text-start text-sm text-[#000000] font-medium mb-1">
              Additional information <span className="text-red-500">*</span>
            </label>
            <textarea
              id={`${baseId}-additionalInfo`}
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleChange}
              placeholder="What’s on your mind?"
              rows={4}
              className="w-full rounded-md bg-[#0000000D] p-3 outline-none"
              required
            />
          </div>

          {/* Submit button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="bg-primary hover:bg-green-700 text-white font-semibold px-10 md:px-14 py-2 rounded-md transition disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send'}
            </button>
          </div>
          {
            product?._id &&
            <p className="text-primary text-sm mt-2">
              <span className="text-yellow-500">Quote For : </span>
              {product?.title_en}
            </p>
          }
        </form>
      </div>
    </div>
  )
}

export default SendQuoteModal
