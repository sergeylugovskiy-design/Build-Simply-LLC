import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const services = [
    {
        title: "Bathroom Remodeling",
        description: "Transform your bathroom into a personal spa with our expert tile installation. From floor to ceiling, we handle it all.",
        image: "/images/service-bathroom.png",
    },
    {
        title: "Kitchen Backsplashes",
        description: "Add a splash of style to your kitchen. We install intricate patterns, subway tiles, and custom designs.",
        image: "/images/hero-bg.png", // Fallback/Reuse for now
    },
    {
        title: "Custom Showers",
        description: "Walk-in showers, steam showers, and tub surrounds. We ensure proper waterproofing and stunning finishes.",
        image: "/images/service-bathroom.png", // Reuse
    },
    {
        title: "Flooring",
        description: "Durable and beautiful tile flooring for any room. Ceramic, porcelain, natural stone, and wood-look tile.",
        image: "/images/hero-bg.png", // Reuse
    },
    {
        title: "Fireplaces",
        description: "Make your fireplace the focal point of the room with a custom tile or stone surround.",
        image: "/images/service-bathroom.png", // Reuse
    },
    {
        title: "Outdoor Patios",
        description: "Extend your living space outdoors with weather-resistant tile and stone installation.",
        image: "/images/hero-bg.png", // Reuse
    },
];

export function Services() {
    return (
        <section id="services" className="py-20 bg-muted/30">
            <div className="container">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
                        <p className="text-muted-foreground text-lg">
                            We offer a full range of tile installation services for residential and commercial projects.
                            No job is too big or too small.
                        </p>
                    </div>
                    <Button variant="outline" asChild>
                        <Link href="#contact">Get a Quote</Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group bg-card rounded-xl overflow-hidden border shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
                        >
                            <div className="relative h-64 w-full overflow-hidden">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                                <p className="text-muted-foreground mb-6 flex-grow">{service.description}</p>
                                <div className="flex items-center text-primary font-medium group-hover:translate-x-1 transition-transform">
                                    Learn more <ArrowRight className="ml-2 h-4 w-4" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
