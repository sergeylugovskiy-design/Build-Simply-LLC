import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero-bg.png"
                    alt="Luxury bathroom with marble tile"
                    fill
                    className="object-cover"
                    priority
                    quality={90}
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Content */}
            <div className="container relative z-10 text-center text-white px-4 animate-in fade-in zoom-in duration-1000">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 drop-shadow-md">
                    Elevate Your Space with <br className="hidden md:block" />
                    <span className="text-primary-foreground">Expert Tile Installation</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 drop-shadow-sm">
                    Serving Spokane and surrounding areas with precision, quality, and artistry.
                    From custom showers to grand entryways, we bring your vision to life.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="text-lg px-8 py-6" asChild>
                        <Link href="#contact">Get a Free Quote</Link>
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        className="text-lg px-8 py-6 bg-transparent text-white border-white hover:bg-white hover:text-black transition-colors"
                        asChild
                    >
                        <Link href="#portfolio">View Portfolio</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
