"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Loader2, CheckCircle } from "lucide-react";

const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    projectType: z.string().optional(),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        console.log(data);
        setIsSubmitting(false);
        setIsSuccess(true);
        reset();
        setTimeout(() => setIsSuccess(false), 5000);
    };

    return (
        <section id="contact" className="py-20 bg-muted/30">
            <div className="container max-w-4xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Get a Free Quote</h2>
                        <p className="text-muted-foreground text-lg mb-8">
                            Ready to transform your space? Contact us today for a free consultation and estimate.
                        </p>

                        <div className="space-y-6">
                            <div>
                                <h3 className="font-semibold text-lg mb-2">Service Areas</h3>
                                <p className="text-muted-foreground">Spokane, Spokane Valley, Liberty Lake, Post Falls, Coeur d'Alene</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-2">Contact Info</h3>
                                <p className="text-muted-foreground">Phone: (509) 992-7447</p>
                                <p className="text-muted-foreground">Email: hello@safonovtile.com</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-2">Hours</h3>
                                <p className="text-muted-foreground">Mon - Fri: 8am - 6pm</p>
                                <p className="text-muted-foreground">Sat: By Appointment</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card p-8 rounded-xl shadow-sm border">
                        {isSuccess ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-12">
                                <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
                                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                                <p className="text-muted-foreground">Thank you for contacting us. We will get back to you shortly.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Name</Label>
                                    <Input id="name" placeholder="Your Name" {...register("name")} />
                                    {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" placeholder="your@email.com" {...register("email")} />
                                    {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input id="phone" type="tel" placeholder="(509) 992-7447" {...register("phone")} />
                                    {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="projectType">Project Type (Optional)</Label>
                                    <Input id="projectType" placeholder="e.g. Bathroom Remodel" {...register("projectType")} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="message">Message</Label>
                                    <Textarea
                                        id="message"
                                        placeholder="Tell us about your project..."
                                        className="min-h-[120px]"
                                        {...register("message")}
                                    />
                                    {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
                                </div>

                                <Button type="submit" className="w-full" disabled={isSubmitting}>
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                                        </>
                                    ) : (
                                        "Send Message"
                                    )}
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
