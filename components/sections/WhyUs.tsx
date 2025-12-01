import { Award, CheckCircle, Clock, Shield } from "lucide-react";

const features = [
    {
        icon: Award,
        title: "Quality Craftsmanship",
        description: "We take pride in every detail, ensuring flawless installation and lasting beauty for your home.",
    },
    {
        icon: Shield,
        title: "Licensed & Insured",
        description: "Peace of mind knowing your project is handled by fully qualified and protected professionals.",
    },
    {
        icon: Clock,
        title: "On-Time Completion",
        description: "We respect your time and schedule, delivering projects efficiently without compromising quality.",
    },
    {
        icon: CheckCircle,
        title: "Satisfaction Guaranteed",
        description: "Your satisfaction is our priority. We work with you until the vision is perfectly realized.",
    },
];

export function WhyUs() {
    return (
        <section id="why-us" className="py-20 bg-background">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Build Simply?</h2>
                    <p className="text-muted-foreground text-lg">
                        We bring years of experience and a passion for perfection to every project.
                        Here is what sets us apart from the competition.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-card p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow flex flex-col items-center text-center group"
                        >
                            <div className="p-4 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition-colors">
                                <feature.icon className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
