import { useState } from 'react'

const coupons = [
  { code: 'NIH15', description: '15% off on total bill (excluding delivery)' },
  { code: 'PNR15', description: '15% off on total bill (excluding delivery)' },
  { code: 'PRTV15', description: '15% off on total bill (excluding delivery)' },
  { code: 'KUSH10', description: '10% off on total bill (excluding delivery)' },
  { code: 'AKSH10', description: '10% off on total bill (excluding delivery)' },
  { code: 'BACK2BUY', description: '10% off + FREE DELIVERY' },
]

export default function Coupon() {
  const [copied, setCopied] = useState(null)

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code)
    setCopied(code)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="bg-[#F6F3EC] min-h-screen px-6 pt-18 font-[Satoshi]">
      <h2 className="text-[24px] text-[#473423] font-[Inknut_Antiqua] font-medium text-center mb-6">
        Coupons and Offers
      </h2>

      <div className="flex flex-col gap-4">
        {coupons.map(({ code, description }) => (
          <div
            key={code}
            className="bg-white border border-gray-300 rounded-lg p-4 flex justify-between items-center"
          >
            <div>
              <p className="text-[#473423] text-[16px] font-medium">{code}</p>
              <p className="text-[#473423] text-[14px]">{description}</p>
            </div>
            <button
              onClick={() => copyToClipboard(code)}
              className="px-3 py-1 bg-[#A5998B] text-white rounded text-sm"
            >
              {copied === code ? 'Copied!' : 'Copy'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
