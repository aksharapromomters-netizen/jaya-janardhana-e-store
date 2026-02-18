import { Layout } from '@/components/layout/Layout';

export default function ShippingPolicy() {
  return (
    <Layout>
      <div className="container mx-auto py-8 px-4 max-w-4xl">
        <h1 className="text-3xl font-bold mb-6 text-center">Shipping Policy</h1>
        
        <div className="prose prose-gray max-w-none">
          <p className="mb-4">
            <strong>Last updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Shipping Methods</h2>
            <p>
              Jaya Janardhana offers standard shipping services for all domestic orders within India. 
              We partner with reliable courier services to ensure your sacred pooja essentials reach 
              you safely and promptly.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Processing Time</h2>
            <p>
              Orders are typically processed and shipped within 1-2 business days from the date of order 
              confirmation. During peak periods or festivals, processing times may be extended slightly. 
              You will receive a confirmation email once your order has been processed and shipped.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Delivery Timeframes</h2>
            <p>
              Estimated delivery times depend on your location and the shipping method selected:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li><strong>Metro Cities:</strong> 2-4 business days</li>
              <li><strong>Major Cities:</strong> 3-5 business days</li>
              <li><strong>Tier 2 & 3 Cities:</strong> 5-7 business days</li>
              <li><strong>Remote Areas:</strong> 7-10 business days</li>
            </ul>
            <p className="mt-3">
              Please note that these are estimated timeframes and actual delivery times may vary due to 
              factors beyond our control including weather conditions, courier service disruptions, 
              customs delays (for international shipments), or incomplete/delayed address information.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Shipping Charges</h2>
            <p>
              We offer the following shipping options:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li><strong>Standard Shipping:</strong> Free for orders above ₹499. Below ₹499, a nominal fee of ₹50 applies.</li>
              <li><strong>Express Shipping:</strong> Available for ₹150 (delivery within 1-2 business days in metro cities)</li>
            </ul>
            <p className="mt-3">
              Shipping charges are calculated automatically at checkout based on your order value and 
              selected delivery option.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Order Tracking</h2>
            <p>
              Once your order is shipped, you will receive a tracking number via email and SMS. 
              You can track your shipment status through:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Your account dashboard on our website</li>
              <li>Email notifications with tracking links</li>
              <li>SMS updates on shipment status</li>
              <li>Courier company's official tracking portal</li>
            </ul>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Delivery Attempts</h2>
            <p>
              Our courier partners make multiple delivery attempts (typically 2-3 attempts) at the 
              provided address. If delivery is unsuccessful after all attempts:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>The package will be returned to our facility</li>
              <li>You will be notified via email and phone</li>
              <li>A reshipment can be arranged upon request</li>
              <li>Additional shipping charges may apply for reshipment</li>
            </ul>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Address Changes</h2>
            <p>
              Address modifications can be made only before the order is shipped. Once an order is 
              dispatched, we cannot redirect the shipment to a different address. If you need to 
              change your delivery address:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Contact us immediately at jayajanardhana99@gmail.com</li>
              <li>Call us at 84311119696 during business hours</li>
              <li>Provide your order number and new address details</li>
            </ul>
            <p className="mt-3">
              If the order has already been shipped, you may need to coordinate directly with the 
              courier company for any delivery redirection.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Undelivered Packages</h2>
            <p>
              If your package is returned to us as undeliverable:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>We will contact you to arrange redelivery</li>
              <li>A redelivery fee may be charged</li>
              <li>If no response is received within 7 days, the order will be canceled</li>
              <li>Refunds will be processed minus shipping charges</li>
            </ul>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">International Shipping</h2>
            <p>
              Currently, we serve customers within India only. We are working on expanding our 
              services to international destinations. Please check back periodically for updates 
              on international shipping availability.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Damaged or Missing Items</h2>
            <p>
              If you receive damaged items or notice missing products in your shipment:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Contact us within 48 hours of delivery</li>
              <li>Provide photos of damaged items and packaging</li>
              <li>Share your order number and details of missing items</li>
              <li>We will arrange replacement or refund as appropriate</li>
            </ul>
            <p className="mt-3">
              Claims for damaged or missing items must be reported within 48 hours of delivery 
              to be eligible for replacement or refund.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Business Hours</h2>
            <p>
              Our customer service team is available:
            </p>
            <ul className="list-disc pl-6 mt-2">
              <li>Monday to Saturday: 9:00 AM to 7:00 PM IST</li>
              <li>Sunday: 10:00 AM to 4:00 PM IST</li>
            </ul>
            <p className="mt-3">
              Orders placed outside business hours will be processed on the next business day.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Special Occasions and Festivals</h2>
            <p>
              During major festivals and religious occasions, shipping volumes increase significantly. 
              While we strive to maintain our standard delivery timelines, slight delays may occur. 
              We recommend placing orders well in advance during festival seasons to ensure timely delivery.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Contact Information</h2>
            <p>
              For any shipping-related queries or concerns, please contact us:
            </p>
            <ul className="list-disc pl-6 mt-2">
              <li>Email: jayajanardhana99@gmail.com</li>
              <li>Phone: 84311119696</li>
              <li>Address: Bhive, Church Street, Bangalore</li>
            </ul>
            <p className="mt-3">
              Our customer service team is committed to ensuring your sacred items reach you safely 
              and on time.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
}