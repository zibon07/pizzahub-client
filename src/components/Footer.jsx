import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-crust text-cream dark:bg-white dark:text-crust">
            <div className="mx-auto grid max-w-6xl gap-8 p-8 sm:grid-cols-3">
                <div>
                    <h2 className="text-xl font-bold text-cheese">PizzaHub</h2>
                    <p className="mt-2 text-sm">Local pizza shops, delivered to your door.</p>
                </div>
                <div className="flex flex-col gap-2 text-sm">
                    <Link href="/">Home</Link>
                    <Link href="/menu">Browse Menu</Link>
                </div>
                <div className="text-sm">
                    <p>hello@pizzahub.example</p>
                    <p className="mt-2">Facebook · Instagram · X</p>
                </div>
            </div>
            <p className="border-t border-cream/20 p-4 text-center text-xs dark:border-crust/20">© 2026 PizzaHub</p>
        </footer>
    );
}