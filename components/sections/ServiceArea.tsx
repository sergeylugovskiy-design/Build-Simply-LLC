import { MapPin } from "lucide-react";

const areas = [
    "Spokane",
    "Spokane Valley",
    "Liberty Lake",
    "Cheney",
    "Post Falls",
    "Coeur d'Alene",
    "Airway Heights",
    "Medical Lake",
];

export function ServiceArea() {
    return (
        <section className="py-20 bg-primary text-primary-foreground">
            <div className="container text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Proudly Serving Spokane & Surrounding Areas</h2>
                <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-12">
                    We are local to Spokane, WA, but we are happy to travel to nearby communities to bring our expertise to your project.
                </p>

                <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                    {areas.map((area, index) => (
                        <div key={index} className="flex items-center gap-2 bg-white/10 px-6 py-3 rounded-full backdrop-blur-sm hover:bg-white/20 transition-colors">
                            <MapPin className="h-5 w-5" />
                            <span className="font-medium">{area}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
