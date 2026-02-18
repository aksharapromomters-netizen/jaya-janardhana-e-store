import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Minus, Plus, Package } from 'lucide-react';
import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { useProduct, useProducts } from '@/hooks/useProducts';
import { useCart } from '@/lib/cart';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/products/ProductCard';
import { toast } from 'sonner';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const { data: product, isLoading, error: productError } = useProduct(id!);
  const { data: relatedProducts, error: relatedError } = useProducts(product?.category_id || undefined);
  const addItem = useCart((state) => state.addItem);

  // Log errors for debugging
  if (productError) {
    console.error('Product hook error:', productError);
  }
  if (relatedError) {
    console.error('Related products hook error:', relatedError);
  }

  const handleAddToCart = () => {
    if (!product) return;
    if (product.stock <= 0) {
      toast.error('This item is currently out of stock');
      return;
    }
    
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      imageUrl: product.image_url || undefined,
    });
    toast.success(`${product.name} added to cart`);
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-32 mb-8" />
            <div className="grid md:grid-cols-2 gap-8">
              <div className="aspect-square bg-muted rounded-lg" />
              <div className="space-y-4">
                <div className="h-10 bg-muted rounded w-3/4" />
                <div className="h-6 bg-muted rounded w-1/4" />
                <div className="h-24 bg-muted rounded" />
                <div className="h-12 bg-muted rounded w-1/2" />
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!product || productError) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <span className="text-6xl mb-4 block">😕</span>
          <h1 className="font-display text-2xl font-bold text-foreground mb-4">
            {productError ? 'Error Loading Product' : 'Product Not Found'}
          </h1>
          <p className="text-muted-foreground mb-6">
            {productError ? 'There was an error loading this product. Please try again.' : 'The product you are looking for does not exist.'}
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/products">
              <Button>Browse Products</Button>
            </Link>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Refresh Page
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  const filteredRelated = relatedProducts?.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <Link
          to="/products"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Products
        </Link>

        {/* Product Details */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="aspect-square rounded-lg overflow-hidden bg-cream-dark">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-8xl opacity-30">🪔</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            {product.featured && (
              <span className="inline-flex items-center self-start px-3 py-1 text-sm font-medium bg-secondary text-secondary-foreground rounded mb-4">
                Featured Product
              </span>
            )}

            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-4 mb-6">
              <span className="font-display text-3xl font-bold text-primary">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.stock > 0 ? (
                <span className="text-sm text-green-600 flex items-center gap-1">
                  <Package className="h-4 w-4" />
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="text-sm text-destructive">Out of Stock</span>
              )}
            </div>

            {product.description && (
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {product.description}
              </p>
            )}

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center border border-border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="px-4 font-medium">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <Button
                size="lg"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="btn-gold flex-1 sm:flex-none"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
            </div>

            {/* Additional Info */}
            <div className="space-y-3 pt-6 border-t border-border">
              <div className="flex items-start gap-3">
                <span className="text-secondary text-xl">🚚</span>
                <div>
                  <p className="font-medium text-foreground">Free Shipping</p>
                  <p className="text-sm text-muted-foreground">On orders above ₹500</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-secondary text-xl">🙏</span>
                <div>
                  <p className="font-medium text-foreground">Blessed Quality</p>
                  <p className="text-sm text-muted-foreground">Authentic traditional items</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedError ? (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold text-foreground mb-8">
              Related Products
            </h2>
            <div className="text-center py-8 card-temple">
              <span className="text-6xl mb-4 block">🙏</span>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                Unable to Load Related Products
              </h3>
              <p className="text-muted-foreground">
                There was an error loading related products.
              </p>
            </div>
          </section>
        ) : filteredRelated && filteredRelated.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold text-foreground mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredRelated.map((p) => (
                <ProductCard
                  key={p.id}
                  id={p.id}
                  name={p.name}
                  description={p.description || undefined}
                  price={p.price}
                  imageUrl={p.image_url || undefined}
                  stock={p.stock}
                  featured={p.featured || false}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}