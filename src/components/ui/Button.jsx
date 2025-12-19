import { motion } from 'framer-motion';

export const Button = ({
    children,
    variant = 'primary',
    className = '',
    onClick,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center px-8 py-3 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg";

    const variants = {
        primary: "bg-brand-gold text-white hover:bg-opacity-90 shadow-md shadow-brand-gold/20",
        secondary: "bg-brand-dark text-white hover:bg-gray-800",
        outline: "border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-white",
        whatsapp: "bg-brand-green text-white hover:bg-green-600 shadow-md shadow-green-500/20"
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.button>
    );
};
