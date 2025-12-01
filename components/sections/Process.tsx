import { ClipboardList, Hammer, MessageSquare, Search } from "lucide-react";

const steps = [
    {
        icon: MessageSquare,
        title: "1. Consultation",
        description: "We meet to discuss your vision, needs, and budget. We listen carefully to understand your goals.",
    },
    {
        icon: ClipboardList,
        title: "2. Design & Estimate",
        description: "We provide a detailed proposal and help you select the perfect materials for your project.",
    },
    {
        icon: Hammer,
        title: "3. Installation",
        description: "Our skilled team executes the work with precision, keeping your home clean and minimizing disruption.",
    },
    {
        icon: Search,
        title: "4. Final Walkthrough",
        description: "We inspect the work together to ensure every detail meets our high standards and your satisfaction.",
    },
];

export function Process() {
    return (
        <section id="process" className="py-20 bg-muted/30">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Process</h2>
                    <p className="text-muted-foreground text-lg">
                        We make the tile installation process smooth and stress-free. Here is what you can expect when you work with us.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-border -z-10 translate-y-4" />

                    {steps.map((step, index) => (
                        <div key={index} className="relative flex flex-col items-center text-center">
                            <div className="w-16 h-16 rounded-full bg-background border-2 border-primary flex items-center justify-center mb-6 shadow-sm z-10">
                                <step.icon className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                            <p className="text-muted-foreground">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
