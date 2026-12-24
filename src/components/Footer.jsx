import Link from "next/link";
import { FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";

const socials = [
    { label: "Facebook", href: "https://facebook.com", Icon: FaFacebook },
    { label: "Instagram", href: "https://instagram.com", Icon: FaInstagram },
    { label: "X", href: "https://x.com", Icon: FaXTwitter },
];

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
                    <p>shorifhussainzibon@gmail.com</p>
                    <p>+880 1855511489</p>
                    <div className="mt-4 flex gap-3">
                        {socials.map(({ label, href, Icon }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-current/30 transition hover:bg-tomato hover:text-cream"
                            >
                                <Icon className="h-4 w-4" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
            <p className="border-t border-cream/20 p-4 text-center text-xs dark:border-crust/20">© 2026 PizzaHub</p>
        </footer>
    );
}