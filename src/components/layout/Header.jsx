import { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const whatsappLink = "https://wa.me/5512992057388?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20os%20m%C3%B3veis%20planejados.";

    return (
        <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
                {/* Logo Text */}
                <div className="flex flex-col">
                    <h1 className={`font-display font-bold text-2xl tracking-tight leading-none ${scrolled ? 'text-brand-dark' : 'text-brand-dark'}`}>
                        MK <span className="text-brand-gold">Planejados</span>
                    </h1>
                    <span className="text-[10px] tracking-widest uppercase text-gray-500">Móveis Sob Medida</span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    <a href="#diferenciais" className="text-sm font-medium text-gray-600 hover:text-brand-gold transition-colors">Diferenciais</a>
                    <a href="#solucoes" className="text-sm font-medium text-gray-600 hover:text-brand-gold transition-colors">Soluções</a>
                    <a href="#contato" className="text-sm font-medium text-gray-600 hover:text-brand-gold transition-colors">Contato</a>
                    <Button
                        variant="whatsapp"
                        className="!px-6 !py-2 text-sm"
                        onClick={() => window.open(whatsappLink, '_blank')}
                    >
                        Fale Conosco
                    </Button>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-brand-dark text-2xl"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>

                {/* Mobile Nav */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-full left-0 w-full bg-white shadow-lg md:hidden p-6 flex flex-col gap-4 border-t"
                        >
                            <a href="#diferenciais" onClick={() => setIsOpen(false)} className="text-gray-600 font-medium py-2">Diferenciais</a>
                            <a href="#solucoes" onClick={() => setIsOpen(false)} className="text-gray-600 font-medium py-2">Soluções</a>
                            <a href="#contato" onClick={() => setIsOpen(false)} className="text-gray-600 font-medium py-2">Contato</a>
                            <Button
                                variant="whatsapp"
                                className="w-full"
                                onClick={() => window.open(whatsappLink, '_blank')}
                            >
                                Fale Conosco
                            </Button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
};
