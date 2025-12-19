import { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

const images = [
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2940&auto=format&fit=crop", // Modern Kitchen
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2832&auto=format&fit=crop", // Living Room
    "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=2892&auto=format&fit=crop"  // Bedroom Cabinet
];

export const Hero = () => {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const whatsappLink = "https://wa.me/5512992057388?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20os%20m%C3%B3veis%20planejados.";

    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex items-center bg-gray-50">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Text Content - Centered on Mobile, Left on Desktop */}
                    <div className="flex-1 text-center lg:text-left z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="inline-block py-1 px-3 rounded-full bg-brand-gold/10 text-brand-gold text-sm font-semibold tracking-wide mb-6">
                                Móveis Planejados no Vale do Paraíba
                            </span>
                            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brand-dark leading-tight mb-6">
                                Onde o sonho da <br /> casa planejada <br />
                                <span className="text-brand-gold">encontra o alto padrão.</span>
                            </h1>
                            <p className="text-gray-600 text-lg md:text-xl mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
                                Do projeto à entrega limpa em <strong className="text-brand-dark font-semibold">45 dias</strong>.
                                Design curvo exclusivo, iluminação embutida e atendimento que entende seu sonho.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Button
                                    variant="primary"
                                    className="text-lg px-8 py-4 bg-brand-gold hover:bg-[#b08d55]"
                                    onClick={() => window.open(whatsappLink, '_blank')}
                                >
                                    <FaWhatsapp className="mr-2 text-xl" />
                                    Solicitar Orçamento
                                </Button>
                                <Button
                                    variant="outline"
                                    className="text-lg px-8 py-4 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white"
                                    href="#solucoes"
                                >
                                    Ver Ambientes
                                </Button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Image Carousel/Display - Right Side / Top on Mobile logic handled by flex-col */}
                    <div className="flex-1 w-full relative">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group">
                            {/* Carousel Background Images */}
                            {images.map((img, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 1.1 }}
                                    animate={{
                                        opacity: currentImage === index ? 1 : 0,
                                        scale: currentImage === index ? 1 : 1.1
                                    }}
                                    transition={{ duration: 1.5 }}
                                    className="absolute inset-0 w-full h-full"
                                >
                                    <img
                                        src={img}
                                        alt={`Ambiente Planejado ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                </motion.div>
                            ))}

                            {/* Floating Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg max-w-[200px]"
                            >
                                <p className="text-brand-gold font-bold text-2xl font-display">3 Anos</p>
                                <p className="text-gray-600 text-sm leading-tight">de Garantia em todos os móveis</p>
                            </motion.div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -z-10 top-[-20px] right-[-20px] w-full h-full border-2 border-brand-gold/30 rounded-2xl transform translate-x-4 translate-y-4" />
                    </div>

                </div>
            </div>
        </section>
    );
};
