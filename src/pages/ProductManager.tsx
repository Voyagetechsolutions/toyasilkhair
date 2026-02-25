import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useInventory } from '@/contexts/InventoryContext';
import { toast } from 'sonner';
import { Plus, Edit, Trash2, Image as ImageIcon, ArrowLeft, X } from 'lucide-react';
import ProductEditModal from '@/components/ProductEditModal';
import DeleteConfirmDialog from '@/components/DeleteConfirmDialog';

interface LengthVariant {
    length: string;
    price: string;
}

const ProductManager = () => {
    const { state, addProduct, deleteProduct } = useInventory();
    const navigate = useNavigate();
    const [isAddingProduct, setIsAddingProduct] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);
    const [deletingProduct, setDeletingProduct] = useState<any>(null);
    const [imagePreview, setImagePreview] = useState<string>('');

    const [formData, setFormData] = useState({
        name: '',
        sku: '',
        category: 'water-wave',
        texture: '',
        description: '',
        image: '',
    });

    const [lengthVariants, setLengthVariants] = useState<LengthVariant[]>([
        { length: '', price: '' }
    ]);

    const categories = [
        { value: 'water-wave', label: 'Water Wave' },
        { value: 'straight', label: 'Straight' },
        { value: 'bob', label: 'Bob' },
        { value: 'curly', label: 'Curly' },
        { value: 'pixie', label: 'Pixie' },
        { value: 'fringe', label: 'Fringe' },
    ];

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                toast.error('Image size should be less than 5MB');
                return;
            }

            if (!file.type.startsWith('image/')) {
                toast.error('Please upload an image file');
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                setImagePreview(base64String);
                setFormData({ ...formData, image: base64String });
            };
            reader.readAsDataURL(file);
        }
    };

    const addLengthVariant = () => {
        setLengthVariants([...lengthVariants, { length: '', price: '' }]);
    };

    const removeLengthVariant = (index: number) => {
        if (lengthVariants.length > 1) {
            setLengthVariants(lengthVariants.filter((_, i) => i !== index));
        }
    };

    const updateLengthVariant = (index: number, field: keyof LengthVariant, value: string) => {
        const updated = [...lengthVariants];
        updated[index][field] = value;
        setLengthVariants(updated);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.image) {
            toast.error('Please upload a product image');
            return;
        }

        // Validate all variants have required fields
        const invalidVariants = lengthVariants.filter(v => !v.length || !v.price);
        if (invalidVariants.length > 0) {
            toast.error('Please fill in all length variant details (length and price are required)');
            return;
        }

        // Create a product for each length variant
        let addedCount = 0;
        lengthVariants.forEach((variant, index) => {
            const variantSku = lengthVariants.length > 1
                ? `${formData.sku}-${variant.length.replace(/\s+/g, '')}`
                : formData.sku;

            const newProduct = {
                name: formData.name,
                price: parseFloat(variant.price),
                cost: 0,
                stock: 999,
                sku: variantSku,
                category: formData.category,
                texture: formData.texture,
                length: variant.length,
                description: formData.description,
                image: formData.image,
                isActive: true,
            };

            addProduct(newProduct);
            addedCount++;
        });

        toast.success(`${addedCount} product variant${addedCount > 1 ? 's' : ''} added successfully!`);

        // Reset form
        setFormData({
            name: '',
            sku: '',
            category: 'water-wave',
            texture: '',
            description: '',
            image: '',
        });
        setLengthVariants([{ length: '', price: '' }]);
        setImagePreview('');
        setIsAddingProduct(false);
    };

    const handleDelete = () => {
        if (deletingProduct) {
            deleteProduct(deletingProduct.id);
            toast.success('Product deleted successfully!');
            setDeletingProduct(null);
        }
    };

    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <div className="container mx-auto px-4 pt-32 pb-16">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <Button
                            variant="ghost"
                            onClick={() => navigate('/')}
                            className="mb-4"
                        >
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Back to Home
                        </Button>
                        <h1 className="text-3xl font-serif font-bold">Product Manager</h1>
                        <p className="text-muted-foreground">Add and manage your product catalog with length variants</p>
                    </div>
                    <Button
                        onClick={() => setIsAddingProduct(!isAddingProduct)}
                        variant="gold"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        {isAddingProduct ? 'Cancel' : 'Add Product'}
                    </Button>
                </div>

                {/* Add Product Form */}
                {isAddingProduct && (
                    <Card className="mb-8">
                        <CardHeader>
                            <CardTitle>Add New Product</CardTitle>
                            <p className="text-sm text-muted-foreground">Add multiple length options with different prices for the same product</p>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Basic Product Info */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Image Upload */}
                                    <div className="md:col-span-2">
                                        <Label htmlFor="image">Product Image</Label>
                                        <div className="mt-2 flex items-center gap-4">
                                            <div className="w-32 h-32 border-2 border-dashed border-border rounded-lg flex items-center justify-center overflow-hidden bg-secondary/30">
                                                {imagePreview ? (
                                                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                                ) : (
                                                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <Input
                                                    id="image"
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleImageUpload}
                                                    className="cursor-pointer"
                                                />
                                                <p className="text-xs text-muted-foreground mt-2">
                                                    Upload a product image (max 5MB, JPG, PNG, or WebP)
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Product Name */}
                                    <div>
                                        <Label htmlFor="name">Product Name</Label>
                                        <Input
                                            id="name"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="e.g., Luxe Water Wave"
                                            required
                                        />
                                    </div>

                                    {/* Base SKU */}
                                    <div>
                                        <Label htmlFor="sku">Base SKU</Label>
                                        <Input
                                            id="sku"
                                            value={formData.sku}
                                            onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                                            placeholder="e.g., LWW-001"
                                            required
                                        />
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Length will be added automatically (e.g., LWW-001-22in)
                                        </p>
                                    </div>

                                    {/* Category */}
                                    <div>
                                        <Label htmlFor="category">Category</Label>
                                        <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {categories.map((cat) => (
                                                    <SelectItem key={cat.value} value={cat.value}>
                                                        {cat.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    {/* Texture */}
                                    <div>
                                        <Label htmlFor="texture">Texture</Label>
                                        <Input
                                            id="texture"
                                            value={formData.texture}
                                            onChange={(e) => setFormData({ ...formData, texture: e.target.value })}
                                            placeholder="e.g., Water Wave"
                                            required
                                        />
                                    </div>

                                    {/* Description */}
                                    <div className="md:col-span-2">
                                        <Label htmlFor="description">Description</Label>
                                        <Textarea
                                            id="description"
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            placeholder="Describe the product features and benefits..."
                                            rows={3}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Length Variants Section */}
                                <div className="border-t pt-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <div>
                                            <h3 className="text-lg font-semibold">Length Variants & Pricing</h3>
                                            <p className="text-sm text-muted-foreground">Add different lengths with their respective prices</p>
                                        </div>
                                        <Button type="button" onClick={addLengthVariant} variant="outline" size="sm">
                                            <Plus className="h-4 w-4 mr-1" />
                                            Add Length
                                        </Button>
                                    </div>

                                    <div className="space-y-4">
                                        {lengthVariants.map((variant, index) => (
                                            <Card key={index} className="bg-secondary/30">
                                                <CardContent className="pt-6">
                                                    <div className="flex items-start gap-4">
                                                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                                                            <div>
                                                                <Label htmlFor={`length-${index}`}>Length</Label>
                                                                <Input
                                                                    id={`length-${index}`}
                                                                    value={variant.length}
                                                                    onChange={(e) => updateLengthVariant(index, 'length', e.target.value)}
                                                                    placeholder="e.g., 22 inches"
                                                                    required
                                                                />
                                                            </div>
                                                            <div>
                                                                <Label htmlFor={`price-${index}`}>Price ($)</Label>
                                                                <Input
                                                                    id={`price-${index}`}
                                                                    type="number"
                                                                    step="0.01"
                                                                    value={variant.price}
                                                                    onChange={(e) => updateLengthVariant(index, 'price', e.target.value)}
                                                                    placeholder="299.00"
                                                                    required
                                                                />
                                                            </div>
                                                        </div>
                                                        {lengthVariants.length > 1 && (
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon"
                                                                onClick={() => removeLengthVariant(index)}
                                                                className="mt-6"
                                                            >
                                                                <X className="h-4 w-4" />
                                                            </Button>
                                                        )}
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>

                                <Button type="submit" variant="gold" size="lg" className="w-full">
                                    Add Product with {lengthVariants.length} Variant{lengthVariants.length > 1 ? 's' : ''}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {/* Products List */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {state.products.map((product) => (
                        <Card key={product.id}>
                            <CardContent className="p-4">
                                <div className="aspect-square overflow-hidden rounded-lg mb-4">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                                <div className="flex gap-2 mb-2">
                                    <span className="text-xs bg-secondary px-2 py-1 rounded-full">
                                        {product.texture}
                                    </span>
                                    <span className="text-xs bg-secondary px-2 py-1 rounded-full">
                                        {product.length}
                                    </span>
                                </div>
                                <div className="mb-2">
                                    <span className="text-primary font-bold text-xl">${product.price}</span>
                                </div>
                                <div className="text-xs text-muted-foreground mb-4">SKU: {product.sku}</div>
                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="flex-1"
                                        onClick={() => setEditingProduct(product)}
                                    >
                                        <Edit className="h-4 w-4 mr-1" />
                                        Edit
                                    </Button>
                                    <Button
                                        variant="destructive"
                                        size="sm"
                                        onClick={() => setDeletingProduct(product)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {state.products.length === 0 && !isAddingProduct && (
                    <div className="text-center py-16">
                        <ImageIcon className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                        <h3 className="text-xl font-semibold mb-2">No products yet</h3>
                        <p className="text-muted-foreground mb-6">Start by adding your first product with length variants</p>
                        <Button onClick={() => setIsAddingProduct(true)} variant="gold">
                            <Plus className="h-4 w-4 mr-2" />
                            Add Your First Product
                        </Button>
                    </div>
                )}
            </div>

            {/* Edit Modal */}
            {editingProduct && (
                <ProductEditModal
                    product={editingProduct}
                    onClose={() => setEditingProduct(null)}
                />
            )}

            {/* Delete Confirmation */}
            <DeleteConfirmDialog
                product={deletingProduct}
                isOpen={!!deletingProduct}
                onClose={() => setDeletingProduct(null)}
                onConfirm={handleDelete}
            />

            <Footer />
        </main>
    );
};

export default ProductManager;
