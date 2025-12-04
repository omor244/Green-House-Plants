import React from 'react';
// Updated icons to reflect plant management actions
import { PlusCircle, Droplet, ClipboardList, Activity, Mail } from 'lucide-react';

const HowToUse = () => {
    // Define the steps for managing a user's personal plant collection
    const steps = [
        {
            icon: PlusCircle,
            title: "1. Add a New Plant to Your Collection",
            description: "Start by browsing the 'Plants' catalog. When you find a plant you own, click 'Add to My Collection.' This creates a dedicated profile for your specific plant on your dashboard.",
            color: "bg-green-100 text-[#00634b]",
        },
        {
            icon: Droplet,
            title: "2. Customize Care Schedules",
            description: "Immediately set up personalized watering frequency, light preferences, and feeding schedules for your specific plant. This ensures you only get reminders tailored to its unique needs and environment.",
            color: "bg-blue-100 text-blue-700",
        },
        {
            icon: ClipboardList,
            title: "3. Log and Mark Tasks Complete",
            description: "Once you water, fertilize, or prune your plant, use your 'My Profile' dashboard to log the action. The app automatically updates the next due date, keeping your schedule accurate and stress-free.",
            color: "bg-yellow-100 text-yellow-700",
        },
        {
            icon: Activity,
            title: "4. Monitor Health and History",
            description: "Review the activity timeline for each plant to spot patterns, track growth, and quickly identify when a plant last received attention. Use this history to inform future care decisions and troubleshoot issues.",
            color: "bg-purple-100 text-purple-700",
        },
        {
            icon: Mail,
            title: "5. Get Expert Support",
            description: "If your plant is showing signs of distress or you need tailored advice, use the 'Contact Us' section to reach our support team with your specific plant's history and care log attached.",
            color: "bg-red-100 text-red-700",
        },
    ];

    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-base-300">
            <div className="max-w-7xl mx-auto">

                {/* Section Header Updated */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-extrabold text-gray-800 sm:text-5xl rounded-lg p-2 inline-block  ">
                        How to Manage Your Plant Collection
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Learn how to track individual plant needs, log care, and monitor health using your personalized profile.
                    </p>
                </div>

                {/* Step Flow */}
                <div className="flex flex-col space-y-12">
                    {steps.map((step, index) => {
                        const IconComponent = step.icon;

                        return (
                            // Responsive step card layout
                            <div
                                key={index}
                                className={`flex flex-col lg:flex-row p-6 rounded-2xl shadow-xl transition duration-300 ${index % 2 === 0 ? 'lg:flex-row-reverse bg-gray-50 hover:shadow-2xl' : 'bg-white hover:shadow-2xl'}`}
                            >

                                {/* Image/Diagram Placeholder (Icon Display) */}
                                <div className="lg:w-1/3 flex items-center justify-center p-4">
                                    <div className={`p-8 rounded-full ${step.color} transform hover:scale-110 transition duration-300`}>
                                        <IconComponent className="w-12 h-12" />
                                    </div>
                                </div>

                                {/* Text Content */}
                                <div className="lg:w-2/3 lg:px-12 pt-6 lg:pt-0">
                                    <h3 className="text-3xl font-bold text-gray-800 mb-3 flex items-center">
                                        {step.title}
                                    </h3>
                                    <p className="text-lg text-gray-600">
                                        {step.description}
                                    </p>

                                    {/* Daisy UI Progress/Separator (Optional visual flair) */}
                                    {index < steps.length - 1 && (
                                        <progress
                                            className={`progress progress-success w-full mt-4 h-1`}
                                            value={100}
                                            max="100"
                                        ></progress>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default HowToUse;