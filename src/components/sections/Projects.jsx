import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { FaWhatsapp } from 'react-icons/fa';

const projects = [
    {
        category: "Cozinha",
        title: "Funcionalidade & Beleza",
        description: "Aproveitamento inteligente de cada centímetro com acabamentos premium.",
        price: "A partir de R$ 8.000,00",
        image: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=2940&auto=format&fit=crop"
    },
    {
        category: "Apartamento Completo",
        title: "Solução Total (45m²)",
        description: "Cozinha, quarto e banheiro. O pacote completo para seu primeiro apê.",
        price: "A partir de R$ 35.000,00",
        image: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=2834&auto=format&fit=crop"
    },
    {
        category: "Dormitório",
        title: "Conforto & Organização",
        description: "Armários planejados que transformam o descanso em experiência.",
        price: "Sob Consulta",
        image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=2914&auto=format&fit=crop"
    }
];

export const Projects = () => {
    const whatsappLink = "https://wa.me/5512992057388?text=Ol%C3%A1%2C%20queria%20um%20or%C3%A7amento%20para%20meu%20projeto.";

    return (
        <section id="solucoes" className="py-20 bg-brand-dark text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C69C6D_1px,transparent_1px)] [background-size:16px_16px]"></div>

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-brand-gold font-semibold tracking-wider uppercase text-sm">Nossas Soluções</span>
                        <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-4">
                            Soluções personalizadas para ambientes que exigem alto padrão
                        </h2>
                        <p className="text-gray-300 text-lg">
                            Cada espaço da sua casa merece um projeto sob medida, pensado para unir estética, funcionalidade e sofisticação.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group bg-gray-800 rounded-2xl overflow-hidden shadow-2xl hover:shadow-brand-gold/10 transition-all duration-300 border border-gray-700"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10" />
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-4 left-4 z-20">
                                    <span className="bg-brand-gold text-white text-xs font-bold px-3 py-1 rounded-full">
                                        {project.category}
                                    </span>
                                </div>
                            </div>

                            <div className="p-8">
                                <h3 className="font-display text-2xl font-bold mb-2">{project.title}</h3>
                                <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex items-center justify-between mt-auto">
                                    <div className="flex flex-col">
                                        <span className="text-xs text-gray-500 uppercase">Investimento</span>
                                        <span className="text-brand-gold font-bold text-lg">{project.price}</span>
                                    </div>
                                </div>

                                <Button
                                    variant="outline"
                                    className="w-full mt-6 border-gray-600 text-white hover:bg-brand-gold hover:border-brand-gold hover:text-white"
                                    onClick={() => window.open(whatsappLink, '_blank')}
                                >
                                    <FaWhatsapp className="mr-2" />
                                    Solicitar Orçamento
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
