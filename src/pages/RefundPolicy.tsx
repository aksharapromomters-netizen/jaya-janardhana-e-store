import { Layout } from '@/components/layout/Layout';

export default function RefundPolicy() {
  return (
    <Layout>
      <div className="container mx-auto py-8 px-4 max-w-4xl">
        <h1 className="text-3xl font-bold mb-6 text-center">Cancellation & Refund Policy</h1>
        
        <div className="prose prose-gray max-w-none">
          <p className="mb-4">
            <strong>Last updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Order Cancellation</h2>
            <p>
              You may cancel your order before it has been shipped. Once an order is shipped, 
              cancellation is no longer possible, and you will need to follow our return policy instead.
            </p>
            
            <h3 className="font-medium mt-4 mb-2">Cancellation Timeline:</h3>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li><strong>Within 2 hours of order placement:</strong> Full cancellation with immediate refund</li>
              <li><strong>2-24 hours after order placement:</strong> Cancellation possible if order not yet processed</li>
              <li><strong>After 24 hours:</strong> Cancellation only possible if order status shows "Processing"</li>
            </ul>
            
            <h3 className="font-medium mt-4 mb-2">How to Cancel:</h3>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Log into your account and navigate to "My Orders"</li>
              <li>Select the order you wish to cancel</li>
              <li>Click "Cancel Order" and follow the prompts</li>
              <li>Alternatively, email us at jayajanardhana99@gmail.com with your order number</li>
            </ul>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Return Policy</h2>
            <p>
              We want you to be completely satisfied with your purchase. You may return items within 
              7 days of delivery for a full refund or exchange, provided the items are in their 
              original condition.
            </p>
            
            <h3 className="font-medium mt-4 mb-2">Eligible Items for Return:</h3>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Unused products in original packaging</li>
              <li>Products with all tags and labels intact</li>
              <li>Products in resalable condition</li>
            </ul>
            
            <h3 className="font-medium mt-4 mb-2">Non-Returnable Items:</h3>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Opened or used pooja consumables (incense, camphor, kumkum, etc.)</li>
              <li>Custom-made or personalized items</li>
              <li>Digital downloads or subscriptions</li>
              <li>Items purchased during sale or promotion (unless defective)</li>
            </ul>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Refund Process</h2>
            <p>
              Upon approval of your return request, we will process your refund within 5-7 business days. 
              Refunds will be issued to the original payment method used for the purchase.
            </p>
            
            <h3 className="font-medium mt-4 mb-2">Refund Timeline by Payment Method:</h3>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li><strong>Credit/Debit Cards:</strong> 5-10 business days to reflect in account</li>
              <li><strong>Net Banking:</strong> 3-5 business days to reflect in account</li>
              <li><strong>Wallet Payments:</strong> 1-3 business days to reflect in wallet</li>
              <li><strong>Cash on Delivery:</strong> Refund via bank transfer within 7 business days</li>
            </ul>
            
            <h3 className="font-medium mt-4 mb-2">Refund Amount:</h3>
            <p>
              Refunds include the full product cost and original shipping charges. However, return 
              shipping costs are borne by the customer unless the return is due to our error 
              (wrong item shipped, damaged item, etc.).
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Damaged or Defective Items</h2>
            <p>
              If you receive damaged, defective, or incorrect items:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Contact us within 48 hours of delivery</li>
              <li>Provide clear photographs of the damage/issue</li>
              <li>Include your order number in all communications</li>
              <li>We will arrange free pickup and provide replacement or full refund</li>
            </ul>
            
            <h3 className="font-medium mt-4 mb-2">Required Documentation:</h3>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Clear photos showing the damage/defect</li>
              <li>Photos of packaging and shipping labels</li>
              <li>Description of the issue</li>
              <li>Your order number and contact information</li>
            </ul>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Subscription Cancellations</h2>
            <p>
              For our monthly subscription services:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>You may cancel anytime through your account dashboard</li>
              <li>Cancellations take effect at the end of the current billing cycle</li>
              <li>No refunds for partially used subscription periods</li>
              <li>Prorated refunds may be provided for unused delivery cycles in exceptional circumstances</li>
            </ul>
            
            <h3 className="font-medium mt-4 mb-2">Subscription Pause Options:</h3>
            <p>
              You can temporarily pause your subscription for up to 3 months per year without 
              cancellation. Paused subscriptions can be resumed at any time.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Return Shipping</h2>
            <p>
              Return shipping instructions will be provided once your return request is approved:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>We will provide a prepaid return shipping label for defective/damaged items</li>
              <li>Customers bear return shipping costs for other returns</li>
              <li>Items must be properly packaged to prevent damage during transit</li>
              <li>Original invoice/packing slip must be included with the return</li>
            </ul>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Refund Exceptions</h2>
            <p>
              We reserve the right to refuse refunds in the following circumstances:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Items returned after the 7-day window</li>
              <li>Items showing signs of use or damage by customer</li>
              <li>Incomplete returns (missing accessories, manuals, etc.)</li>
              <li>Items purchased during clearance sales (unless defective)</li>
              <li>Incorrect sizing choices for standard products</li>
            </ul>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Store Credit Option</h2>
            <p>
              Instead of a cash refund, you may opt for store credit which is issued immediately 
              upon return approval. Store credit:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Has no expiration date</li>
              <li>Can be used for future purchases</li>
              <li>Includes the full refund amount plus 10% bonus credit</li>
              <li>Is non-transferable</li>
            </ul>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Exchanges</h2>
            <p>
              We encourage exchanges for sizing or preference issues:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Exchange requests must be made within 7 days of delivery</li>
              <li>New items will be shipped once returned items are received</li>
              <li>Customer pays return shipping for exchanges</li>
              <li>Size charts are provided to minimize exchange needs</li>
            </ul>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Special Circumstances</h2>
            <p>
              We understand that exceptional situations may arise. For circumstances not covered 
              by our standard policy:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Contact our customer service team directly</li>
              <li>Provide detailed explanation of your situation</li>
              <li>We will review each case individually</li>
              <li>Decisions made in good faith with customer satisfaction in mind</li>
            </ul>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">How to Initiate Returns/Refunds</h2>
            <p>
              To start the return or refund process:
            </p>
            <ol className="list-decimal pl-6 mt-2 space-y-2">
              <li>Log into your account and go to "My Orders"</li>
              <li>Select the order containing items to return</li>
              <li>Click "Request Return" and select reason</li>
              <li>Upload photos if returning damaged/defective items</li>
              <li>Our team will review and approve within 24-48 hours</li>
              <li>Follow provided instructions for return shipping</li>
            </ol>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Contact Information</h2>
            <p>
              For any questions regarding cancellations, returns, or refunds:
            </p>
            <ul className="list-disc pl-6 mt-2">
              <li>Email: jayajanardhana99@gmail.com</li>
              <li>Phone: 84311119696</li>
              <li>Business Hours: Monday-Saturday 9AM-7PM IST</li>
              <li>Please include your order number in all communications</li>
            </ul>
            
            <p className="mt-3">
              Our customer service team is committed to resolving your concerns promptly and fairly. 
              We value your trust and strive to make every shopping experience with Jaya Janardhana 
              a positive one.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
}