import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Homeowner, Spokane",
        content: "Build Simply did an amazing job on our master bathroom. The attention to detail was incredible, and they finished on time. Highly recommend!",
        rating: 5,
    },
    {
        name: "Michael Chen",
        role: "Business Owner, Spokane Valley",
        content: "We hired them for our restaurant's kitchen and restrooms. Professional, clean, and top-quality work. The best tile installers in the area.",
        rating: 5,
    },
    {
        name: "Emily Davis",
        role: "Homeowner, Liberty Lake",
        content: "I am in love with my new kitchen backsplash! They helped me choose the perfect tile and the installation is flawless. Thank you!",
        rating: 5,
    },
];

export function Testimonials() {
    return (
        <section className="py-20 bg-background">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
                    <p className="text-muted-foreground text-lg">
                        We strive for excellence in every project. Read what our satisfied customers have to say about their experience with us.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-card p-8 rounded-xl shadow-sm border flex flex-col">
                            <div className="flex mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                                ))}
                            </div>
                            <p className="text-muted-foreground mb-6 flex-grow italic">"{testimonial.content}"</p>
                            <div>
                                <p className="font-bold">{testimonial.name}</p>
                                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
