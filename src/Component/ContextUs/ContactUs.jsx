import React, { useState } from 'react';
// Reverting to lucide-react to resolve compilation error "Could not resolve 'react-icons/md'"
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

// Component for the Contact Us page
const ContactUs = () => {
    // State to handle form submission message
    const [status, setStatus] = useState('');

    // Dummy submission handler for demonstration
    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('submitting');

        // Simulate an API call delay
        setTimeout(() => {
            // Reset form fields (in a real app, you would use state for inputs)
            e.target.reset();
            setStatus('success');
            // Clear success message after 5 seconds
            setTimeout(() => setStatus(''), 5000);
        }, 1500);
    };

    return (
        // Main container with responsive padding and background
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">

                {/* Header Section */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-[#00634b] sm:text-5xl rounded-lg p-2 bg-green-100 inline-block shadow-md">
                        Get In Touch
                    </h1>
                    <p className="mt-4 text-xl text-gray-600">
                        We'd love to hear from you! Fill out the form or reach us through our contact details.
                    </p>
                </div>

                {/* Main Content: Contact Details and Form */}
                <div className="flex flex-col lg:flex-row lg:space-x-12">

                    {/* Left Column: Contact Details */}
                    <div className="lg:w-1/3 bg-white p-8 rounded-xl shadow-2xl mb-8 lg:mb-0 transform hover:scale-[1.02] transition duration-300">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-green-200 pb-2 flex items-center">
                            {/* Updated Icon */}
                            <MessageSquare className="w-6 h-6 mr-3 text-[#00634b]" />
                            Our Information
                        </h2>

                        {/* Detail Block: Email */}
                        <div className="mb-6 flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-green-50 text-[#00634b] shadow-sm">
                                {/* Updated Icon */}
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-700">Email Address</h3>
                                <p className="text-gray-500">support@plantapp.com</p>
                            </div>
                        </div>

                        {/* Detail Block: Phone */}
                        <div className="mb-6 flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-green-50 text-[#00634b] shadow-sm">
                                {/* Updated Icon */}
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-700">Phone Number</h3>
                                <p className="text-gray-500">+1 (555) 123-4567</p>
                            </div>
                        </div>

                        {/* Detail Block: Address */}
                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-green-50 text-[#00634b] shadow-sm">
                                {/* Updated Icon */}
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-700">Office Location</h3>
                                <p className="text-gray-500">
                                    123 Green Way<br />
                                    Nature City, CA 90210
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="lg:w-2/3 bg-white p-8 rounded-xl shadow-2xl">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-green-200 pb-2">
                            Send Us a Message
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* Name Input */}
                            <label className="form-control w-full space-y-2">
                                <div className="label"><span className="label-text font-medium text-gray-700">Your Name</span></div>
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    className="input input-bordered w-full rounded-lg focus:ring-[#00634b] focus:border-[#00634b]"
                                    required
                                />
                            </label>

                            {/* Email Input */}
                            <label className="form-control w-full space-y-2 ">
                                <div className="label"><span className="label-text my-2 font-medium text-gray-700">Email Address</span></div>
                                <input
                                    type="email"
                                    placeholder="your.email@example.com"
                                    className="input input-bordered w-full rounded-lg focus:ring-[#00634b] focus:border-[#00634b]"
                                    required
                                />
                            </label>

                            {/* Subject Input */}
                            <label className="form-control w-full space-y-2 ">
                                <div className="label"><span className="label-text mt-2 font-medium text-gray-700">Subject</span></div>
                                <input
                                    type="text"
                                    placeholder="I need help with..."
                                    className="input input-bordered w-full rounded-lg focus:ring-[#00634b] focus:border-[#00634b]"
                                    required
                                />
                            </label>

                            {/* Message Textarea */}
                            <label className="form-control w-full  ">
                                <div className="label"><span className="label-text mr-3 font-medium text-gray-700">Your Message</span></div>
                                <textarea
                                    className="textarea textarea-bordered h-32 my-4 rounded-lg focus:ring-[#00634b] focus:border-[#00634b]"
                                    placeholder="Tell us how we can assist you..."
                                    required
                                ></textarea>
                            </label>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="btn w-full text-white bg-[#00634b] hover:bg-[#004d3d] transition duration-200 rounded-lg shadow-lg"
                                disabled={status === 'submitting'}
                            >
                                {status === 'submitting' ? (
                                    <span className="loading loading-spinner text-white"></span>
                                ) : (
                                    <>
                                        {/* Updated Icon */}
                                        <Send className="w-5 h-5" />
                                        Send Message
                                    </>
                                )}
                            </button>

                            {/* Status Message */}
                            {status === 'success' && (
                                <div role="alert" className="alert alert-success mt-4 rounded-lg">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    <span>Thank you for your message! We will get back to you shortly.</span>
                                </div>
                            )}
                        </form>
                    </div>
                </div>

                {/* Map Placeholder Section */}
               
            </div>
        </div>
    );
};

export default ContactUs;