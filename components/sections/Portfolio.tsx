import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const projects = [
    {
        title: "Modern Master Bath",
        category: "Bathroom",
        image: "/images/service-bathroom.png",
    },
    {
        title: "Luxury Kitchen Backsplash",
        category: "Kitchen",
        image: "/images/hero-bg.png",
    },
    {
        title: "Custom Walk-in Shower",
        category: "Bathroom",
        image: "/images/service-bathroom.png",
    },
    {
        title: "Porcelain Flooring",
        category: "Flooring",
        image: "/images/hero-bg.png",
    },
    {
        title: "Fireplace Surround",
        category: "Living Room",
        image: "/images/service-bathroom.png",
    },
    {
        title: "Outdoor Patio",
        category: "Outdoor",
        image: "/images/hero-bg.png",
    },
];

export function Portfolio() {
    return (
        <section id="portfolio" className="py-20 bg-background">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Portfolio</h2>
                    <p className="text-muted-foreground text-lg">
                        Browse through our recent projects to see the quality and attention to detail we bring to every job.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group relative h-80 rounded-xl overflow-hidden cursor-pointer"
                        >
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4 text-center">
                                <h3 className="text-xl font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{project.title}</h3>
                                <p className="text-sm font-medium translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{project.category}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <Button size="lg" variant="outline" asChild>
                        <Link href="#contact">Start Your Project</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
