export default function HelpPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-center mb-12">Help & Support</h1>

      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">How do I place an order?</h3>
              <p className="text-gray-600">Browse our products, add items to your cart, and proceed to checkout. Follow the simple steps to complete your purchase.</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">What are your shipping options?</h3>
              <p className="text-gray-600">We offer standard and express shipping. Delivery times vary by location. You'll see shipping options during checkout.</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Can I return or exchange items?</h3>
              <p className="text-gray-600">Yes, we accept returns within 30 days of purchase. Items must be in original condition. Contact our support team to initiate a return.</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">How do I care for my ERAFITS clothing?</h3>
              <p className="text-gray-600">Check the care label on each item. Generally, machine wash cold and hang dry to maintain quality and longevity.</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Contact Support</h2>

          <p className="text-gray-600 mb-4">
            Need help? Our support team is here to assist you.
          </p>

          <div className="space-y-2">
            <p><strong>Email:</strong> support@erafits.com</p>
            <p><strong>Phone:</strong> 1-800-ERAFITS</p>
            <p><strong>Hours:</strong> Monday - Friday, 9 AM - 6 PM EST</p>
          </div>
        </div>
      </div>
    </div>
  )
}