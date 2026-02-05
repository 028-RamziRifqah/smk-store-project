import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "./ProductCard";

function ProductList({ products, onAddToCart }) {
    if (products.length === 0) {
        return (
        <p style={{ textAlign: "center" }} className="text-text-secondary">
            Belum ada produk yang dijual.
        </p>
        );
    }

    const container = {
        hidden: { opacity: 0 },
        show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
        },
    };

    return (
        <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full"
        >
        {products.map((item) => (
            <ProductCard key={item.id} item={item} onAddToCart={onAddToCart} />
        ))}
        </motion.div>
    );
}

export default ProductList;
