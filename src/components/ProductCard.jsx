import React from "react";

import { motion } from "framer-motion";

    function ProductCard({ item, onAddToCart }) {
    const formatRupiah = (price) => {
        return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        }).format(price);
    };

    const itemVariant = {
        hidden: { opacity: 0, y: 30 },
        show: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 50, damping: 20 },
        },
    };

    return (
        <motion.div
        variants={itemVariant}
        className="group bg-surface rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-500 flex flex-col h-full overflow-hidden relative border border-border"
        >
        {/* Image Container */}
        <div className="relative overflow-hidden h-64 w-full bg-background p-6 flex items-center justify-center">
            <motion.img
            whileHover={{ scale: 1.1, rotate: 2 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            src={item.image}
            alt={item.name}
            className="w-full h-full object-contain drop-shadow-xl"
            onError={(e) => {
                e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
            }}
            />
            {/* Quick Add Overlay */}
            <div className="absolute inset-0 bg-black/5 dark:bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>

        <div className="p-6 flex flex-col flex-grow relative bg-surface">
            <span className="text-[10px] font-semibold text-primary uppercase tracking-[0.2em] mb-3 bg-primary/10 w-fit px-2 py-1 rounded-full">
            {item.category}
            </span>
            <h3 className="text-xl font-bold text-text-primary leading-tight mb-2 line-clamp-1">
            {item.name}
            </h3>
            <p className="text-sm text-text-secondary line-clamp-2 mb-6 flex-grow font-normal leading-relaxed">
            {item.desc}
            </p>

            <div className="flex items-center justify-between mt-auto pt-6 border-t border-border">
            <span className="text-xl font-bold text-text-primary tracking-tight">
                {formatRupiah(item.price)}
            </span>
            <motion.button
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.05 }}
                className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-primary/30 flex items-center gap-2 transition-colors"
                onClick={() => onAddToCart(item)}
            >
                <span>Add</span>
                <span className="text-lg leading-none">+</span>
            </motion.button>
            </div>
        </div>
        </motion.div>
    );
    }

export default ProductCard;
