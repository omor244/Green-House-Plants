import { motion } from "framer-motion";

const Loading = () => {
    return (
        <div className="h-screen w-full flex flex-col items-center justify-center bg-base-200">

            {/* Leaf Spinner */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="w-20 h-20"
            >
                <img
                    src="https://cdn-icons-png.flaticon.com/512/616/616408.png"
                    alt="leaf"
                    className="w-full h-full opacity-80"
                />
            </motion.div>

            {/* Text Animation */}
            <motion.h1
                className="text-2xl font-semibold text-green-700 mt-6 tracking-wide"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                Bringing Nature to Your Home...
            </motion.h1>

            {/* Dots Loading Effect */}
            <div className="flex gap-2 mt-4">
                <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="w-3 h-3 bg-green-600 rounded-full"
                />
                <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                    className="w-3 h-3 bg-green-600 rounded-full"
                />
                <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                    className="w-3 h-3 bg-green-600 rounded-full"
                />
            </div>
        </div>
    );
};

export default Loading;
