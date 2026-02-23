type Product = {
    id: number;
    name: string;
    price: number;
    category: string;
    inStock: boolean;
};

const products: Product[] = [
    {
        id: 1,
        name: 'iPhone 15',
        price: 5999.0,
        category: 'Eletrônicos',
        inStock: true,
    },
    {
        id: 2,
        name: 'Cabo HDMI',
        price: 39.9,
        category: 'Eletrônicos',
        inStock: false,
    },
        {
        id: 3,
        name: 'Tênis Running Pro',
        price: 349.9,
        category: 'Esportes',
        inStock: true,
    },
        {
        id: 4,
        name: 'Mochila Urbana',
        price: 189.9,
        category: 'Acessórios',
        inStock: false,
    },
    {
        id: 5,
        name: 'Fone Bluetooth',
        price: 229.9,
        category: 'Eletrônicos',
        inStock: true,
    },

]

const showProduct = (product: Product): string => {
    const formatPrice = product.price.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });

    const status = product.inStock ? '✅ disponível' : '❌ indisponível'

    return `[${product.category}] ${product.name} - ${formatPrice} ${status}`;
}

console.log('=== Catálogo de Produtos ===');
for (const product of products) {
    console.log(showProduct(product))
}
