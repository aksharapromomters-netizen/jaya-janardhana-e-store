import { Link } from 'react-router-dom';
import { ShoppingCart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart';
import { toast } from 'sonner';

interface ProductCardProps {
  id: string;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  stock: number;
  featured?: boolean;
}

export function ProductCard({
  id,
  name,
  description,
  price,
  imageUrl,
  stock,
  featured,
}: ProductCardProps) {
  const addItem = useCart((state) => state.addItem);

  const handleAddToCart = () => {
    if (stock <= 0) {
      toast.error('This item is currently out of stock');
      return;
    }
    
    addItem({
      productId: id,
      name,
      price,
      quantity: 1,
      imageUrl,
    });
    toast.success(`${name} added to cart`);
  };

  return (
    <div className="group card-temple overflow-hidden hover:shadow-elevated transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-cream-dark">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-6xl opacity-30">🪔</span>
          </div>
        )}
        
        {featured && (
          <span className="absolute top-2 left-2 px-2 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded">
            Featured
          </span>
        )}
        
        {stock <= 0 && (
          <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
            <span className="px-3 py-1 bg-background text-foreground text-sm font-medium rounded">
              Out of Stock
            </span>
          </div>
        )}

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
          <Link to={`/products/${id}`}>
            <Button size="sm" variant="secondary" className="shadow-lg">
              <Eye className="h-4 w-4 mr-1" />
              View
            </Button>
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <Link to={`/products/${id}`}>
          <h3 className="font-display text-lg font-semibold text-foreground hover:text-primary transition-colors line-clamp-1">
            {name}
          </h3>
        </Link>
        
        {description && (
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
        )}

        <div className="mt-3 flex items-center justify-between">
          <span className="font-display text-xl font-bold text-primary">
            ₹{price.toLocaleString('en-IN')}
          </span>
          
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={stock <= 0}
            className="btn-gold"
          >
            <ShoppingCart className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>

        {stock > 0 && stock <= 5 && (
          <p className="mt-2 text-xs text-accent font-medium">
            Only {stock} left in stock!
          </p>
        )}
      </div>
    </div>
  );
}
