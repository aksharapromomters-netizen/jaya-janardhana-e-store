import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Truck, Shield, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/products/ProductCard';
import { useFeaturedProducts, useCategories } from '@/hooks/useProducts';

export default function Index() {
  const { data: featuredProducts, isLoading: productsLoading, error: productsError } = useFeaturedProducts();
  const { data: categories, isLoading: categoriesLoading, error: categoriesError } = useCategories();

  // Log errors for debugging without spamming logs
  if (productsError) {
    console.error('Products hook error:', productsError);
  }
  if (categoriesError) {
    console.error('Categories hook error:', categoriesError);
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-maroon text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 mandala-pattern opacity-20" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 text-secondary mb-6">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Traditional Pooja Essentials</span>
            </div>
            
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Bring Divine Blessings to Your Home
            </h1>
            
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Discover authentic pooja items, sacred murtis, and traditional worship essentials. 
              Each product blessed with devotion and crafted with care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <Button size="lg" className="btn-gold w-full sm:w-auto">
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/custom-kit">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 w-full sm:w-auto">
                  Create Custom Kit
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full">
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="hsl(var(--background))"
            />
          </svg>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: 'Free Shipping', desc: 'On orders above ₹500' },
              { icon: Shield, title: 'Quality Assured', desc: 'Authentic products' },
              { icon: Heart, title: 'Blessed Items', desc: 'With devotion' },
              { icon: Sparkles, title: 'Custom Kits', desc: 'Build your own' },
            ].map((feature, i) => (
              <div key={i} className="text-center p-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-3">
                  <feature.icon className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-display font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {(categoriesLoading || categoriesError) ? (
        <section className="py-16 bg-cream-dark">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Shop by Category
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Explore our collection of sacred items organized for your convenience
              </p>
            </div>
            
            {categoriesLoading ? (
              <div className="flex justify-center">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full max-w-6xl">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="card-temple p-6 text-center animate-pulse flex flex-col items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-3" />
                      <div className="h-4 bg-muted rounded w-3/4" />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 card-temple">
                <span className="text-6xl mb-4 block">🪔</span>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  Categories Loading Issue
                </h3>
                <p className="text-muted-foreground">
                  Unable to load categories. Please refresh the page or try again later.
                </p>
              </div>
            )}
          </div>
        </section>
      ) : (
        categories && categories.length > 0 && (
          <section className="py-16 bg-cream-dark">
            <div className="container mx-auto px-4">
              <div className="mb-12 text-center">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Shop by Category
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Explore our collection of sacred items organized for your convenience
                </p>
              </div>
              
              <div className="flex justify-center">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full max-w-6xl">
                  {categories.map((category) => (
                    <Link
                      key={category.id}
                      to={`/products?category=${category.id}`}
                      className="card-temple p-6 text-center hover:shadow-elevated transition-all flex flex-col items-center justify-center"
                    >
                      <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )
      )}

      {/* Featured Products */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                Featured Products
              </h2>
              <p className="text-muted-foreground">
                Our most loved and blessed items
              </p>
            </div>
            <Link to="/products">
              <Button variant="outline">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          {productsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="card-temple animate-pulse">
                  <div className="aspect-square bg-muted" />
                  <div className="p-4 space-y-3">
                    <div className="h-5 bg-muted rounded w-3/4" />
                    <div className="h-4 bg-muted rounded w-1/2" />
                    <div className="h-8 bg-muted rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : productsError ? (
            <div className="text-center py-12 card-temple">
              <span className="text-6xl mb-4 block">🪔</span>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                Products Unavailable
              </h3>
              <p className="text-muted-foreground">
                Unable to load products. Please refresh the page or try again later.
              </p>
            </div>
          ) : featuredProducts && featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  description={product.description || undefined}
                  price={product.price}
                  imageUrl={product.image_url || undefined}
                  stock={product.stock}
                  featured={product.featured || false}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 card-temple">
              <span className="text-6xl mb-4 block">🪔</span>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                Products Coming Soon
              </h3>
              <p className="text-muted-foreground">
                We're preparing our divine collection. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-gold">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground mb-4">
            Create Your Custom Pooja Kit
          </h2>
          <p className="text-secondary-foreground/80 max-w-2xl mx-auto mb-8">
            Can't find the perfect kit? Build your own! Select items from our catalog 
            and we'll package them beautifully for your worship.
          </p>
          <Link to="/custom-kit">
            <Button size="lg" className="btn-maroon">
              Start Building
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}