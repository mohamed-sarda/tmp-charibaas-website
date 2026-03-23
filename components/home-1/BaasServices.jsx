'use client'
import ServiceData from '@/data/serviceData'
import Image from 'next/image'
import { useState } from 'react'

export default function VerticalTabs() {
  const [activeTab, setActiveTab] = useState(1)

  const tabs = ServiceData.ServiceData.map((service) => ({
    title: service.title,
    content: service.excerpt,
    image: service.featureImage,
  }))

  return (
    <div className="container m-60">
      <h2 className="mb-20 mt-20 text-center text-dark">Une suite bancaire tout-en-un, prête à être intégrée</h2>
      <div className="flex min-h-screen overflow-hidden rounded-xl bg-[#11314f] text-white dark:bg-transparent">
        {/* Sidebar */}
        <div className="mb-20 mt-20 flex w-64 w-80 flex-col space-y-6 overflow-hidden rounded-l-xl p-6">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`flex h-1/5 w-80 rounded-lg px-4 py-2 text-left transition duration-150 ${
                activeTab === index ? 'bg-white font-semibold text-purple-900' : 'hover:bg-purple-800'
              }`}
              onClick={() => setActiveTab(index)}>
              {tab.title}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex flex-1 items-center justify-center px-12">
          <div className="max-w-3xl rounded-3xl bg-white p-10 text-center text-purple-900 shadow-xl">
            <h2 className="mb-4 text-2xl font-bold">{tabs[activeTab].title}</h2>
            <div className="relative mx-auto mb-6 h-60 w-full">
              <Image
                src={tabs[activeTab].image}
                alt={tabs[activeTab].title}
                fill
                className="object-contain rounded-xl shadow-md"
              />
            </div>
            <p className="text-lg leading-relaxed">{tabs[activeTab].content}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
