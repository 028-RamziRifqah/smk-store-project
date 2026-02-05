import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { motion, AnimatePresence } from "framer-motion";

function CartSidebar({
    isOpen,
    closeCart,
    cartItems = [],
    updateQty,
    removeItem,
    clearCart,
    }) {
    const [view, setView] = useState("cart");

    const totalPrice = cartItems.reduce(
        (total, item) => total + (item.price || 0) * (item.qty || 0),
        0,
    );

    const formatRupiah = (num) => {
        return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        }).format(num);
    };

    const handleCloseSidebar = () => {
        setView("cart");
        closeCart();
    };

    const handleFinishTransaction = () => {
        if (clearCart) clearCart();
        handleCloseSidebar();
    };

    return (
        <AnimatePresence>
        {isOpen && (
            <>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleCloseSidebar}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
            />

            <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 400, damping: 40 }}
                className="fixed top-0 right-0 h-full w-full sm:w-[480px] bg-surface dark:bg-surface/95 dark:backdrop-blur-xl shadow-2xl z-[70] flex flex-col border-l border-border"
            >
                <div className="p-6 border-b border-border flex justify-between items-center bg-surface/40">
                <h2 className="text-xl font-bold text-text-primary tracking-tight flex items-center gap-2">
                    {view === "cart" && "🛒 Keranjang Belanja"}
                    {view === "qr" && "💳 Pembayaran QRIS"}
                    {view === "struk" && "✅ Transaksi Berhasil"}
                </h2>
                <button
                    onClick={handleCloseSidebar}
                    className="p-2 rounded-full hover:bg-surface-hover transition-colors text-text-secondary hover:text-text-primary"
                >
                    ✕
                </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
                {view === "cart" && (
                    <>
                    {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-text-secondary">
                        <motion.span
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-6xl mb-4 grayscale opacity-50"
                        >
                            🛍️
                        </motion.span>
                        <p className="font-medium">
                            Keranjang kamu masih kosong.
                        </p>
                        <p className="text-sm">Yuk mulai belanja!</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                        <AnimatePresence mode="popLayout">
                            {cartItems.map((item) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{
                                opacity: 0,
                                scale: 0.9,
                                transition: { duration: 0.2 },
                                }}
                                key={item.id}
                                className="flex gap-4 p-4 rounded-2xl bg-surface border border-border shadow-sm hover:shadow-md transition-shadow group relative"
                            >
                                <img
                                src={item.image}
                                alt={item.name}
                                className="w-20 h-20 rounded-xl object-cover bg-background"
                                />
                                <div className="flex-1 flex flex-col justify-center">
                                <h4 className="font-bold text-text-primary line-clamp-1 text-lg leading-tight">
                                    {item.name}
                                </h4>
                                <p className="text-sm text-text-secondary font-medium mt-1">
                                    {formatRupiah(item.price)}
                                </p>
                                </div>

                                <div className="flex flex-col items-end justify-between py-1">
                                <button
                                    onClick={() => removeItem(item.id)}
                                    className="text-text-secondary hover:text-red-500 transition-colors p-1"
                                    title="Hapus item"
                                >
                                    <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                    />
                                    </svg>
                                </button>

                                <div className="flex items-center gap-2 bg-background p-1 rounded-lg">
                                    <button
                                    onClick={() => updateQty(item.id, -1)}
                                    className="w-7 h-7 flex items-center justify-center bg-surface text-text-secondary hover:text-primary font-bold rounded-md shadow-sm border border-border active:scale-95 transition-all"
                                    >
                                    -
                                    </button>
                                    <span className="text-sm font-bold w-6 text-center text-text-primary">
                                    {item.qty}
                                    </span>
                                    <button
                                    onClick={() => updateQty(item.id, 1)}
                                    className="w-7 h-7 flex items-center justify-center bg-surface text-text-primary hover:bg-primary hover:text-white font-bold rounded-md shadow-sm active:scale-95 transition-all border border-border"
                                    >
                                    +
                                    </button>
                                </div>
                                </div>
                            </motion.div>
                            ))}
                        </AnimatePresence>
                        </div>
                    )}
                    </>
                )}

                {view === "qr" && (
                    <div className="flex flex-col items-center justify-center h-full space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="p-4 bg-white rounded-2xl shadow-lg border border-border relative">
                        <QRCodeCanvas
                        value={`PAYMENT-SMK-STORE-${totalPrice}`}
                        size={200}
                        />
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-12 h-12 bg-white rounded-full p-1 shadow-sm">
                            <span className="flex items-center justify-center w-full h-full bg-primary rounded-full text-white text-xs font-bold">
                            SMK
                            </span>
                        </div>
                        </div>
                    </div>
                    <div className="text-center">
                        <p className="text-text-secondary mb-1 font-medium">
                        Total Pembayaran
                        </p>
                        <h3 className="text-3xl font-black text-primary tracking-tight">
                        {formatRupiah(totalPrice)}
                        </h3>
                    </div>
                    <div className="p-4 bg-primary/10 text-primary text-sm rounded-xl max-w-xs text-center font-medium">
                        Scan QR di atas untuk menyelesaikan pembayaran otomatis.
                    </div>
                    </div>
                )}

                {view === "struk" && (
                    <div className="bg-surface border border-border p-8 rounded-2xl relative font-mono text-sm shadow-xl shadow-black/5 animate-in zoom-in-95 duration-500">
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white shadow-lg ring-4 ring-surface">
                        <motion.svg
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                            type: "spring",
                            stiffness: 200,
                            delay: 0.2,
                        }}
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                        >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                        />
                        </motion.svg>
                    </div>

                    <div className="text-center mb-8 mt-6">
                        <h3 className="font-black text-xl text-text-primary tracking-tight">
                        TRANSAKSI BERHASIL
                        </h3>
                        <p className="text-text-secondary text-xs mt-1">
                        ID:{" "}
                        {Math.random().toString(36).substr(2, 9).toUpperCase()}
                        </p>
                    </div>

                    <div className="space-y-3 mb-6 border-b border-dashed border-border pb-6">
                        {cartItems.map((item) => (
                        <div
                            key={item.id}
                            className="flex justify-between items-center"
                        >
                            <div className="flex items-center gap-2">
                            <span className="font-bold text-text-primary">
                                x{item.qty}
                            </span>
                            <span className="text-text-secondary truncate max-w-[150px]">
                                {item.name}
                            </span>
                            </div>
                            <span className="font-bold text-text-primary">
                            {formatRupiah(item.price * item.qty)}
                            </span>
                        </div>
                        ))}
                    </div>

                    <div className="flex justify-between items-center text-lg font-black text-text-primary">
                        <span>TOTAL</span>
                        <span>{formatRupiah(totalPrice)}</span>
                    </div>

                    <div className="mt-8">
                        <button
                        onClick={handleFinishTransaction}
                        className="w-full bg-text-primary text-background py-3 rounded-xl hover:opacity-90 transition font-sans font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
                        >
                        Selesai & Tutup
                        </button>
                        <p className="text-center text-[10px] text-text-secondary mt-4">
                        Terima kasih telah berbelanja di SMK Store
                        </p>
                    </div>
                    </div>
                )}
                </div>

                {view === "cart" && cartItems.length > 0 && (
                <div className="p-6 border-t border-border bg-surface/50 backdrop-blur-sm">
                    <div className="flex justify-between items-center mb-4">
                    <span className="text-text-secondary font-medium">
                        Total Tagihan
                    </span>
                    <span className="text-2xl font-bold text-text-primary tracking-tight">
                        {formatRupiah(totalPrice)}
                    </span>
                    </div>
                    <button
                    onClick={() => setView("qr")}
                    className="w-full bg-primary text-white py-3.5 rounded-xl font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 transition-all active:scale-95"
                    >
                    Bayar Sekarang
                    </button>
                </div>
                )}

                {view === "qr" && (
                <div className="p-6 border-t border-border bg-surface/50 backdrop-blur-sm">
                    <button
                    onClick={() => setView("struk")}
                    className="w-full bg-accent text-white py-3.5 rounded-xl font-bold shadow-lg shadow-accent/30 hover:shadow-accent/50 hover:-translate-y-1 transition-all active:scale-95"
                    >
                    Konfirmasi Pembayaran
                    </button>
                </div>
                )}
            </motion.div>
            </>
        )}
        </AnimatePresence>
    );
    }

export default CartSidebar;
