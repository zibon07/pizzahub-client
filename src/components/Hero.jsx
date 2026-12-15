"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import PizzaIllustration from "./PizzaIllustration";

const categories = ["Classic Pizzas", "Vegetarian Pizzas", "Meat Lovers", "Specialty / Gourmet Pizzas"];

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-cream">
            <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cheese/40 blur-3xl" />
            <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="rounded-full border-2 border-dashed border-tomato px-3 py-1 text-xs font-bold text-tomato">
                        Fresh from local ovens
                    </span>
                    <h1 className="mt-5 font-display text-5xl font-extrabold leading-[1.05] text-crust sm:text-6xl">
                        Slice into something <span className="text-tomato underline decoration-cheese decoration-4 underline-offset-8">local</span>.
                    </h1>
                    <p className="mt-5 max-w-md text-crust/80">
                        Neighborhood pizzerias, one easy menu. Pick a craving and we&apos;ll bring it hot to your door.
                    </p>
                    <Link href="/menu" className="mt-8 inline-block rounded-full bg-tomato px-8 py-3 font-semibold text-cream shadow-lg transition hover:-translate-y-0.5 hover:bg-crust">
                        Explore Pizza Menu
                    </Link>
                    <div className="mt-8 flex flex-wrap gap-2">
                        {categories.map((c) => (
                            <Link key={c} href={`/menu?category=${encodeURIComponent(c)}`} className="rounded-full border border-crust/20 px-3 py-1 text-sm transition hover:border-tomato hover:text-tomato">
                                {c}
                            </Link>
                        ))}
                    </div>
                </motion.div>

                <div className="relative mx-auto w-full max-w-md">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                        className="drop-shadow-2xl"
                    >
                        <PizzaIllustration className="h-full w-full" />
                    </motion.div>
                    <div className="absolute -left-2 bottom-10 -rotate-6 rounded-2xl bg-crust px-4 py-3 text-sm font-bold text-cream shadow-xl">
                        Order in 3 taps
                    </div>
                </div>
            </div>
        </section>
    );
}