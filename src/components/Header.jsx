    import { motion } from "framer-motion";

    function Header({ cartCount, onOpenCart, darkMode, toggleTheme }) {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 dark:bg-surface/80 backdrop-blur-xl border-b border-border shadow-sm transition-colors duration-300">
        <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
            <div className="group flex items-center gap-2 cursor-pointer">
            <span className="text-2xl group-hover:rotate-12 transition-transform duration-300 inline-block">
                ⚡
            </span>
            <div className="text-2xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                SMK Store
            </div>
            </div>

            <div className="flex items-center gap-4">
            <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-text-secondary hover:bg-surface-hover transition-colors"
            >
                {darkMode ? "☀️" : "🌙"}
            </button>

            <button
                className="relative p-3 rounded-full hover:bg-surface-hover text-text-primary transition-all duration-200 group active:scale-95"
                onClick={onOpenCart}
                aria-label="Open cart"
            >
                <span className="text-2xl group-hover:scale-110 transition-transform block drop-shadow-sm">
                🛒
                </span>
                {cartCount > 0 && (
                <span className="absolute -top-0 -right-0 bg-primary text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-surface shadow-md animate-bounce">
                    {cartCount}
                </span>
                )}
            </button>
            </div>
        </div>
        </nav>
    );
    }

    export default Header;
