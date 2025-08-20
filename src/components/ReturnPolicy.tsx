import React from 'react';
import { CheckCircle, Clock, Package, RefreshCw } from 'lucide-react';

export default function ReturnPolicy() {
  return (
    <section id="return-policy" className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Return Policy</h2>
          <p className="text-lg text-gray-600">
            We stand behind the quality of our parking columns and want you to be completely satisfied with your purchase.
          </p>
        </div>

        {/* Policy Overview Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <Clock className="h-8 w-8 text-blue-700 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">30-Day Window</h3>
            <p className="text-sm text-gray-600">Return items within 30 days of delivery</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <Package className="h-8 w-8 text-blue-700 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Original Condition</h3>
            <p className="text-sm text-gray-600">Items must be unused and in original packaging</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <RefreshCw className="h-8 w-8 text-blue-700 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Easy Process</h3>
            <p className="text-sm text-gray-600">Simple return authorization process</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <CheckCircle className="h-8 w-8 text-blue-700 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Full Refund</h3>
            <p className="text-sm text-gray-600">Complete refund upon item inspection</p>
          </div>
        </div>

        {/* Detailed Policy */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="prose max-w-none">
            <h3 className="text-xl font-semibold mb-4 text-gray-900">Return Guidelines</h3>
            
            <div className="mb-6">
              <h4 className="text-lg font-medium mb-3 text-gray-800">Eligibility Requirements</h4>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Items must be returned within 30 days of delivery date</li>
                <li>Products must be unused, undamaged, and in original condition</li>
                <li>All original packaging, hardware, and documentation must be included</li>
                <li>Custom or special-order items may have different return policies</li>
                <li>Installation services are non-refundable once completed</li>
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="text-lg font-medium mb-3 text-gray-800">Return Process</h4>
              <ol className="list-decimal pl-6 space-y-2 text-gray-600">
                <li>Contact our customer service team at <a href="mailto:returns@parkingcolumns.com" className="text-blue-700 hover:underline">returns@parkingcolumns.com</a> or call 1-800-PARKING</li>
                <li>Provide your order number and reason for return</li>
                <li>Receive a Return Merchandise Authorization (RMA) number</li>
                <li>Package items securely with RMA number clearly visible</li>
                <li>Ship items to our designated return facility using a trackable method</li>
              </ol>
            </div>

            <div className="mb-6">
              <h4 className="text-lg font-medium mb-3 text-gray-800">Shipping & Fees</h4>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Return shipping costs are the responsibility of the customer unless the return is due to our error</li>
                <li>We recommend using a trackable shipping service for all returns</li>
                <li>Original shipping charges are non-refundable except in cases of defective or incorrect items</li>
                <li>A restocking fee of 15% may apply to certain returns</li>
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="text-lg font-medium mb-3 text-gray-800">Refund Processing</h4>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>Refunds will be processed within 5-7 business days after receiving and inspecting returned items</li>
                <li>Refunds will be issued to the original payment method</li>
                <li>Credit card refunds may take 2-3 additional business days to appear on your statement</li>
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="text-lg font-medium mb-3 text-gray-800">Exchanges</h4>
              <p className="text-gray-600 mb-3">
                We're happy to process exchanges for different sizes, colors, or models subject to availability. 
                Exchanges follow the same process as returns, and any price differences will be charged or refunded accordingly.
              </p>
            </div>

            <div className="mb-6">
              <h4 className="text-lg font-medium mb-3 text-gray-800">Damaged or Defective Items</h4>
              <p className="text-gray-600 mb-3">
                If you receive damaged or defective merchandise, please contact us immediately at 
                <a href="mailto:support@parkingcolumns.com" className="text-blue-700 hover:underline ml-1">support@parkingcolumns.com</a>. 
                We will arrange for immediate replacement or full refund, including shipping costs.
              </p>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h4 className="text-lg font-medium mb-3 text-gray-800">Questions?</h4>
              <p className="text-gray-600 mb-4">
                Our customer service team is here to help with any questions about returns or exchanges.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="mailto:returns@parkingcolumns.com" 
                  className="bg-blue-700 text-white px-6 py-2 rounded-lg text-center hover:bg-blue-800 transition-colors"
                >
                  Email Returns Team
                </a>
                <a 
                  href="tel:1-800-PARKING" 
                  className="border border-blue-700 text-blue-700 px-6 py-2 rounded-lg text-center hover:bg-blue-50 transition-colors"
                >
                  Call 1-800-PARKING
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}