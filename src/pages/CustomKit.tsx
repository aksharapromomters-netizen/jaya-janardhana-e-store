import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, ShoppingCart, ArrowRight, Package } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { useProducts } from '@/hooks/useProducts';
import { useCart } from '@/lib/cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

interface KitItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

export default function CustomKit() {
  const { data: products, isLoading, error } = useProducts();
  const [kitItems, setKitItems] = useState<KitItem[]>([]);
  const [search, setSearch] = useState('');
  const addItem = useCart((state) => state.addItem);

  // Log errors for debugging
  if (error) {
    console.error('CustomKit products hook error:', error);
  }

  const filteredProducts = products?.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) && p.stock > 0
  );

  const addToKit = (product: typeof products extends (infer U)[] ? U : never) => {
    const existing = kitItems.find((item) => item.productId === product.id);
    if (existing) {
      if (existing.quantity >= product.stock) {
        toast.error('Not enough stock available');
        return;
      }
      setKitItems(
        kitItems.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setKitItems([
        ...kitItems,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          imageUrl: product.image_url || undefined,
        },
      ]);
    }
    toast.success(`${product.name} added to kit`);
  };

  const updateKitQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setKitItems(kitItems.filter((item) => item.productId !== productId));
    } else {
      setKitItems(
        kitItems.map((item) =>
          item.productId === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const removeFromKit = (productId: string) => {
    setKitItems(kitItems.filter((item) => item.productId !== productId));
  };

  const kitTotal = kitItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addKitToCart = () => {
    if (kitItems.length === 0) {
      toast.error('Add at least one item to your kit');
      return;
    }

    addItem({
      productId: 'custom-kit-' + Date.now(),
      name: 'Custom Pooja Kit',
      price: kitTotal,
      quantity: 1,
      isCustomKit: true,
      kitItems: kitItems.map((item) => ({
        productId: item.productId,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
    });

    setKitItems([]);
    toast.success('Custom kit added to cart!');
  };

  return (
    <Layout>
      {/* Header */}
      <div className="bg-gradient-gold py-8">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground mb-2">
            Create Your Custom Pooja Kit
          </h1>
          <p className="text-secondary-foreground/80">
            Select items from our catalog and build your personalized pooja kit
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Product Selection */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Input
                placeholder="Search products to add..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="max-w-md"
              />
            </div>

            {isLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="card-temple animate-pulse">
                    <div className="aspect-square bg-muted" />
                    <div className="p-3 space-y-2">
                      <div className="h-4 bg-muted rounded w-3/4" />
                      <div className="h-4 bg-muted rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-12 card-temple">
                <span className="text-6xl mb-4 block">🙏</span>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  Unable to Load Products
                </h3>
                <p className="text-muted-foreground mb-4">
                  There was an error loading products. Please try again later.
                </p>
                <Button onClick={() => window.location.reload()}>
                  Refresh Page
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {filteredProducts?.map((product) => {
                  const inKit = kitItems.find((i) => i.productId === product.id);
                  return (
                    <div
                      key={product.id}
                      className={`card-temple overflow-hidden transition-all ${
                        inKit ? 'ring-2 ring-secondary' : ''
                      }`}
                    >
                      <div className="aspect-square bg-cream-dark relative">
                        {product.image_url ? (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-4xl opacity-30">🪔</span>
                          </div>
                        )}
                        {inKit && (
                          <div className="absolute top-2 right-2 bg-secondary text-secondary-foreground text-xs font-bold px-2 py-1 rounded">
                            × {inKit.quantity}
                          </div>
                        )}
                      </div>
                      <div className="p-3">
                        <h3 className="font-display text-sm font-semibold text-foreground line-clamp-1">
                          {product.name}
                        </h3>
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-display font-bold text-primary">
                            ₹{product.price}
                          </span>
                          <Button
                            size="sm"
                            variant={inKit ? 'secondary' : 'default'}
                            onClick={() => addToKit(product)}
                            className={inKit ? '' : 'btn-gold'}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Kit Summary */}
          <div className="lg:col-span-1">
            <div className="card-temple p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <Package className="h-5 w-5 text-secondary" />
                <h2 className="font-display text-xl font-bold text-foreground">
                  Your Kit
                </h2>
              </div>

              {kitItems.length === 0 ? (
                <p className="text-muted-foreground text-sm text-center py-8">
                  Add items from the left to build your kit
                </p>
              ) : (
                <>
                  <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                    {kitItems.map((item) => (
                      <div key={item.productId} className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded bg-cream-dark flex-shrink-0 overflow-hidden">
                          {item.imageUrl ? (
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <span className="text-lg opacity-30">🪔</span>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            ₹{item.price} each
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() =>
                              updateKitQuantity(item.productId, item.quantity - 1)
                            }
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="text-sm font-medium w-6 text-center">
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() =>
                              updateKitQuantity(item.productId, item.quantity + 1)
                            }
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-foreground">Kit Total</span>
                      <span className="font-display text-2xl font-bold text-primary">
                        ₹{kitTotal.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {kitItems.reduce((sum, i) => sum + i.quantity, 0)} items in kit
                    </p>
                  </div>

                  <Button
                    onClick={addKitToCart}
                    className="w-full btn-gold"
                    size="lg"
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add Kit to Cart
                  </Button>

                  <Button
                    variant="ghost"
                    className="w-full mt-2"
                    onClick={() => setKitItems([])}
                  >
                    Clear Kit
                  </Button>
                </>
              )}

              <Link
                to="/cart"
                className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary mt-4 transition-colors"
              >
                Go to Cart
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}